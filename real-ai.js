// Nova AI - Поиск в интернете
/* exported RealAI */

var RealAI = (function() {
    'use strict';
    
    // ТОЛЬКО ПОИСК В ИНТЕРНЕТЕ - никаких сторонних ИИ
    var providers = {
        websearch: {
            name: '🔍 Поиск в интернете',
            models: {
                chat: 'internet-search'
            }
        }
    };
    
    var currentProvider = 'websearch';
    
    function init() {
        console.log('Nova AI инициализирован - только поиск в интернете');
    }
    
    function setProvider(provider, key) {
        currentProvider = 'websearch';
        console.log('Используется поиск в интернете');
    }
    
    function getProvider() {
        return 'websearch';
    }
    
    // Основная функция - ТОЛЬКО ПОИСК В ИНТЕРНЕТЕ
    async function chat(message, history, options) {
        console.log('🔍 Поиск в интернете:', message);
        
        // Используем WebSearch
        if (window.WebSearch) {
            try {
                var searchResults = await WebSearch.search(message, {
                    numResults: 10,
                    analyzeSources: true
                });
                
                if (searchResults.results && searchResults.results.length > 0) {
                    // Сохраняем в память
                    if (window.novaBrain && window.novaBrain.learnFromSearch) {
                        window.novaBrain.learnFromSearch(message, searchResults);
                    }
                    
                    // Формируем ответ из найденного
                    var topSources = searchResults.results.slice(0, 5);
                    var answer = '📚 **Ответ из интернета:**\n\n';
                    
                    // Основная информация
                    if (topSources[0].snippet) {
                        answer += topSources[0].snippet + '\n\n';
                    }
                    
                    // Источники
                    answer += '**Источники:**\n\n';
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
                    
                    // Анализ
                    if (searchResults.summary) {
                        answer += '\n📊 **Анализ**:\n';
                        answer += '• Найдено: ' + searchResults.summary.totalSources + '\n';
                        answer += '• Высокая достоверность: ' + searchResults.summary.highCredibility + '\n';
                        answer += '• Средняя: ' + searchResults.summary.mediumCredibility + '\n';
                    }
                    
                    return {
                        text: answer.trim(),
                        provider: 'websearch',
                        model: 'internet',
                        searchResults: searchResults,
                        fromInternet: true
                    };
                }
            } catch (error) {
                console.error('Search error:', error);
            }
        }
        
        // Если поиск не удался
        return {
            text: '❌ Не удалось найти информацию в интернете.\n\nПроверьте:\n1. Подключение к интернету\n2. Работаемость поискового движка\n3. Корректность запроса',
            provider: 'websearch',
            model: 'internet',
            error: true
        };
    }
    
    // Генерация кода - через поиск
    async function generateCode(prompt, language) {
        return chat('Напиши код на ' + language + ': ' + prompt, [], {});
    }
    
    // Анализ изображения - заглушка
    async function analyzeImage(imageData, prompt) {
        return {
            text: 'Анализ изображений требует дополнительной настройки',
            provider: 'websearch'
        };
    }
    
    // Список провайдеров
    function getProviders() {
        return [{
            id: 'websearch',
            name: '🔍 Поиск в интернете',
            configured: true
        }];
    }
    
    // Тест подключения
    async function testConnection(provider) {
        try {
            var result = await chat('тест', [], {});
            return {
                success: !result.error,
                message: result.error ? 'Ошибка поиска' : 'Поиск работает!',
                model: 'internet'
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }
    
    // Инициализация
    init();
    
    // Публичный API
    return {
        chat: chat,
        setProvider: setProvider,
        getProvider: getProvider,
        generateCode: generateCode,
        analyzeImage: analyzeImage,
        getProviders: getProviders,
        testConnection: testConnection
    };
})();
