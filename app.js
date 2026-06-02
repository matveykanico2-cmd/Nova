// Nova AI - Main Application
/* global Storage, VoiceChat, novaBrain, Formatter */

const app = {
    state: {
        currentChat: null,
        chats: [],
        settings: {},
        mode: 'chat',
        isRecording: false,
        uploadedFiles: []
    },
    
    async init() {
        // Load settings with error handling
        try {
            this.state.settings = Storage.getSettings();
            this.state.chats = Storage.getChats();
        } catch (e) {
            console.error('Storage error:', e);
            this.state.settings = {};
            this.state.chats = [];
        }
        
        // Initialize UI
        this.setupEventListeners();
        this.renderHistory();
        this.applySettings();
        
        // Initialize voice
        try {
            await VoiceChat.initialize();
        } catch (e) {
            console.warn('Voice not available:', e);
        }
        
        console.log('Nova AI initialized');
    },
    
    setupEventListeners() {
        // Sidebar toggle
        document.getElementById('menuToggle')?.addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('open');
        });
        
        // New chat
        document.getElementById('newChatBtn')?.addEventListener('click', () => this.startNewChat());
        document.getElementById('newChatMobile')?.addEventListener('click', () => this.startNewChat());
        
        // Message input
        const input = document.getElementById('messageInput');
        input?.addEventListener('input', () => this.handleInput());
        input?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Send button
        const sendBtn = document.getElementById('sendBtn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                if (!sendBtn.disabled) {
                    this.sendMessage();
                }
            });
        }
        
        // Attach button
        document.getElementById('attachBtn')?.addEventListener('click', () => {
            document.getElementById('fileUploadContainer').style.display = 
                document.getElementById('fileUploadContainer').style.display === 'none' ? 'block' : 'none';
        });
        
        // File input
        document.getElementById('fileInput')?.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // File drop zone
        const dropZone = document.getElementById('fileDropZone');
        dropZone?.addEventListener('click', () => document.getElementById('fileInput').click());
        dropZone?.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--accent)';
        });
        dropZone?.addEventListener('dragleave', () => {
            dropZone.style.borderColor = 'var(--border)';
        });
        dropZone?.addEventListener('drop', (e) => this.handleFileDrop(e));
        
        // Voice button
        document.getElementById('voiceBtn')?.addEventListener('click', () => this.toggleVoice());
        
        // Mode selector
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => this.setMode(btn.dataset.mode));
        });
        
        // Model selector
        document.getElementById('modelSelect')?.addEventListener('change', (e) => {
            this.state.currentModel = e.target.value;
        });
        
        // Tool toggles
        document.getElementById('searchToggle')?.addEventListener('click', () => this.toggleTool('search'));
        document.getElementById('codeToggle')?.addEventListener('click', () => this.toggleTool('code'));
        document.getElementById('reasoningToggle')?.addEventListener('click', () => this.toggleTool('reasoning'));
        
        // Capability cards
        document.querySelectorAll('.capability-card').forEach(card => {
            card.addEventListener('click', () => this.showCapability(card.dataset.capability));
        });
        
        // Suggestion cards
        document.querySelectorAll('.suggestion-card').forEach(card => {
            card.addEventListener('click', () => {
                input.value = card.dataset.prompt;
                this.handleInput();
                this.sendMessage();
            });
        });
        
        // Search history
        document.getElementById('searchHistory')?.addEventListener('input', (e) => {
            this.filterHistory(e.target.value);
        });
    },
    
    handleInput() {
        const input = document.getElementById('messageInput');
        const sendBtn = document.getElementById('sendBtn');
        
        if (!input || !sendBtn) return;
        
        // Auto-resize
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 200) + 'px';
        
        // Enable/disable send button
        sendBtn.disabled = !input.value.trim();
    },
    

    
    addMessage(role, content, files, metadata) {
        const wrapper = document.getElementById('messagesWrapper');
        if (!wrapper) {
            console.error('Messages wrapper not found');
            return null;
        }
        
        const id = 'msg-' + Date.now();
        
        const message = document.createElement('div');
        message.className = 'message ' + role;
        message.id = id;
        
        const avatar = role === 'user' ? '👤' : '🔮';
        
        // Format content
        let formattedContent = content;
        if (!metadata || (metadata.type !== 'error' && metadata.type !== 'info')) {
            if (Formatter && typeof Formatter.parseMarkdown === 'function') {
                formattedContent = Formatter.parseMarkdown(content || '');
            }
        }
        
        // Add code if present
        if (metadata && metadata.code) {
            formattedContent += '\n```' + metadata.code.language + '\n' + metadata.code.code + '\n```';
        }
        
        // Add reasoning trace if present
        if (metadata && metadata.chainOfThought) {
            formattedContent = `
<div class="reasoning-trace">
    <strong>🧠 Цепочка рассуждений:</strong>
    <div class="reasoning-step">Анализ запроса...</div>
    <div class="reasoning-step">Разбиение на шаги...</div>
    <div class="reasoning-step">Пошаговое решение...</div>
    <div class="reasoning-step">Проверка ответа...</div>
</div>
` + formattedContent;
        }
        
        // Add files
        let filesHtml = '';
        if (files && files.length > 0) {
            filesHtml = '<div class="message-files">' +
                files.map(function(f) { return '<div class="file-preview">' + f.name + '</div>'; }).join('') +
                '</div>';
        }
        
        message.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                ${filesHtml}
                <div class="message-text">${formattedContent}</div>
            </div>
        `;
        
        wrapper.appendChild(message);
        wrapper.scrollTop = wrapper.scrollHeight;
        
        return id;
    },
    
    addLoading() {
        const wrapper = document.getElementById('messagesWrapper');
        const id = 'loading-' + Date.now();
        
        const loading = document.createElement('div');
        loading.className = 'message assistant';
        loading.id = id;
        
        loading.innerHTML = `
            <div class="message-avatar">🔮</div>
            <div class="message-content">
                <div class="loading-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        wrapper.appendChild(loading);
        wrapper.scrollTop = wrapper.scrollHeight;
        
        return id;
    },
    
    removeMessage(id) {
        const el = document.getElementById(id);
        if (el) {
            el.remove();
        }
    },
    
    getConversationHistory() {
        const wrapper = document.getElementById('messagesWrapper');
        if (!wrapper) return [];
        
        const messages = wrapper.querySelectorAll('.message');
        const history = [];
        
        messages.forEach(function(msg) {
            const role = msg.classList.contains('user') ? 'user' : 'assistant';
            const textEl = msg.querySelector('.message-text');
            const content = textEl ? textEl.textContent : '';
            history.push({ role: role, content: content });
        });
        
        return history;
    },
    
    startNewChat() {
        this.state.currentChat = {
            id: 'chat-' + Date.now(),
            title: 'Новый чат',
            timestamp: Date.now(),
            messages: []
        };
        
        const wrapper = document.getElementById('messagesWrapper');
        const welcomeScreen = document.getElementById('welcomeScreen');
        const input = document.getElementById('messageInput');
        
        if (wrapper) wrapper.innerHTML = '';
        if (welcomeScreen) welcomeScreen.style.display = 'block';
        if (input) input.value = '';
        
        this.renderHistory();
        
        // Close mobile sidebar
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.remove('open');
    },
    
    saveCurrentChat() {
        if (!this.state.currentChat) {
            this.state.currentChat = {
                id: 'chat-' + Date.now(),
                title: 'Новый чат',
                timestamp: Date.now(),
                messages: []
            };
        }
        
        this.state.currentChat.messages = this.getConversationHistory();
        this.state.currentChat.timestamp = Date.now();
        
        // Update title from first message
        if (this.state.currentChat.messages.length > 0) {
            this.state.currentChat.title = Formatter.truncate(
                this.state.currentChat.messages[0].content,
                30
            );
        }
        
        Storage.saveChat(this.state.currentChat);
        this.state.chats = Storage.getChats();
        this.renderHistory();
    },
    
    renderHistory() {
        const container = document.getElementById('historySections');
        if (!container) return;
        
        const grouped = Formatter.groupChatsByTime(this.state.chats);
        
        let html = '';
        
        if (grouped.today.length > 0) {
            html += this.renderHistoryGroup('Сегодня', grouped.today);
        }
        if (grouped.yesterday.length > 0) {
            html += this.renderHistoryGroup('Вчера', grouped.yesterday);
        }
        if (grouped.previous.length > 0) {
            html += this.renderHistoryGroup('Предыдущие', grouped.previous);
        }
        
        container.innerHTML = html;
        
        // Add click handlers
        const items = container.querySelectorAll('.history-item');
        items.forEach(function(item) {
            item.addEventListener('click', function() {
                app.loadChat(item.dataset.id);
            });
        });
    },
    
    renderHistoryGroup(title, chats) {
        return `
            <div class="history-section">
                <div class="history-section-title">${title}</div>
                ${chats.map(chat => `
                    <div class="history-item" data-id="${chat.id}">
                        ${Formatter.truncate(chat.title, 25)}
                    </div>
                `).join('')}
            </div>
        `;
    },
    
    loadChat(id) {
        const chat = this.state.chats.find(function(c) { return c.id === id; });
        if (!chat) return;
        
        this.state.currentChat = chat;
        
        // Render messages
        const wrapper = document.getElementById('messagesWrapper');
        if (!wrapper) return;
        
        wrapper.innerHTML = '';
        
        chat.messages.forEach(function(msg) {
            app.addMessage(msg.role, msg.content);
        });
        
        const welcomeScreen = document.getElementById('welcomeScreen');
        if (welcomeScreen) welcomeScreen.style.display = 'none';
        
        this.renderHistory();
        
        // Close mobile sidebar
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.remove('open');
    },
    
    filterHistory(query) {
        const items = document.querySelectorAll('.history-item');
        const lowerQuery = query.toLowerCase();
        items.forEach(function(item) {
            const matches = item.textContent.toLowerCase().includes(lowerQuery);
            item.style.display = matches ? 'block' : 'none';
        });
    },
    
    setMode(mode) {
        this.state.mode = mode;
        
        // Update UI
        const modeBtns = document.querySelectorAll('.mode-btn');
        modeBtns.forEach(function(btn) {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });
        
        // Update file upload visibility
        const fileContainer = document.getElementById('fileUploadContainer');
        if (fileContainer) {
            fileContainer.style.display = (mode === 'vision' || mode === 'code') ? 'block' : 'none';
        }
        
        // Update placeholder
        const placeholders = {
            chat: 'Отправьте сообщение Nova...',
            code: 'Опишите задачу для кода (Python, JS, Java, C++...)',
            vision: 'Загрузите изображение или попросите нарисовать...',
            voice: 'Нажмите на микрофон для голосового ввода...',
            search: 'Что найти в интернете?...',
            tools: 'Какой инструмент использовать?...'
        };
        const input = document.getElementById('messageInput');
        if (input) {
            input.placeholder = placeholders[mode] || '';
        }
    },
    
    toggleTool(tool) {
        novaBrain.activeTools[tool] = !novaBrain.activeTools[tool];
        
        const btn = document.getElementById(tool + 'Toggle');
        if (btn) {
            btn.classList.toggle('active', novaBrain.activeTools[tool]);
        }
    },
    
    async toggleVoice() {
        const btn = document.getElementById('voiceBtn');
        const self = this;
        
        if (this.state.isRecording) {
            VoiceChat.stopListening();
            this.state.isRecording = false;
            if (btn) btn.style.color = '';
        } else {
            try {
                await VoiceChat.startListening(
                    (transcript, isFinal) => {
                        const input = document.getElementById('messageInput');
                        if (input) input.value = transcript;
                        if (isFinal) {
                            self.sendMessage();
                        }
                    },
                    () => {
                        self.state.isRecording = false;
                        if (btn) btn.style.color = '';
                    }
                );
                this.state.isRecording = true;
                if (btn) btn.style.color = 'var(--danger)';
            } catch (e) {
                console.error('Voice error:', e);
                alert('Ошибка доступа к микрофону: ' + e.message);
            }
        }
    },
    
    handleFileSelect(event) {
        const files = Array.from(event.target.files);
        this.processFiles(files);
    },
    
    handleFileDrop(event) {
        event.preventDefault();
        const files = Array.from(event.dataTransfer.files);
        this.processFiles(files);
    },
    
    async processFiles(files) {
        for (const file of files) {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                this.state.uploadedFiles.push({
                    name: file.name,
                    type: file.type,
                    data: e.target.result.split(',')[1]
                });
                this.renderUploadedFiles();
            };
            
            reader.readAsDataURL(file);
        }
    },
    
    renderUploadedFiles() {
        const container = document.getElementById('uploadedFiles');
        if (!container) return;
        
        container.innerHTML = this.state.uploadedFiles.map((f, idx) => `
            <div class="uploaded-file">
                📎 ${f.name}
                <button onclick="app.removeFileByIndex(${idx})">×</button>
            </div>
        `).join('');
    },
    
    removeFileByIndex(index) {
        this.state.uploadedFiles.splice(index, 1);
        this.renderUploadedFiles();
    },
    
    removeFile(name) {
        this.state.uploadedFiles = this.state.uploadedFiles.filter(f => f.name !== name);
        this.renderUploadedFiles();
    },
    
    // Fix: Ensure sendMessage is bound correctly
    sendMessage: function() {
        const input = document.getElementById('messageInput');
        if (!input) {
            console.error('Message input not found');
            return;
        }
        
        const message = input.value.trim();

        if (!message && this.state.uploadedFiles.length === 0) return;

        // Hide welcome screen
        const welcomeScreen = document.getElementById('welcomeScreen');
        if (welcomeScreen) {
            welcomeScreen.style.display = 'none';
        }

        // Add user message
        this.addMessage('user', message, this.state.uploadedFiles);

        // Clear input
        input.value = '';
        input.style.height = 'auto';
        this.handleInput();

        // Show loading
        const loadingId = this.addLoading();

        var self = this;

        // Get response
        setTimeout(async function() {
            try {
                const modelSelect = document.getElementById('modelSelect');
                const model = modelSelect ? modelSelect.value : 'nova-4';
                const history = self.getConversationHistory();

                const options = {
                    mode: self.state.mode,
                    image: self.state.uploadedFiles.find(function(f) { 
                        return f.type.startsWith('image'); 
                    })?.data
                };

                const response = await novaBrain.generateResponse(message, model, history, options);

                // Remove loading
                self.removeMessage(loadingId);

                // Add assistant message
                self.addMessage('assistant', response.text, [], response);

                // Save chat
                self.saveCurrentChat();

                // Handle voice output if in voice mode
                if (self.state.mode === 'voice' && response.voiceOptimized) {
                    try {
                        await VoiceChat.speak(response.text);
                    } catch (voiceErr) {
                        console.error('Voice error:', voiceErr);
                    }
                }

            } catch (error) {
                console.error('Response error:', error);
                self.removeMessage(loadingId);
                self.addMessage('assistant', 'Ошибка: ' + error.message, [], { type: 'error' });
            }

            // Clear uploaded files
            self.state.uploadedFiles = [];
            self.renderUploadedFiles();
        }, 100);
    },
    
    showCapability(capability) {
        const prompts = {
            text: 'Напиши статью на тему...',
            multimodal: 'Опиши это изображение...',
            reasoning: 'Реши задачу: ...',
            tools: 'Найди информацию о...',
            creative: 'Придумай идею для...',
            agent: 'Создай ассистента для...'
        };
        
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = prompts[capability] || '';
            this.handleInput();
        }
    },
    
    showSettings() {
        document.getElementById('settingsModal').classList.add('active');
    },
    
    showCapabilities() {
        document.getElementById('capabilitiesModal').classList.add('active');
    },
    
    closeModal(id) {
        const modal = document.getElementById(id);
        if (modal) {
            modal.classList.remove('active');
        }
    },
    
    saveSettings() {
        const themeSelect = document.getElementById('themeSelect');
        const languageSelect = document.getElementById('languageSelect');
        const searchEnabled = document.getElementById('searchEnabled');
        const codeExecutionEnabled = document.getElementById('codeExecutionEnabled');
        const reasoningEnabled = document.getElementById('reasoningEnabled');
        
        const settings = {
            theme: themeSelect ? themeSelect.value : 'dark',
            language: languageSelect ? languageSelect.value : 'ru',
            searchEnabled: true, // Всегда включён
            codeExecutionEnabled: searchEnabled ? searchEnabled.checked : false,
            reasoningEnabled: reasoningEnabled ? reasoningEnabled.checked : true
        };
        
        Storage.saveSettings(settings);
        this.state.settings = settings;
        this.applySettings();
        this.closeModal('settingsModal');
    },
    
    applySettings() {
        const settings = this.state.settings;
        
        // Theme
        if (settings.theme === 'light') {
            document.body.classList.add('light-theme');
        }
        
        // Tool states - ПОИСК ВСЕГДА ВКЛЮЧЁН
        novaBrain.activeTools.search = true;
        novaBrain.activeTools.codeExecution = settings.codeExecutionEnabled || false;
        novaBrain.activeTools.reasoning = settings.reasoningEnabled !== false;
        
        // Update UI
        const searchToggle = document.getElementById('searchToggle');
        const codeToggle = document.getElementById('codeToggle');
        const reasoningToggle = document.getElementById('reasoningToggle');
        
        if (searchToggle) searchToggle.classList.add('active');
        if (codeToggle) codeToggle.classList.toggle('active', settings.codeExecutionEnabled);
        if (reasoningToggle) reasoningToggle.classList.toggle('active', settings.reasoningEnabled);
    }
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => app.init());
