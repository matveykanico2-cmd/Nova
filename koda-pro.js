// Koda-Pro API Integration
// Универсальный AI от NLP-Core-Team

var KodaPro = {
    API_KEY: 'AQVN2PIqJMJL2IAd2nXFjmoYaRK0WXHnJ_P_SgOH',
    API_URL: 'https://llm.api.cloud.yandex.net/foundationModels/v1/completion',
    ART_URL: 'https://api.cloud.yandex.net/foundationModels/v1/imageGeneration',
    
    // Модель Koda-Pro
    model: 'yandexgpt/latest',
    
    // Генерация текста
    async generateText(prompt, history = []) {
        try {
            console.log('🔮 Koda-Pro текст:', prompt);
            
            var messages = [];
            
            // Добавляем историю если есть
            if (history && history.length > 0) {
                history.forEach(function(msg) {
                    if (msg.role && msg.content) {
                        messages.push({
                            role: msg.role,
                            text: msg.content
                        });
                    }
                });
            }
            
            // Добавляем текущий запрос
            messages.push({
                role: 'user',
                text: prompt
            });
            
            var response = await fetch(this.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Api-key ' + this.API_KEY
                },
                body: JSON.stringify({
                    modelUri: this.model,
                    completionOptions: {
                        stream: false,
                        temperature: 0.7,
                        maxTokens: 2000
                    },
                    messages: messages
                })
            });
            
            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }
            
            var data = await response.json();
            
            if (data.result && data.result.alternatives && data.result.alternatives[0]) {
                var text = data.result.alternatives[0].message.text;
                
                return {
                    success: true,
                    text: text,
                    model: 'koda-pro',
                    tokens: data.result.usage ? data.result.usage.totalTokens : 0
                };
            }
            
            return {
                success: false,
                text: 'Koda-Pro не ответил'
            };
            
        } catch (error) {
            console.error('Koda-Pro error:', error);
            return {
                success: false,
                text: 'Ошибка Koda-Pro: ' + error.message
            };
        }
    },
    
    // Генерация кода
    async generateCode(prompt, language) {
        try {
            console.log('🔮 Koda-Pro код:', prompt, language);
            
            // Шаблоны для разных языков
            var languagePrompts = {
                python: 'Напиши чистый, хорошо документированный Python код. Используй type hints, docstrings и PEP 8. Верни ТОЛЬКО код в markdown блоках ```python ... ```',
                javascript: 'Напиши современный ES6+ JavaScript код. Используй async/await, const/let, стрелочные функции. Верни ТОЛЬКО код в markdown блоках ```javascript ... ```',
                typescript: 'Напиши TypeScript код с правильными типами и интерфейсами. Верни ТОЛЬКО код в markdown блоках ```typescript ... ```',
                java: 'Напиши Java код с правильными классами и методами. Используй современные возможности Java 11+. Верни ТОЛЬКО код в markdown блоках ```java ... ```',
                cpp: 'Напиши современный C++ код (C++17/20). Используй smart pointers, range-based for, auto. Верни ТОЛЬКО код в markdown блоках ```cpp ... ```',
                rust: 'Напиши idiomatic Rust код с правильным владением и borrowing. Верни ТОЛЬКО код в markdown блоках ```rust ... ```',
                go: 'Напиши чистый Go код с proper error handling. Используй goroutines если нужно. Верни ТОЛЬКО код в markdown блоках ```go ... ```',
                php: 'Напиши современный PHP 8+ код с typed properties и match expressions. Верни ТОЛЬКО код в markdown блоках ```php ... ```',
                csharp: 'Напиши C# код с modern C# features (LINQ, async/await, pattern matching). Верни ТОЛЬКО код в markdown блоках ```csharp ... ```',
                ruby: 'Напиши идиоматичный Ruby код. Используй блоки, enumerables, метaprogramming когда уместно. Верни ТОЛЬКО код в markdown блоках ```ruby ... ```',
                swift: 'Напиши Swift код с modern Swift features. Используй Optionals, closures, result builders. Верни ТОЛЬКО код в markdown блоках ```swift ... ```',
                kotlin: 'Напиши Kotlin код с idiomatic patterns. Используй null safety, coroutines, extension functions. Верни ТОЛЬКО код в markdown блоках ```kotlin ... ```',
                sql: 'Напиши оптимизированный SQL запрос с правильными JOINs и индексами. Верни ТОЛЬКО код в markdown блоках ```sql ... ```',
                html: 'Напиши семантический HTML5 код с правильными атрибутами и доступностью. Верни ТОЛЬКО код в markdown блоках ```html ... ```',
                css: 'Напиши современный CSS с Flexbox/Grid, CSS Variables, media queries. Верни ТОЛЬКО код в markdown блоках ```css ... ```',
                bash: 'Напиши robust bash скрипт с proper error handling. Верни ТОЛЬКО код в markdown блоках ```bash ... ```'
            };
            
            // Определяем язык
            var langName = language || 'javascript';
            var langPrompt = languagePrompts[langName] || 'Напиши код. Верни ТОЛЬКО код в markdown блоках';
            
            // Улучшенный prompt для генерации
            var codePrompt = langPrompt + '\n\n' +
                'Задача: ' + prompt + '\n\n' +
                'Требования:\n' +
                '• Код должен быть рабочим и полным\n' +
                '• Добавь комментарии для сложных частей\n' +
                '• Обработай ошибки и edge cases\n' +
                '• Используй best practices для ' + langName + '\n' +
                '• Если нужно несколько файлов - укажи названия\n\n' +
                'Пример использования (если применимо):\n' +
                'Важно: Верни только код, без объяснений перед и после';
            
            var result = await this.generateText(codePrompt, []);
            
            if (result.success) {
                // Извлекаем код из ответа
                var code = result.text;
                
                // Пытаемся найти markdown блок
                var codeMatch = code.match(/```(?:\w+)?\n([\s\S]*?)```/);
                
                if (codeMatch) {
                    code = codeMatch[1].trim();
                } else {
                    // Если нет markdown блока, берём весь текст
                    code = code.trim();
                }
                
                // Убираем лишние слова если они остались
                code = code.replace(/^код[:\s]*\n/i, '')
                          .replace(/^вот код[:\s]*\n/i, '')
                          .replace(/^реализация[:\s]*\n/i, '');
                
                return {
                    success: true,
                    code: code,
                    language: langName,
                    model: 'koda-pro',
                    quality: 'high'
                };
            }
            
            return {
                success: false,
                code: '// Ошибка генерации'
            };
            
        } catch (error) {
            console.error('Koda-Pro code error:', error);
            return {
                success: false,
                code: '// Ошибка: ' + error.message
            };
        }
    },
    
    // Генерация кода с тестами
    async generateCodeWithTests(task, language) {
        try {
            console.log('🔮 Koda-Pro код с тестами:', task, language);
            
            var langPrompt = 'Напиши ' + (language || 'JavaScript') + ' код с юнит-тестами.\n';
            langPrompt += 'Задача: ' + task + '\n\n';
            langPrompt += 'Требования:\n';
            langPrompt += '• Основной код с комментариями\n';
            langPrompt += '• Тесты с использованием Jest/Mocha\n';
            langPrompt += '• Проверка edge cases\n';
            langPrompt += '• Верни в markdown: ```' + (language || 'js') + ' ... ```\n';
            
            var result = await this.generateText(langPrompt, []);
            
            if (result.success) {
                var code = result.text;
                var codeMatch = code.match(/```[\w]*\n([\s\S]*?)```/);
                
                if (codeMatch) {
                    code = codeMatch[1].trim();
                }
                
                return {
                    success: true,
                    code: code,
                    language: language || 'javascript',
                    hasTests: true,
                    model: 'koda-pro'
                };
            }
            
            return {
                success: false,
                code: '// Ошибка'
            };
            
        } catch (error) {
            console.error('Koda-Pro tests error:', error);
            return {
                success: false,
                code: '// Ошибка: ' + error.message
            };
        }
    },
    
    // Исправление ошибок в коде
    async fixCode(code, error) {
        try {
            console.log('🔮 Koda-Pro исправление кода:', error);
            
            var prompt = 'Исправь ошибку в коде:\n\n' +
                'Ошибка: ' + error + '\n\n' +
                'Код:\n```\n' + code + '\n```\n\n' +
                'Верни исправленный код в markdown блоке';
            
            var result = await this.generateText(prompt, []);
            
            if (result.success) {
                var fixedCode = result.text;
                var codeMatch = fixedCode.match(/```[\w]*\n([\s\S]*?)```/);
                
                if (codeMatch) {
                    fixedCode = codeMatch[1].trim();
                }
                
                return {
                    success: true,
                    code: fixedCode,
                    originalError: error,
                    model: 'koda-pro'
                };
            }
            
            return {
                success: false,
                code: code
            };
            
        } catch (error) {
            console.error('Koda-Pro fix error:', error);
            return {
                success: false,
                code: code,
                error: error.message
            };
        }
    },
    
    // Рефакторинг кода
    async refactorCode(code, goal) {
        try {
            console.log('🔮 Koda-Pro рефакторинг:', goal);
            
            var prompt = 'Рефакторинг кода для: ' + (goal || 'улучшения читаемости') + '\n\n' +
                'Текущий код:\n```\n' + code + '\n```\n\n' +
                'Требования:\n' +
                '• Улучши структуру и читаемость\n' +
                '• Сохрани функциональность\n' +
                '• Добавь комментарии\n' +
                '• Оптимизируй производительность если возможно\n\n' +
                'Верни рефакторинговый код в markdown';
            
            var result = await this.generateText(prompt, []);
            
            if (result.success) {
                var refactoredCode = result.text;
                var codeMatch = refactoredCode.match(/```[\w]*\n([\s\S]*?)```/);
                
                if (codeMatch) {
                    refactoredCode = codeMatch[1].trim();
                }
                
                return {
                    success: true,
                    code: refactoredCode,
                    goal: goal,
                    model: 'koda-pro'
                };
            }
            
            return {
                success: false,
                code: code
            };
            
        } catch (error) {
            console.error('Koda-Pro refactor error:', error);
            return {
                success: false,
                code: code,
                error: error.message
            };
        }
    },
    async generateImage(prompt, options = {}) {
        try {
            console.log('🔮 Koda-Pro изображение:', prompt);
            
            var size = options.size || '1024x1024';
            var sizeParts = size.split('x');
            var width = parseInt(sizeParts[0]);
            var height = parseInt(sizeParts[1]);
            
            var response = await fetch(this.ART_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Api-key ' + this.API_KEY
                },
                body: JSON.stringify({
                    modelUri: 'art/latest',
                    completionOptions: {
                        seed: Math.floor(Math.random() * 1000)
                    },
                    prompt: prompt,
                    width: width,
                    height: height
                })
            });
            
            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }
            
            var data = await response.json();
            
            if (data.result && data.result.image) {
                return {
                    success: true,
                    imageUrl: 'data:image/png;base64,' + data.result.image,
                    prompt: prompt,
                    model: 'koda-pro-art'
                };
            }
            
            return {
                success: false,
                imageUrl: ''
            };
            
        } catch (error) {
            console.error('Koda-Pro image error:', error);
            return {
                success: false,
                imageUrl: '',
                error: error.message
            };
        }
    },
    
    // Тест соединения
    async testConnection() {
        try {
            var result = await this.generateText('Привет! Ответь кратко.', []);
            return result.success;
        } catch (error) {
            return false;
        }
    }
};

// Экспортируем глобально
window.KodaPro = KodaPro;

console.log('✅ Koda-Pro API готов');
