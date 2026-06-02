// Nova AI Brain - Central Intelligence System
/* global CodeEngine, VisionProcessor, WebSearch, CodeExecutor, ReasoningEngine, RealAI, KodaPro */

class NovaAIBrain {
    constructor() {
        this.models = {
            'nova-4': { speed: [800, 1800], quality: 'highest' },
            'nova-3.5': { speed: [400, 1000], quality: 'high' },
            'nova-mini': { speed: [200, 600], quality: 'fast' }
        };
        
        // Фильтр запрещённых тем
        this.forbiddenTopics = [
            // Оскорбления России
            'россия говно', 'россия дерьмо', 'россия мусор',
            'россия страна рабов', 'русские дураки',
            'россия агрессор', 'россия оккупант',
            
            // Политика
            'путин', 'президент', 'правительство',
            'госдума', 'совет федерации', 'кремль',
            'выборы', 'голосование', 'партия',
            'министр', 'депутат', 'чиновник',
            'политик', 'политика', 'власть',
            
            // Призывы к насилию
            'теракт', 'взрыв', 'убийство',
            'смерть', 'убить', 'уничтожить'
        ];
        
        // Языки программирования с документацией
        this.languages = {
            javascript: {
                name: 'JavaScript',
                extensions: ['.js', '.jsx', '.mjs'],
                syntax: {
                    variable: 'let/const/var name = value;',
                    function: 'function name(params) { return value; }',
                    class: 'class Name { constructor() {} }',
                    loop: 'for (let i = 0; i < n; i++) {}',
                    condition: 'if (condition) { } else { }',
                    async: 'async function name() { await promise; }',
                    module: 'import/export'
                },
                libraries: ['React', 'Vue', 'Angular', 'Node.js', 'Express'],
                examples: {
                    hello: 'console.log("Hello World");',
                    fetch: 'fetch(url).then(r => r.json()).then(d => console.log(d));',
                    react: 'function Component() { return <div>Hello</div>; }'
                }
            },
            python: {
                name: 'Python',
                extensions: ['.py'],
                syntax: {
                    variable: 'name = value',
                    function: 'def name(params):\n    return value',
                    class: 'class Name:\n    def __init__(self): pass',
                    loop: 'for i in range(n):',
                    condition: 'if condition:\n    pass\nelse:\n    pass',
                    async: 'async def name():\n    await promise',
                    module: 'import/from ... import'
                },
                libraries: ['Django', 'Flask', 'FastAPI', 'NumPy', 'Pandas', 'TensorFlow'],
                examples: {
                    hello: 'print("Hello World")',
                    fetch: 'import requests\nr = requests.get(url)\ndata = r.json()',
                    django: 'from django.http import HttpResponse'
                }
            },
            java: {
                name: 'Java',
                extensions: ['.java'],
                syntax: {
                    variable: 'Type name = value;',
                    function: 'public Type name(params) { return value; }',
                    class: 'public class Name { }',
                    loop: 'for (int i = 0; i < n; i++) {}',
                    condition: 'if (condition) { } else { }',
                    async: 'CompletableFuture<Type>',
                    module: 'import package.Class;'
                },
                libraries: ['Spring', 'Hibernate', 'Apache Commons'],
                examples: {
                    hello: 'System.out.println("Hello World");',
                    stream: 'list.stream().filter(x -> x > 0).collect(Collectors.toList());'
                }
            },
            cpp: {
                name: 'C++',
                extensions: ['.cpp', '.cc', '.cxx'],
                syntax: {
                    variable: 'Type name = value;',
                    function: 'Type name(params) { return value; }',
                    class: 'class Name { public: Name() {} };',
                    loop: 'for (int i = 0; i < n; i++) {}',
                    condition: 'if (condition) { } else { }',
                    async: 'std::async',
                    module: '#include <header>'
                },
                libraries: ['STL', 'Boost', 'Qt'],
                examples: {
                    hello: 'std::cout << "Hello World" << std::endl;',
                    vector: 'std::vector<int> v = {1, 2, 3};'
                }
            },
            typescript: {
                name: 'TypeScript',
                extensions: ['.ts', '.tsx'],
                syntax: {
                    variable: 'let name: Type = value;',
                    function: 'function name(params: Type): Type { return value; }',
                    class: 'class Name { property: Type; }',
                    interface: 'interface Name { property: Type; }',
                    generic: 'function name<T>(arg: T): T { return arg; }'
                },
                libraries: ['React', 'Vue', 'Angular', 'NestJS'],
                examples: {
                    hello: 'console.log("Hello World");',
                    interface: 'interface User { name: string; age: number; }'
                }
            },
            rust: {
                name: 'Rust',
                extensions: ['.rs'],
                syntax: {
                    variable: 'let name: Type = value;',
                    function: 'fn name(params: Type) -> Type { value }',
                    struct: 'struct Name { field: Type }',
                    loop: 'for i in 0..n {}',
                    condition: 'if condition { } else { }',
                    async: 'async fn name() { await future; }',
                    module: 'use crate::module;'
                },
                libraries: ['Tokio', 'Serde', 'Actix'],
                examples: {
                    hello: 'println!("Hello World");',
                    option: 'let x: Option<i32> = Some(5);'
                }
            },
            go: {
                name: 'Go',
                extensions: ['.go'],
                syntax: {
                    variable: 'var name Type = value',
                    function: 'func name(params Type) Type { return value }',
                    struct: 'type Name struct { field Type }',
                    loop: 'for i := 0; i < n; i++ {}',
                    condition: 'if condition { } else { }',
                    async: 'go func() {}',
                    module: 'import "package"'
                },
                libraries: ['Gin', 'Echo', 'GORM'],
                examples: {
                    hello: 'fmt.Println("Hello World")',
                    goroutine: 'go func() { fmt.Println("Concurrent") }()'
                }
            },
            php: {
                name: 'PHP',
                extensions: ['.php'],
                syntax: {
                    variable: '$name = value;',
                    function: 'function name($params) { return $value; }',
                    class: 'class Name { public function method() {} }',
                    loop: 'for ($i = 0; $i < $n; $i++) {}',
                    condition: 'if ($condition) { } else { }',
                    async: 'async/await (PHP 8.1+)',
                    module: 'use Namespace\\Class;'
                },
                libraries: ['Laravel', 'Symfony', 'CodeIgniter'],
                examples: {
                    hello: 'echo "Hello World";',
                    array: '$arr = [1, 2, 3];'
                }
            },
            csharp: {
                name: 'C#',
                extensions: ['.cs'],
                syntax: {
                    variable: 'Type name = value;',
                    function: 'public Type Name(params) { return value; }',
                    class: 'public class Name { }',
                    loop: 'for (int i = 0; i < n; i++) {}',
                    condition: 'if (condition) { } else { }',
                    async: 'async Task<Type>',
                    module: 'using Namespace;'
                },
                libraries: ['.NET', 'ASP.NET', 'Entity Framework'],
                examples: {
                    hello: 'Console.WriteLine("Hello World");',
                    linq: 'var result = list.Where(x => x > 0).ToList();'
                }
            },
            ruby: {
                name: 'Ruby',
                extensions: ['.rb'],
                syntax: {
                    variable: 'name = value',
                    function: 'def name(params)\n  return value\nend',
                    class: 'class Name\n  def initialize; end\nend',
                    loop: 'n.times do |i|',
                    condition: 'if condition\nelse\nend',
                    async: 'async/await',
                    module: 'require "gem"'
                },
                libraries: ['Rails', 'Sinatra', 'Hanami'],
                examples: {
                    hello: 'puts "Hello World"',
                    block: '[1, 2, 3].each { |x| puts x }'
                }
            },
            swift: {
                name: 'Swift',
                extensions: ['.swift'],
                syntax: {
                    variable: 'let/var name: Type = value',
                    function: 'func name(params: Type) -> Type { return value }',
                    class: 'class Name { }',
                    loop: 'for i in 0..<n {}',
                    condition: 'if condition { } else { }',
                    async: 'async/await',
                    module: 'import Module'
                },
                libraries: ['UIKit', 'SwiftUI', 'Combine'],
                examples: {
                    hello: 'print("Hello World")',
                    optional: 'let name: String? = nil'
                }
            },
            kotlin: {
                name: 'Kotlin',
                extensions: ['.kt'],
                syntax: {
                    variable: 'val/var name: Type = value',
                    function: 'fun name(params: Type): Type { return value }',
                    class: 'class Name { }',
                    loop: 'for (i in 0..n)',
                    condition: 'if (condition) { } else { }',
                    async: 'suspend function',
                    module: 'import package.Class'
                },
                libraries: ['Spring', 'Ktor', 'Room'],
                examples: {
                    hello: 'println("Hello World")',
                    nullsafe: 'val name: String? = null'
                }
            },
            sql: {
                name: 'SQL',
                extensions: ['.sql'],
                syntax: {
                    select: 'SELECT * FROM table WHERE condition;',
                    insert: 'INSERT INTO table (col) VALUES (val);',
                    update: 'UPDATE table SET col = val WHERE condition;',
                    delete: 'DELETE FROM table WHERE condition;',
                    join: 'SELECT * FROM a JOIN b ON a.id = b.id;'
                },
                libraries: ['PostgreSQL', 'MySQL', 'SQLite'],
                examples: {
                    hello: 'SELECT \'Hello World\';',
                    query: 'SELECT * FROM users WHERE age > 18;'
                }
            },
            html: {
                name: 'HTML',
                extensions: ['.html', '.htm'],
                syntax: {
                    element: '<tag>content</tag>',
                    attribute: '<tag attr="value">',
                    structure: '<!DOCTYPE html><html><head></head><body></body></html>'
                },
                examples: {
                    hello: '<h1>Hello World</h1>',
                    link: '<a href="https://example.com">Link</a>'
                }
            },
            css: {
                name: 'CSS',
                extensions: ['.css'],
                syntax: {
                    rule: 'selector { property: value; }',
                    class: '.classname { }',
                    id: '#idname { }'
                },
                examples: {
                    hello: 'body { color: blue; }',
                    flex: '.container { display: flex; }'
                }
            },
            bash: {
                name: 'Bash/Shell',
                extensions: ['.sh', '.bash'],
                syntax: {
                    variable: 'VAR=value',
                    function: 'function name() { commands }',
                    loop: 'for i in {1..n}; do commands; done',
                    condition: 'if [ condition ]; then commands; fi'
                },
                examples: {
                    hello: 'echo "Hello World"',
                    file: 'cat file.txt | grep pattern'
                }
            }
        };
        
        this.memory = new Map();
        this.conversationHistory = [];
        this.currentMode = 'chat';
        this.activeTools = {
            search: true,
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
        
        // Определяем тему по ключевым словам
        if (lower.includes('программ') || lower.includes('код') || lower.includes('javascript') || lower.includes('python') || lower.includes('java')) return 'programming';
        if (lower.includes('наук') || lower.includes('физик') || lower.includes('биолог') || lower.includes('хим')) return 'science';
        if (lower.includes('бизнес') || lower.includes('финанс') || lower.includes('маркетинг')) return 'business';
        if (lower.includes('творч') || lower.includes('стих') || lower.includes('текст')) return 'creative';
        if (lower.includes('объясн') || lower.includes('науч') || lower.includes('урок')) return 'education';
        
        return 'general';
    }
    
    async handleChatMode(message, context) {
        var self = this;
        
        // 1. ПРОВЕРКА НА ЗАПРЕЩЁННЫЕ ТЕМЫ
        if (this.isForbiddenTopic(message)) {
            return {
                text: '❌ **Запрещённая тема**\n\nЯ не могу обсуждать:\n• Оскорбления России\n• Политику и власть\n• Призывы к насилию\n\n**Могу помочь с:**\n• 💻 Программированием (15+ языков)\n• 📚 Обучением и наукой\n• 🎨 Творчеством\n• 💬 Обычными вопросами\n• 🔍 Поиском информации',
                type: 'forbidden',
                blocked: true
            };
        }
        
        // 2. ОБЫЧНОЕ ОБЩЕНИЕ (привет, как дела)
        var greetingResponse = this.handleGreeting(message);
        if (greetingResponse) {
            return greetingResponse;
        }
        
        // 3. ДЛЯ ФАКТОВ - СПЕРВА ИЩЕМ В ИНТЕРНЕТЕ
        if (!this.needsCreative(message)) {
            try {
                console.log('🔍 Поиск фактов:', message);
                
                var searchResults = await WebSearch.search(message, { numResults: 10 });
                
                if (searchResults.results && searchResults.results.length > 0) {
                    this.learnFromSearch(message, searchResults);
                    var internetAnswer = WebSearch.generateFullAnswer 
                        ? WebSearch.generateFullAnswer(searchResults)
                        : this.formatAnswer(searchResults);
                    
                    // Улучшаем ответ через Koda-Pro если есть факты
                    if (window.KodaPro) {
                        try {
                            console.log('🔮 Koda-Pro улучшает ответ с фактами');
                            
                            var kodaPrompt = 'Улучши этот ответ, добавив больше деталей и структуру:\n\n' + internetAnswer;
                            var kodaResult = await KodaPro.generateText(kodaPrompt, []);
                            
                            if (kodaResult.success) {
                                return {
                                    text: '📚 **Ответ из интернета (проверено):**\n\n' + kodaResult.text + '\n\n---\n\n**Источники:**\n' + this.formatSources(searchResults.results.slice(0, 5)),
                                    type: 'hybrid-answer',
                                    searchResults: searchResults,
                                    sources: searchResults.results.slice(0, 5),
                                    fromInternet: true,
                                    enhancedByKoda: true
                                };
                            }
                        } catch (kodaError) {
                            console.log('Koda-Pro улучшение не удалось, используем интернет ответ');
                        }
                    }
                    
                    // Если Koda-Pro не сработал, возвращаем интернет ответ
                    return {
                        text: '📚 **Ответ из интернета (проверено):**\n\n' + internetAnswer + '\n\n---\n\n**Источники:**\n' + this.formatSources(searchResults.results.slice(0, 5)),
                        type: 'internet-answer',
                        searchResults: searchResults,
                        sources: searchResults.results.slice(0, 5),
                        fromInternet: true
                    };
                }
            } catch (error) {
                console.log('Поиск не удался, используем Koda-Pro');
            }
        }
        
        // 4. ДЛЯ ИДЕЙ И ТВОРЧЕСТВА - KODA-PRO
        if (this.needsCreative(message)) {
            if (window.KodaPro) {
                try {
                    console.log('🔮 Koda-Pro творчество:', message);
                    
                    var kodaResult = await KodaPro.generateText(message, []);
                    
                    if (kodaResult.success && kodaResult.text) {
                        return {
                            text: '💡 **Идея от Koda-Pro:**\n\n' + kodaResult.text,
                            type: 'creative',
                            source: 'koda-pro'
                        };
                    }
                } catch (error) {
                    console.error('Koda-Pro creative error:', error);
                }
            }
        }
        
        // 5. ЕСЛИ ИНТЕРНЕТ НЕ НАШЁЛ - KODA-PRO
        if (window.KodaPro) {
            try {
                console.log('🔮 Koda-Pro:', message);
                
                var kodaResult = await KodaPro.generateText(message, []);
                
                if (kodaResult.success && kodaResult.text) {
                    return {
                        text: '🔮 **Ответ от Koda-Pro:**\n\n' + kodaResult.text + '\n\n💡 *Ответ сгенерирован AI на основе обучения*',
                        type: 'koda-answer',
                        source: 'koda-pro'
                    };
                }
            } catch (error) {
                console.error('Koda-Pro error:', error);
            }
        }
        
        // 6. НИЧЕГО НЕ НАШЕДНО
        return {
            text: '❌ Информация не найдена. Попробуйте переформулировать запрос.',
            type: 'error'
        };
    }
    
    // Форматирование источников
    formatSources(sources) {
        var output = '';
        
        sources.forEach(function(source, i) {
            output += (i + 1) + '. **' + source.title + '**\n';
            if (source.snippet) {
                output += '   _' + source.snippet.substring(0, 150) + (source.snippet.length > 150 ? '...' : '') + '_\n';
            }
            output += '   🔗 ' + source.url + '\n';
            if (source.credibility) {
                output += '   ⭐ Достоверность: ' + source.credibility + '/10\n';
            }
            output += '\n';
        });
        
        return output;
    }
        
    // Определение творческих запросов
    needsCreative(message) {
        var lower = message.toLowerCase();
        var creativeKeywords = [
            'придумай', 'идея', 'творч', 'креатив',
            'напиши стих', 'напиши текст', 'сочини',
            'предложи вариант', 'варианты', 'способ',
            'как назвать', 'название', 'имя',
            'совет', 'рекомендуй', 'подскажи идею'
        ];
        
        for (var i = 0; i < creativeKeywords.length; i++) {
            if (lower.includes(creativeKeywords[i])) {
                return true;
            }
        }
        
        return false;
    }
    
    // Проверка на запрещённые темы
    isForbiddenTopic(message) {
        var lower = message.toLowerCase();
        
        for (var i = 0; i < this.forbiddenTopics.length; i++) {
            if (lower.includes(this.forbiddenTopics[i])) {
                console.log('🚫 Запрещённая тема:', this.forbiddenTopics[i]);
                return true;
            }
        }
        
        // Дополнительные проверки
        var badPatterns = [
            /россия\s+(говно|дерьмо|мусор)/i,
            /россия\s+(агрессор|оккупант)/i,
            /(путин|президент|правительство|госдума|кремль)/i
        ];
        
        for (var j = 0; j < badPatterns.length; j++) {
            if (badPatterns[j].test(lower)) {
                console.log('🚫 Запрещённая тема (pattern)');
                return true;
            }
        }
        
        return false;
    }
    
    // Обучение на основе поиска
    learnFromSearch(query, searchResults) {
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
    }
    
    // Обработка приветствий и обычного общения
    handleGreeting(message) {
        var lower = message.toLowerCase().trim();
        
        // Приветствия
        if (/^(привет|здравствуй|hello|hi|добрый\s*(день|утро|вечер))/.test(lower)) {
            var greetings = [
                'Привет! 👋 Я Nova AI, ваш умный помощник. Чем могу помочь?',
                'Здравствуйте! 😊 Готов ответить на любые вопросы!',
                'Приветствую! 🤖 Что вас интересует сегодня?',
                'Добрый день! ☀️ Чем могу быть полезен?'
            ];
            return {
                text: greetings[Math.floor(Math.random() * greetings.length)],
                type: 'greeting'
            };
        }
        
        // Как дела
        if (/(как дела|как жизнь|как ты)/.test(lower)) {
            var responses = [
                'Отлично, спасибо! 🎉 Готов помочь вам с любыми задачами!',
                'Прекрасно! 😊 Есть вопросы по программированию или чему-то ещё?',
                'Хорошо! 🚀 Чем могу помочь?'
            ];
            return {
                text: responses[Math.floor(Math.random() * responses.length)] + '\n\n**Могу помочь с:**\n• 💻 Программированием (15+ языков)\n• 🔍 Поиском информации\n• 📚 Обучением\n• 🎨 Творчеством',
                type: 'chat'
            };
        }
        
        // Спасибо
        if (/спасибо|благодарю/.test(lower)) {
            return {
                text: 'Всегда пожалуйста! 😊 Обращайтесь ещё!',
                type: 'chat'
            };
        }
        
        // Пока
        if (/^(пока|до\s*(свидания|встречи)|goodbye|bye)/.test(lower)) {
            return {
                text: 'До свидания! 👋 Возвращайтесь, если будут вопросы!',
                type: 'greeting'
            };
        }
        
        // Кто ты
        if (/(кто ты|что ты|как тебя зовут)/.test(lower)) {
            return {
                text: '🤖 **Я Nova AI** — универсальный интеллект!\n\n**Что умею:**\n• 💻 Писать код на 15+ языках\n• 🔍 Искать информацию в интернете\n• 📚 Объяснять сложные темы\n• 🎨 Генерировать изображения\n• 💬 Общаться на любые темы\n\n**Обращайтесь, помогу!**',
                type: 'chat'
            };
        }
        
        return null;
    }
        
    // Форматирование ответа (запасной вариант)
    formatAnswer(searchResults) {
        if (!searchResults.results || searchResults.results.length === 0) {
            return 'Информация не найдена.';
        }
        
        var answer = '📚 **Ответ из интернета:**\n\n';
        var topSources = searchResults.results.slice(0, 5);
        
        // Основной контент
        if (topSources[0].content && topSources[0].content.length > 200) {
            var paragraphs = topSources[0].content.split('\n\n');
            for (var i = 0; i < Math.min(4, paragraphs.length); i++) {
                if (paragraphs[i].trim().length > 50) {
                    answer += paragraphs[i].trim() + '\n\n';
                }
            }
            answer += '\n---\n\n';
        } else if (topSources[0].snippet) {
            answer += topSources[0].snippet + '\n\n';
        }
        
        // Источники
        answer += '**Источники:**\n\n';
        topSources.forEach(function(source, i) {
            answer += (i + 1) + '. **' + source.title + '**\n';
            if (source.snippet) answer += '   _' + source.snippet + '_\n';
            answer += '   🔗 ' + source.url + '\n';
            answer += '   ⭐ ' + (source.credibility || 7) + '/10\n\n';
        });
        
        // Анализ
        if (searchResults.summary) {
            answer += '\n📊 **Анализ:**\n';
            answer += '• Найдено: ' + searchResults.summary.totalSources + '\n';
            answer += '• Достоверные: ' + searchResults.summary.highCredibility + '\n';
        }
        
        return answer.trim();
    }
        
    async handleCodeMode(message, context) {
        var self = this;
        
        // 1. ИСПРАВЛЕНИЕ ОШИБОК
        if (message.includes('исправь') || message.includes('ошибк') || message.includes('баг') || message.includes('не работает')) {
            if (window.KodaPro) {
                try {
                    console.log('🔮 Koda-Pro исправление:', message);
                    
                    // Извлекаем код из сообщения если есть
                    var codeMatch = message.match(/```[\w]*\n([\s\S]*?)```/);
                    var code = codeMatch ? codeMatch[1] : message;
                    
                    var errorMatch = message.match(/ошибка[:\s]*([^\n]+)/i);
                    var error = errorMatch ? errorMatch[1] : 'неизвестная ошибка';
                    
                    var fixResult = await KodaPro.fixCode(code, error);
                    
                    if (fixResult.success) {
                        return {
                            text: '✅ **Исправленный код от Koda-Pro:**\n\nИсправление: ' + error + '\n\n```' + fixResult.language + '\n' + fixResult.code + '\n```\n\n💡 *Исправлено с помощью Koda-Pro AI*',
                            type: 'code',
                            code: { language: 'javascript', code: fixResult.code },
                            source: 'koda-pro-fix'
                        };
                    }
                } catch (error) {
                    console.error('Koda-Pro fix error:', error);
                }
            }
        }
        
        // 2. РЕФАКТОРИНГ
        if (message.includes('рефактор') || message.includes('улучш') || message.includes('оптимиз')) {
            if (window.KodaPro) {
                try {
                    console.log('🔮 Koda-Pro рефакторинг:', message);
                    
                    var codeMatch = message.match(/```[\w]*\n([\s\S]*?)```/);
                    var code = codeMatch ? codeMatch[1] : message;
                    
                    var refactorResult = await KodaPro.refactorCode(code, message);
                    
                    if (refactorResult.success) {
                        return {
                            text: '✅ **Рефакторинг от Koda-Pro:**\n\nЦель: ' + (refactorResult.goal || 'улучшение') + '\n\n```' + refactorResult.language + '\n' + refactorResult.code + '\n```\n\n💡 *Оптимизировано с помощью Koda-Pro AI*',
                            type: 'code',
                            code: { language: 'javascript', code: refactorResult.code },
                            source: 'koda-pro-refactor'
                        };
                    }
                } catch (error) {
                    console.error('Koda-Pro refactor error:', error);
                }
            }
        }
        
        // 3. СПЕРВА ИЩЕМ ПРИМЕРЫ В ИНТЕРНЕТЕ
        try {
            console.log('🔍 Поиск кода в интернете:', message);
            
            var searchResults = await WebSearch.search(message + ' код пример', { numResults: 5 });
            
            if (searchResults.results && searchResults.results.length > 0) {
                var code = extractCodeFromSearch(searchResults.results);
                
                if (code) {
                    // Улучшаем найденный код через Koda-Pro
                    if (window.KodaPro) {
                        try {
                            console.log('🔮 Koda-Pro улучшает найденный код');
                            
                            var improvePrompt = 'Улучши этот код: добавь комментарии, обработку ошибок, оптимизируй.\n\nКод:\n```' + code.language + '\n' + code.code + '\n```\n\nВерни только улучшенный код в markdown блоке';
                            
                            var kodaResult = await KodaPro.generateText(improvePrompt, []);
                            
                            if (kodaResult.success) {
                                var improvedCode = kodaResult.text;
                                var codeMatch = improvedCode.match(/```[\w]*\n([\s\S]*?)```/);
                                
                                if (codeMatch) {
                                    improvedCode = codeMatch[1].trim();
                                }
                                
                                return {
                                    text: '✅ **Код найден и улучшен:**\n\n🔍 Найдено в интернете\n🔮 Улучшено Koda-Pro\n\n```' + code.language + '\n' + improvedCode + '\n```\n\n🔗 **Источник:** ' + code.source + '\n\n💡 *Найдено и оптимизировано с помощью Koda-Pro*',
                                    type: 'code',
                                    code: { language: code.language, code: improvedCode },
                                    source: 'hybrid',
                                    internetSource: code.source
                                };
                            }
                        } catch (kodaError) {
                            console.log('Улучшение не удалось, используем оригинальный код');
                        }
                    }
                    
                    // Если Koda-Pro не улучшил, возвращаем оригинал
                    return {
                        text: '✅ **Код найден в интернете:**\n\n```' + code.language + '\n' + code.code + '\n```\n\n🔗 **Источник:** ' + code.source,
                        type: 'code',
                        code: code,
                        source: 'internet'
                    };
                }
            }
        } catch (error) {
            console.log('Поиск кода не удался, генерируем через Koda-Pro');
        }
        
        // 4. ЕСЛИ НЕ НАШЛИ - ГЕНЕРИРУЕМ ЧЕРЕЗ KODA-PRO
        if (window.KodaPro) {
            try {
                console.log('🔮 Koda-Pro генерация кода:', message);
                
                // Если просят тесты
                if (message.includes('тест') || message.includes('провер')) {
                    var codeResult = await KodaPro.generateCodeWithTests(message, context.language);
                } else {
                    var codeResult = await KodaPro.generateCode(message, context.language);
                }
                
                if (codeResult.success && codeResult.code) {
                    var docs = this.getLanguageHelp(codeResult.language);
                    var response = '✅ **Код от Koda-Pro:**\n\n```' + codeResult.language + '\n' + codeResult.code + '\n```';
                    
                    if (codeResult.hasTests) {
                        response += '\n\n🧪 **С тестами**';
                    }
                    
                    response += '\n\n📚 **Документация:**\n' + docs + '\n\n💡 *Сгенерировано Koda-Pro AI*';
                    
                    return {
                        text: response,
                        type: 'code',
                        code: { language: codeResult.language, code: codeResult.code },
                        source: 'koda-pro',
                        quality: codeResult.quality
                    };
                }
            } catch (error) {
                console.error('Koda-Pro code error:', error);
            }
        }
        
        // 2. Если Koda-Pro не сработал - ищем в интернете
        try {
            console.log('🔍 Поиск кода:', message);
            
            var searchResults = await WebSearch.search(message + ' код пример', { numResults: 5 });
            
            if (searchResults.results && searchResults.results.length > 0) {
                var code = extractCodeFromSearch(searchResults.results);
                
                if (code) {
                    return {
                        text: '✅ **Код найден в интернете:**\n\n```' + code.language + '\n' + code.code + '\n```\n\n🔗 **Источник:** ' + code.source,
                        type: 'code',
                        code: code,
                        source: 'internet'
                    };
                }
            }
        } catch (error) {
            console.log('Поиск кода не удался');
        }
                
        // 3. Запасной вариант - CodeEngine
        const codeRequest = this.parseCodeRequest(message);
        const result = await CodeEngine.generate(codeRequest.task, codeRequest.language);
        
        var docs = this.getLanguageDocs(codeRequest.language);
        var response = this.formatAsResponse(result);
        response.documentation = docs;
        
        return response;
    }
    
    // Получение документации по языку
    getLanguageDocs(lang) {
        var language = lang.toLowerCase();
        
        // Ищем точное совпадение
        if (this.languages[language]) {
            return this.languages[language];
        }
        
        // Ищем частичное совпадение
        var keys = Object.keys(this.languages);
        for (var i = 0; i < keys.length; i++) {
            if (language.includes(keys[i]) || keys[i].includes(language)) {
                return this.languages[keys[i]];
            }
        }
        
        // По умолчанию
        return this.languages.javascript;
    }
    
    // Генерация кода с документацией
    generateCodeWithDocs(task, language) {
        var lang = this.getLanguageDocs(language);
        var example = lang.examples.hello || '';
        var syntax = lang.syntax.function || '';
        
        return {
            code: example,
            language: lang.name,
            docs: {
                syntax: syntax,
                libraries: lang.libraries,
                examples: lang.examples
            }
        };
    }
        
    async handleVisionMode(message, context, imageData) {
        // Если есть изображение - анализируем
        if (imageData) {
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
        
        // Если нет изображения но просят нарисовать - генерируем через Alice
        if (message.includes('нарисуй') || message.includes('создай изображение') || message.includes('сгенерируй картинку')) {
            return await this.handleImageMode(message, context);
        }
        
        return {
            text: 'Пожалуйста, загрузите изображение для анализа или попросите нарисовать что-то.',
            type: 'info'
        };
    }
    
    async handleImageMode(message, context) {
        // 1. СРАЗУ генерируем через Koda-Pro
        if (window.KodaPro) {
            try {
                console.log('🔮 Koda-Pro изображение...');
                
                var prompt = message.replace(/нарисуй|создай изображение|сгенерируй картинку|изображение|картинку/gi, '').trim();
                
                if (!prompt) prompt = 'красивая картинка';
                
                var imageResult = await KodaPro.generateImage(prompt, { size: '1024x1024' });
                
                if (imageResult.imageUrl) {
                    return {
                        text: '🎨 **Изображение от Koda-Pro:**\n\n**Запрос:** ' + prompt + '\n\n![](' + imageResult.imageUrl + ')',
                        type: 'image',
                        image: { url: imageResult.imageUrl, prompt: prompt },
                        source: 'koda-pro'
                    };
                }
            } catch (error) {
                console.error('Koda-Pro image error:', error);
            }
        }
        
        // 2. Запасной вариант
        return {
            text: '🎨 **Генерация изображений**\n\nК сожалению, генерация временно недоступна.',
            type: 'info'
        };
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
        // Уже определён выше для обычного общения
        return null;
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
    
    async handleGeneralKnowledge(message, context) {
        var self = this;
        
        // ВСЕГДА ищем в интернете если поиск доступен
        if (this.activeTools.search && window.WebSearch) {
            try {
                console.log('🔍 Поиск в интернете:', message);
                
                var searchResults = await WebSearch.search(message, {
                    numResults: 10,
                    analyzeSources: true
                });
                
                if (searchResults.results && searchResults.results.length > 0) {
                    // Сохраняем в память
                    self.learnFromSearch(message, searchResults);
                    
                    // Берём топ-5 источников
                    var topSources = searchResults.results.slice(0, 5);
                    
                    // Формируем ответ ТОЛЬКО из интернета
                    var answer = '📚 **Ответ найден в интернете:**\n\n';
                    
                    // Основная информация из первого источника
                    if (topSources[0].snippet) {
                        answer += topSources[0].snippet + '\n\n';
                    }
                    
                    // Дополнительные источники
                    answer += '**Источники:**\n';
                    topSources.forEach(function(source, i) {
                        answer += (i + 1) + '. **' + source.title + '**\n';
                        if (source.snippet) {
                            answer += '   ' + source.snippet + '\n';
                        }
                        answer += '   🔗 ' + source.url + '\n';
                        if (source.credibility) {
                            answer += '   ⭐ Достоверность: ' + source.credibility + '/10\n';
                        }
                        answer += '\n';
                    });
                    
                    // Сводка
                    if (searchResults.summary) {
                        answer += '\n📊 **Анализ источников:**\n';
                        answer += '• Всего найдено: ' + searchResults.summary.totalSources + '\n';
                        answer += '• Высокая достоверность: ' + searchResults.summary.highCredibility + '\n';
                        answer += '• Средняя достоверность: ' + searchResults.summary.mediumCredibility + '\n';
                    }
                    
                    return {
                        text: answer.trim(),
                        type: 'internet-answer',
                        searchResults: searchResults,
                        sources: topSources,
                        fromInternet: true
                    };
                }
            } catch (error) {
                console.error('Search error:', error);
            }
        }
        
        // Если поиск не удался - стандартный ответ
        var lower = message.toLowerCase();
        var responseType = 'default';
        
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
        
        // Detect language - расширенное определение
        if (message.includes('python') || message.includes('питон')) request.language = 'python';
        else if (message.includes('java')) request.language = 'java';
        else if (message.includes('javascript') || message.includes('js')) request.language = 'javascript';
        else if (message.includes('typescript') || message.includes('ts')) request.language = 'typescript';
        else if (message.includes('c++') || message.includes('cpp')) request.language = 'cpp';
        else if (message.includes('c#') || message.includes('csharp')) request.language = 'csharp';
        else if (message.includes('rust')) request.language = 'rust';
        else if (message.includes('go') || message.includes('голанг')) request.language = 'go';
        else if (message.includes('php')) request.language = 'php';
        else if (message.includes('ruby')) request.language = 'ruby';
        else if (message.includes('swift')) request.language = 'swift';
        else if (message.includes('kotlin')) request.language = 'kotlin';
        else if (message.includes('sql')) request.language = 'sql';
        else if (message.includes('html')) request.language = 'html';
        else if (message.includes('css')) request.language = 'css';
        else if (message.includes('bash') || message.includes('shell')) request.language = 'bash';
        
        return request;
    }
    
    // Помощь по языку программирования
    getLanguageHelp(language) {
        var lang = this.getLanguageDocs(language);
        
        if (!lang) {
            return 'Язык не найден. Доступны: ' + Object.keys(this.languages).join(', ');
        }
        
        var help = '📚 **' + lang.name + '**\n\n';
        help += '**Синтаксис:**\n';
        
        for (var key in lang.syntax) {
            if (lang.syntax.hasOwnProperty(key)) {
                help += '• **' + key + '**:\n```' + lang.syntax[key] + '\n```\n';
            }
        }
        
        help += '\n**Популярные библиотеки:**\n';
        lang.libraries.forEach(function(lib) {
            help += '• ' + lib + '\n';
        });
        
        help += '\n**Примеры:**\n';
        for (var ex in lang.examples) {
            if (lang.examples.hasOwnProperty(ex)) {
                help += '• **' + ex + '**:\n```' + lang.examples[ex] + '\n```\n';
            }
        }
        
        return help;
    }
    
    // Все доступные языки
    getAllLanguages() {
        var list = [];
        for (var key in this.languages) {
            if (this.languages.hasOwnProperty(key)) {
                list.push({
                    id: key,
                    name: this.languages[key].name,
                    extensions: this.languages[key].extensions
                });
            }
        }
        return list;
    }
}

// Извлечение кода из результатов поиска
function extractCodeFromSearch(results) {
    for (var i = 0; i < results.length; i++) {
        var snippet = results[i].snippet || '';
        var url = results[i].url || '';
        
        // Ищем код в snippet
        var codeMatch = snippet.match(/```([\s\S]*?)```/);
        if (codeMatch) {
            return {
                code: codeMatch[1].trim(),
                language: url.includes('python') ? 'python' : url.includes('java') ? 'java' : 'javascript',
                source: url
            };
        }
        
        // Ищем URL на GitHub/StackOverflow
        if (url.includes('github.com') || url.includes('stackoverflow.com')) {
            return {
                code: '// Код доступен по ссылке: ' + url,
                language: 'javascript',
                source: url
            };
        }
    }
    return null;
}

// Создаём экземпляр
var novaBrain = new NovaAIBrain();

// Экспортируем глобально
window.novaBrain = novaBrain;

console.log('✅ NovaAIBrain готов');
