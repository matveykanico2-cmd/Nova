// Nova AI Brain - Central Intelligence System
/* global CodeEngine, VisionProcessor, WebSearch, CodeExecutor, ReasoningEngine, RealAI */

class NovaAIBrain {
    constructor() {
        this.models = {
            'nova-4': { speed: [800, 1800], quality: 'highest' },
            'nova-3.5': { speed: [400, 1000], quality: 'high' },
            'nova-mini': { speed: [200, 600], quality: 'fast' },
            'real-ai': { speed: [1000, 3000], quality: 'real' }
        };
        
        this.topics = {
            programming: ['код', 'программ', 'разработ', 'js', 'python', 'react', 'js', 'функци', 'алгоритм'],
            science: ['физик', 'математик', 'хим', 'биолог', 'наук', 'форму', 'уравнени'],
            business: ['бизнес', 'стартап', 'маркетинг', 'продаж', 'финанс', 'компани', 'продукт'],
            creative: ['стих', 'песн', 'сценари', 'истори', 'творч', 'иде', 'креатив'],
            education: ['объясн', 'науч', 'урок', 'задач', 'теорем', 'концепц', 'понят'],
            translation: ['перевед', 'translate', 'language', 'язык', 'слова'],
            analysis: ['анализ', 'суммар', 'кратк', 'выдел', 'главн', 'ключев'],
            reasoning: ['реши', 'подумай', 'рассужд', 'логик', 'почему', 'причин']
        };
        
        this.memory = new Map();
        this.conversationHistory = [];
        this.currentMode = 'chat';
        this.activeTools = {
            search: false,
            codeExecution: false,
            reasoning: true
        };
    }
    
    async generateResponse(message, model = 'nova-4', history = [], options = {}) {
        const startTime = Date.now();
        
        // Если выбран реальный ИИ
        if (model === 'real-ai' && window.RealAI) {
            try {
                const result = await RealAI.chat(message, history, options);
                return {
                    text: result.text,
                    type: 'ai-generated',
                    metadata: {
                        model: result.model,
                        provider: result.provider,
                        latency: Date.now() - startTime,
                        tokens: this.estimateTokens(result.text),
                        realAI: true
                    }
                };
            } catch (error) {
                console.error('RealAI error:', error);
                return {
                    text: 'Ошибка ИИ: ' + error.message + '\n\nПопробуйте:\n1. Проверить подключение к интернету\n2. Убедиться что API ключ действителен\n3. Выбрать другого провайдера',
                    type: 'error',
                    metadata: {
                        model: 'error',
                        latency: Date.now() - startTime,
                        realAI: false
                    }
                };
            }
        }
        
        // Стандартная обработка (шаблоны)
        const topic = this.detectTopic(message);
        const mode = options.mode || this.currentMode;
        
        // Build context
        const context = {
            message,
            topic,
            mode,
            model,
            history: history.slice(-10),
            tools: this.activeTools,
            timestamp: Date.now()
        };
        
        // Select processing pipeline
        let response;
        switch (mode) {
            case 'code':
                response = await this.handleCodeMode(message, context);
                break;
            case 'vision':
                response = await this.handleVisionMode(message, context, options.image);
                break;
            case 'voice':
                response = await this.handleVoiceMode(message, context);
                break;
            case 'search':
                response = await this.handleSearchMode(message, context);
                break;
            case 'tools':
                response = await this.handleToolsMode(message, context);
                break;
            default:
                response = await this.handleChatMode(message, context);
        }
        
        // Add metadata
        response.metadata = {
            model,
            topic,
            mode,
            latency: Date.now() - startTime,
            tokens: this.estimateTokens(response.text)
        };
        
        // Learn from conversation
        this.learn(message, response.text, topic);
        
        return response;
    }
    
    detectTopic(text) {
        const lower = text.toLowerCase();
        const scores = {};
        
        for (const [topic, keywords] of Object.entries(this.topics)) {
            scores[topic] = keywords.reduce((score, keyword) => {
                return score + (lower.includes(keyword) ? 1 : 0);
            }, 0);
        }
        
        const maxTopic = Object.entries(scores)
            .sort((a, b) => b[1] - a[1])[0];
        
        return maxTopic[1] > 0 ? maxTopic[0] : 'general';
    }
    
    async handleChatMode(message, context) {
        // Check for special intents
        const intent = this.detectIntent(message);
        
        switch (intent) {
            case 'greeting':
                return this.handleGreeting(message);
            case 'creative':
                return this.handleCreative(message, context);
            case 'explanation':
                return this.handleExplanation(message, context);
            case 'reasoning':
                return this.handleReasoning(message, context);
            default:
                return this.handleGeneral(message, context);
        }
    }
    
    async handleCodeMode(message, context) {
        const codeRequest = this.parseCodeRequest(message);
        
        if (codeRequest.type === 'generate') {
            const result = await CodeEngine.generate(
                codeRequest.task,
                codeRequest.language,
                codeRequest.options
            );
            return this.formatAsResponse(result);
        } else if (codeRequest.type === 'debug') {
            const result = await CodeEngine.debug(
                codeRequest.code,
                codeRequest.language,
                codeRequest.error
            );
            return this.formatAsResponse(result);
        } else if (codeRequest.type === 'explain') {
            const result = await CodeEngine.explain(
                codeRequest.code,
                codeRequest.language
            );
            return this.formatAsResponse(result);
        }
        
        // Default: generate code
        const result = await CodeEngine.generate(message, 'javascript');
        return this.formatAsResponse(result);
    }
    
    async handleVisionMode(message, context, imageData) {
        if (!imageData) {
            return {
                text: 'Пожалуйста, загрузите изображение для анализа.',
                type: 'error'
            };
        }
        
        if (message.includes('реши') || message.includes('задач')) {
            const result = await VisionProcessor.solveFromImage(imageData, 'math');
            return this.formatAsResponse(result);
        } else if (message.includes('код') || message.includes('интерфейс')) {
            const result = await VisionProcessor.generateCodeFromDesign(imageData);
            return this.formatAsResponse(result);
        } else {
            const result = await VisionProcessor.analyze(imageData, message);
            return this.formatAsResponse(result);
        }
    }
    
    async handleVoiceMode(message, context) {
        // Voice mode uses same processing but optimized for speech
        const response = await this.handleChatMode(message, context);
        
        // Make response more conversational for voice
        response.text = this.makeConversational(response.text);
        response.voiceOptimized = true;
        
        return response;
    }
    
    async handleSearchMode(message, context) {
        if (this.activeTools.search && window.WebSearch) {
            try {
                console.log('🔍 Поиск в интернете:', message);
                
                // Выполняем поиск с анализом
                var searchResults = await WebSearch.search(message, {
                    numResults: 10,
                    analyzeSources: true
                });
                
                if (!searchResults.results || searchResults.results.length === 0) {
                    return {
                        text: '❌ Ничего не найдено по запросу: ' + message,
                        type: 'search',
                        searchResults: searchResults
                    };
                }
                
                // Формируем ответ с источниками
                var answer = '🔍 **Результаты поиска**\n\n';
                
                // Топ 5 источников
                var topSources = searchResults.results.slice(0, 5);
                topSources.forEach(function(source, i) {
                    answer += '**' + (i + 1) + '. ' + source.title + '**\n';
                    answer += source.snippet + '\n';
                    answer += '📌 ' + source.url + '\n';
                    answer += '⭐ Достоверность: ' + (source.credibility || 5) + '/10\n';
                    answer += '🏷️ Тип: ' + (source.type || 'general') + '\n\n';
                });
                
                // Сводка
                if (searchResults.summary) {
                    answer += '📊 **Анализ источников**:\n';
                    answer += '• Всего найдено: ' + searchResults.summary.totalSources + '\n';
                    answer += '• Высокая достоверность: ' + searchResults.summary.highCredibility + '\n';
                    answer += '• Средняя достоверность: ' + searchResults.summary.mediumCredibility + '\n';
                    answer += '• Низкая достоверность: ' + searchResults.summary.lowCredibility + '\n';
                }
                
                return {
                    text: answer,
                    type: 'search',
                    searchResults: searchResults,
                    sources: topSources
                };
            } catch (error) {
                console.error('Search error:', error);
                return {
                    text: '❌ Ошибка поиска: ' + error.message + '\n\nПопробуйте:\n1. Проверить подключение к интернету\n2. Выбрать другой поисковый движок\n3. Изменить формулировку запроса',
                    type: 'error'
                };
            }
        } else {
            return {
                text: '🔍 Поиск в интернете отключен в настройках.',
                type: 'info'
            };
        }
    }
    
    async handleToolsMode(message, context) {
        // Route to appropriate tool
        if (message.includes('выполни') || message.includes('код')) {
            if (this.activeTools.codeExecution) {
                const result = await CodeExecutor.execute(message);
                return this.formatAsResponse(result);
            }
        }
        
        // Default to general with tools context
        return this.handleGeneral(message, context);
    }
    
    async handleGeneral(message, context) {
        // Check if reasoning is enabled
        if (this.activeTools.reasoning && this.needsReasoning(message)) {
            return this.handleReasoning(message, context);
        }
        
        // Generate response using topic-specific handlers
        switch (context.topic) {
            case 'programming':
                return this.handleProgramming(message, context);
            case 'science':
                return this.handleScience(message, context);
            case 'business':
                return this.handleBusiness(message, context);
            case 'creative':
                return this.handleCreative(message, context);
            case 'education':
                return this.handleEducation(message, context);
            case 'translation':
                return this.handleTranslation(message, context);
            case 'analysis':
                return this.handleAnalysis(message, context);
            default:
                return this.handleGeneralKnowledge(message, context);
        }
    }
    
    handleGreeting(message) {
        const greetings = [
            'Привет! Я Nova AI, ваш универсальный помощник. Чем могу помочь сегодня?',
            'Здравствуйте! Готов ответить на любые вопросы или помочь с задачами.',
            'Приветствую! Что вас интересует? Могу помочь с кодом, текстом, анализом и многим другим.'
        ];
        
        return {
            text: greetings[Math.floor(Math.random() * greetings.length)],
            type: 'greeting'
        };
    }
    
    handleProgramming(message, context) {
        const response = {
            text: '',
            type: 'programming',
            code: null
        };
        
        // Check for code generation request
        if (message.includes('напиши') || message.includes('создай') || message.includes('код')) {
            response.text = 'Конечно, вот решение:';
            const codeExample = this.generateCodeSnippet(message);
            response.code = codeExample;
        } else {
            response.text = this.getProgrammingAnswer(message);
        }
        
        return response;
    }
    
    handleScience(message, context) {
        return {
            text: this.getScienceAnswer(message),
            type: 'science',
            formulas: this.extractFormulas(message)
        };
    }
    
    handleBusiness(message, context) {
        return {
            text: this.getBusinessAdvice(message),
            type: 'business',
            actionItems: this.extractActionItems(message)
        };
    }
    
    handleCreative(message, context) {
        return {
            text: this.generateCreativeContent(message),
            type: 'creative'
        };
    }
    
    handleEducation(message, context) {
        return {
            text: this.explainConcept(message),
            type: 'education',
            steps: this.breakDownExplanation(message)
        };
    }
    
    handleTranslation(message, context) {
        return {
            text: this.translateText(message),
            type: 'translation'
        };
    }
    
    handleAnalysis(message, context) {
        return {
            text: this.analyzeContent(message),
            type: 'analysis',
            summary: this.createSummary(message)
        };
    }
    
    handleGeneralKnowledge(message, context) {
        // Обработка общих вопросов и тем
        const responses = {
            default: 'Я понял ваш вопрос. Давайте разберёмся подробнее. Что именно вас интересует?',
            fact: 'Интересный факт! Вот что я знаю по этой теме...',
            opinion: 'Это интересный вопрос для обсуждения. Вот несколько перспектив...',
            howto: 'Вот пошаговая инструкция как это сделать...',
            whatis: 'Это хороший вопрос о определении понятия...'
        };
        
        // Определяем тип вопроса
        const lower = message.toLowerCase();
        let responseType = 'default';
        
        if (lower.includes('что такое') || lower.includes('кто такой')) {
            responseType = 'whatis';
        } else if (lower.includes('как сделать') || lower.includes('как научиться')) {
            responseType = 'howto';
        } else if (lower.includes('почему') || lower.includes('зачем')) {
            responseType = 'opinion';
        } else if (lower.includes('факт') || lower.includes('правда')) {
            responseType = 'fact';
        }
        
        return {
            text: this.generateGeneralResponse(message, responseType),
            type: 'general',
            subType: responseType
        };
    }
    
    generateGeneralResponse(message, type) {
        const templates = {
            whatis: [
                'Это интересный вопрос! Давайте разберёмся.',
                'Хороший вопрос о терминологии.',
                'Давайте определим это понятие.'
            ],
            howto: [
                'Вот как это можно сделать:',
                'Пошаговая инструкция:',
                'Рекомендации по выполнению:'
            ],
            opinion: [
                'Это сложный вопрос с несколькими перспективами.',
                'Давайте рассмотрим разные точки зрения.',
                'Есть несколько подходов к этому вопросу.'
            ],
            fact: [
                'Интересный факт!',
                'Вот что известно по этой теме:',
                'Научные данные говорят следующее:'
            ],
            default: [
                'Я понял ваш вопрос.',
                'Давайте разберёмся подробнее.',
                'Хороший вопрос! Вот что я думаю:'
            ]
        };
        
        const template = templates[type] || templates.default;
        const intro = template[Math.floor(Math.random() * template.length)];
        
        // Генерируем развёрнутый ответ
        return intro + ' ' + this.generateDetailedResponse(message, type);
    }
    
    generateDetailedResponse(message, type) {
        // Простая эвристика для генерации ответа
        const wordCount = message.split(' ').length;
        
        if (wordCount < 5) {
            return 'Можете уточнить ваш вопрос? Я хочу дать максимально полезный ответ.';
        }
        
        return 'На основе вашего запроса я могу сказать следующее: эта тема требует комплексного рассмотрения. Важно учитывать различные аспекты и контекст. Если у вас есть дополнительные вопросы — задавайте!';
    }
    
    async handleReasoning(message, context) {
        const result = await ReasoningEngine.solveWithCoT(message);
        return {
            text: result.userPrompt,
            type: 'reasoning',
            chainOfThought: true,
            reasoningTrace: []
        };
    }
        
    needsReasoning(message) {
        var self = this;
        var reasoningKeywords = [
            'почему', 'как', 'объясни', 'докажи', 'реши',
            'сравни', 'проанализируй', 'оцени', 'спрогнозируй'
        ];
        return reasoningKeywords.some(function(k) {
            return message.toLowerCase().includes(k);
        });
    }
    
    detectIntent(message) {
        const lower = message.toLowerCase();
        
        if (/^(привет|здравствуй|hello|hi)/i.test(lower)) return 'greeting';
        if (/(напиши|создай|придумай|генер)/.test(lower)) return 'creative';
        if (/(объясни|расскажи|что такое)/.test(lower)) return 'explanation';
        if (/(почему|как|докажи|реши)/.test(lower)) return 'reasoning';
        
        return 'general';
    }
    
    handleExplanation(message, context) {
        // Обработка запросов на объяснение
        return {
            text: this.explainConcept(message),
            type: 'explanation',
            steps: this.breakDownExplanation(message)
        };
    }
    
    learn(question, response, topic) {
        // Store conversation pattern
        const patterns = this.memory.get(topic) || [];
        patterns.push({
            question: question.slice(0, 100),
            response: response.slice(0, 200),
            timestamp: Date.now()
        });
        
        // Keep last 50 patterns per topic
        if (patterns.length > 50) patterns.shift();
        this.memory.set(topic, patterns);
    }
    
    estimateTokens(text) {
        // Rough estimate: 1 token ≈ 4 characters in Russian
        return Math.ceil(text.length / 4);
    }
    
    formatAsResponse(result) {
        return {
            text: result.userPrompt || result.systemPrompt,
            type: 'formatted',
            metadata: result
        };
    }
        
    makeConversational(text) {
        // Make text more natural for voice
        return text
            .replace(/\*\*(.+?)\*\*/g, '$1')
            .replace(/`(.+?)`/g, '$1')
            .replace(/\n/g, '. ')
            .slice(0, 200);
    }
    
    // Helper methods with actual content
    generateCodeSnippet(message) {
        if (message.includes('react')) {
            return {
                language: 'jsx',
                code: 'function Component() {\n  return <div>Hello World</div>;\n}'
            };
        } else if (message.includes('python')) {
            return {
                language: 'python',
                code: 'def hello():\n    print("Hello World")'
            };
        }
        return {
            language: 'javascript',
            code: 'console.log("Hello World");'
        };
    }
        
    getProgrammingAnswer(message) {
        return 'Это вопрос по программированию. Я могу помочь с кодом на JavaScript, Python, React и других языках. Опишите задачу подробнее.';
    }
    
    getScienceAnswer(message) {
        return 'Это научный вопрос. Я постараюсь объяснить концепцию понятно и точно, с примерами если нужно.';
    }
    
    getBusinessAdvice(message) {
        return 'Это бизнес-вопрос. Я могу помочь с идеями для стартапа, маркетинговой стратегией или анализом рынка.';
    }
    
    generateCreativeContent(message) {
        return 'Я могу помочь с творческими задачами: написание текстов, идей, сценариев, стихов. Опишите что нужно.';
    }
    
    explainConcept(message) {
        return 'Я объясню эту концепцию пошагово, с примерами и аналогиями для лучшего понимания.';
    }
    
    translateText(message) {
        return 'Я переведу этот текст, сохраняя смысл и учитывая контекст.';
    }
    
    analyzeContent(message) {
        return 'Я проанализирую этот контент и выделю ключевые моменты, паттерны и инсайты.';
    }
    
    createSummary(message) {
        return message.slice(0, 100) + '...';
    }
    
    extractFormulas(message) {
        return [];
    }
    
    extractActionItems(message) {
        return [];
    }
    
    breakDownExplanation(message) {
        return ['Шаг 1: Определение', 'Шаг 2: Примеры', 'Шаг 3: Применение'];
    }
    
    parseCodeRequest(message) {
        const request = {
            type: 'generate',
            language: 'javascript',
            task: message,
            code: '',
            error: '',
            options: {}
        };
        
        if (message.includes('исправь') || message.includes('ошибк')) {
            request.type = 'debug';
        } else if (message.includes('объясни')) {
            request.type = 'explain';
        }
        
        // Detect language
        if (message.includes('python')) request.language = 'python';
        else if (message.includes('react')) request.language = 'react';
        else if (message.includes('rust')) request.language = 'rust';
        
        return request;
    },
    
    learnFromSearch: function(query, searchResults) {
        if (!searchResults.results || searchResults.results.length === 0) return;
        var topic = this.detectTopic(query);
        var patterns = this.memory.get(topic) || [];
        var topSources = searchResults.results.slice(0, 3);
        patterns.push({
            query: query,
            answer: topSources.map(function(s) { return s.snippet; }).join(' '),
            timestamp: Date.now(),
            learnedFromSearch: true
        });
        if (patterns.length > 100) patterns.shift();
        this.memory.set(topic, patterns);
        console.log('✅ Сохранено в память:', topic);
    },
    
    detectTopic: function(message) {
        var lower = message.toLowerCase();
        if (lower.includes('программ') || lower.includes('код') || lower.includes('javascript') || lower.includes('python')) return 'programming';
        if (lower.includes('наук') || lower.includes('физик') || lower.includes('биолог') || lower.includes('хим')) return 'science';
        if (lower.includes('бизнес') || lower.includes('финанс') || lower.includes('маркетинг')) return 'business';
        if (lower.includes('творч') || lower.includes('стих') || lower.includes('текст')) return 'creative';
        return 'general';
    }
}

// Export for use in app
const novaBrain = new NovaAIBrain();

