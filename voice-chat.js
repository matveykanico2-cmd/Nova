// Voice Chat Module - Real-time voice conversation

const VoiceChat = {
    state: {
        isListening: false,
        isSpeaking: false,
        isInterrupted: false,
        audioContext: null,
        mediaStream: null,
        recognition: null,
        synthesis: null
    },
    
    async initialize() {
        // Speech Recognition
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.state.recognition = new SpeechRecognition();
            this.state.recognition.continuous = true;
            this.state.recognition.interimResults = true;
            this.state.recognition.lang = 'ru-RU';
        }
        
        // Speech Synthesis
        if ('speechSynthesis' in window) {
            this.state.synthesis = window.speechSynthesis;
        }
        
        // Audio Context for advanced processing
        try {
            this.state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('AudioContext not supported');
        }
        
        return {
            recognition: !!this.state.recognition,
            synthesis: !!this.state.synthesis,
            audioContext: !!this.state.audioContext
        };
    },
    
    async startListening(onResult, onEnd) {
        if (!this.state.recognition) {
            throw new Error('Speech Recognition not supported');
        }
        
        return new Promise((resolve, reject) => {
            try {
                this.state.recognition.onresult = (event) => {
                    const transcript = Array.from(event.results)
                        .map(result => result[0].transcript)
                        .join('');
                    onResult(transcript, event.results[0].isFinal);
                };
                
                this.state.recognition.onend = () => {
                    this.state.isListening = false;
                    if (onEnd) onEnd();
                };
                
                this.state.recognition.onerror = (event) => {
                    this.state.isListening = false;
                    reject(new Error(event.error));
                };
                
                this.state.recognition.start();
                this.state.isListening = true;
                resolve();
            } catch (e) {
                reject(e);
            }
        });
    },
    
    stopListening() {
        if (this.state.recognition && this.state.isListening) {
            this.state.recognition.stop();
            this.state.isListening = false;
        }
    },
    
    async speak(text, options = {}) {
        if (!this.state.synthesis) {
            throw new Error('Speech Synthesis not supported');
        }
        
        return new Promise((resolve, reject) => {
            try {
                // Cancel current speech
                this.state.synthesis.cancel();
                
                const utterance = new SpeechSynthesisUtterance(text);
                
                // Apply options
                utterance.lang = options.language || 'ru-RU';
                utterance.rate = options.speed || 1.0;
                utterance.pitch = options.pitch || 1.0;
                utterance.volume = options.volume || 1.0;
                
                // Voice selection
                if (options.voice) {
                    const voices = this.state.synthesis.getVoices();
                    const voice = voices.find(v => v.name.includes(options.voice));
                    if (voice) utterance.voice = voice;
                }
                
                utterance.onstart = () => {
                    this.state.isSpeaking = true;
                };
                
                utterance.onend = () => {
                    this.state.isSpeaking = false;
                    resolve();
                };
                
                utterance.onerror = (event) => {
                    this.state.isSpeaking = false;
                    reject(new Error(event.error));
                };
                
                this.state.synthesis.speak(utterance);
            } catch (e) {
                reject(e);
            }
        });
    },
    
    stopSpeaking() {
        if (this.state.synthesis && this.state.isSpeaking) {
            this.state.synthesis.cancel();
            this.state.isSpeaking = false;
        }
    },
    
    async interrupt() {
        this.state.isInterrupted = true;
        this.stopSpeaking();
        this.stopListening();
    },
    
    async fullConversation(turnCallback, options = {}) {
        const {
            language = 'ru-RU',
            autoListen = true,
            vadEnabled = true // Voice Activity Detection
        } = options;
        
        let conversationActive = true;
        
        const processTurn = async (userSpeech) => {
            // Get AI response
            const response = await turnCallback(userSpeech);
            
            // Speak response
            await this.speak(response.text, { language });
            
            // Listen for next turn
            if (autoListen && conversationActive) {
                await this.listenForTurn();
            }
        };
        
        const listenForTurn = () => {
            return new Promise((resolve) => {
                let finalTranscript = '';
                
                this.startListening(
                    (transcript, isFinal) => {
                        finalTranscript = transcript;
                        if (isFinal && transcript.trim()) {
                            this.stopListening();
                            resolve(transcript);
                        }
                    },
                    () => {
                        if (finalTranscript.trim()) {
                            resolve(finalTranscript);
                        }
                    }
                );
            });
        };
        
        // Start conversation loop
        while (conversationActive) {
            try {
                const userSpeech = await listenForTurn();
                if (this.state.isInterrupted) {
                    this.state.isInterrupted = false;
                    continue;
                }
                
                if (!userSpeech.trim()) continue;
                
                await processTurn(userSpeech);
            } catch (e) {
                console.error('Conversation error:', e);
                break;
            }
        }
        
        return { ended: true };
    },
    
    detectSilence(audioStream, threshold = 0.01, duration = 2000) {
        return new Promise((resolve) => {
            const audioContext = new AudioContext();
            const analyser = audioContext.createAnalyser();
            const microphone = audioContext.createMediaStreamSource(audioStream);
            const scriptProcessor = audioContext.createScriptProcessor(2048, 1, 1);
            
            analyser.smoothingTimeConstant = 0.8;
            analyser.fftSize = 1024;
            
            microphone.connect(analyser);
            analyser.connect(scriptProcessor);
            scriptProcessor.connect(audioContext.destination);
            
            let silenceStart = null;
            
            scriptProcessor.onaudioprocess = () => {
                const array = new Uint8Array(analyser.frequencyBinCount);
                analyser.getByteFrequencyData(array);
                
                const values = array.reduce((a, b) => a + b, 0) / array.length;
                const volume = values / 255;
                
                if (volume < threshold) {
                    if (!silenceStart) silenceStart = Date.now();
                    else if (Date.now() - silenceStart > duration) {
                        scriptProcessor.disconnect();
                        resolve(true);
                    }
                } else {
                    silenceStart = null;
                }
            };
        });
    },
    
    getVoices() {
        if (!this.state.synthesis) return [];
        
        let voices = this.state.synthesis.getVoices();
        
        // Chrome loads voices asynchronously
        if (voices.length === 0 && this.state.synthesis.onvoiceschanged !== undefined) {
            this.state.synthesis.onvoiceschanged = () => {
                voices = this.state.synthesis.getVoices();
            };
        }
        
        return voices.map(v => ({
            name: v.name,
            lang: v.lang,
            default: v.default,
            localService: v.localService
        }));
    },
    
    setLanguage(lang) {
        if (this.state.recognition) {
            this.state.recognition.lang = lang;
        }
    },
    
    async recordAudio(duration = 5000) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            const chunks = [];
            
            return new Promise((resolve, reject) => {
                mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
                
                mediaRecorder.onstop = () => {
                    const blob = new Blob(chunks, { type: 'audio/webm' });
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        const base64 = reader.result.split(',')[1];
                        resolve({ blob, base64 });
                    };
                    reader.readAsDataURL(blob);
                };
                
                mediaRecorder.onerror = reject;
                
                mediaRecorder.start();
                setTimeout(() => mediaRecorder.stop(), duration);
            });
        } catch (e) {
            throw new Error('Microphone access denied');
        }
    }
};
