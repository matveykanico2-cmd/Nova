// Web Search Module - Поиск с полным ответом
/* exported WebSearch */

var WebSearch = (function() {
    'use strict';
    
    var cachedResults = new Map();
    
    console.log('🔍 WebSearch загружен (Full Answer)');
    
    async function search(query, options) {
        options = options || {};
        var numResults = options.numResults || 10;
        
        console.log('🔍 Поиск:', query);
        
        // Кэш
        var cacheKey = query.toLowerCase();
        if (cachedResults.has(cacheKey)) {
            console.log('✅ Из кэша');
            return cachedResults.get(cacheKey).data;
        }
        
        // Источники по приоритету
        var sources = [
            { name: 'RuWiki', fn: searchRuWiki },
            { name: 'Yandex API', fn: searchYandex },
            { name: 'DuckDuckGo', fn: searchDuckDuckGo }
        ];
        
        var lastError = null;
        
        for (var i = 0; i < sources.length; i++) {
            try {
                console.log('Попытка', i + 1, ':', sources[i].name);
                var results = await sources[i].fn(query, numResults);
                
                if (results && results.results && results.results.length > 0) {
                    console.log('✅ Успех:', results.results.length);
                    cachedResults.set(cacheKey, { data: results, timestamp: Date.now() });
                    return results;
                }
            } catch (error) {
                console.error('❌', sources[i].name, ':', error.message);
                lastError = error;
            }
        }
        
        throw new Error('Ничего не найдено. ' + (lastError ? lastError.message : ''));
    }
    
    // RuWiki API
    async function searchRuWiki(query, numResults) {
        var proxies = ['', 'https://corsproxy.io/?', 'https://api.allorigins.win/raw?url='];
        var url = 'https://ru.wikipedia.org/w/api.php?action=query&list=search&srsearch=' + 
            encodeURIComponent(query) + '&format=json&origin=*&srlimit=' + numResults;
        
        for (var i = 0; i < proxies.length; i++) {
            try {
                var fetchUrl = proxies[i] ? proxies[i] + encodeURIComponent(url) : url;
                var response = await fetch(fetchUrl);
                
                if (response.ok) {
                    var data = await response.json();
                    
                    if (data.query && data.query.search && data.query.search.length > 0) {
                        // Получаем полные статьи
                        var fullResults = await getFullArticles(data.query.search.slice(0, 5));
                        
                        return {
                            query: query,
                            results: fullResults,
                            totalResults: data.query.search.length,
                            engine: 'wikipedia-ru',
                            hasFullContent: true
                        };
                    }
                }
            } catch (e) { continue; }
        }
        
        throw new Error('Wikipedia недоступна');
    }
    
    // Получение полных статей
    async function getFullArticles(items) {
        var results = [];
        
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            var fullContent = await getArticleContent(item.title);
            
            results.push({
                title: item.title,
                url: 'https://ru.wikipedia.org/wiki/' + encodeURIComponent(item.title.replace(/ /g, '_')),
                snippet: item.snippet.replace(/<[^>]*>/g, ''),
                content: fullContent, // Полный текст статьи
                source: 'ru.wikipedia.org',
                credibility: 9,
                type: 'encyclopedia'
            });
        }
        
        return results;
    }
    
    // Получение полной статьи
    async function getArticleContent(title) {
        try {
            var url = 'https://ru.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=0' +
                '&explaintext=1&format=json&origin=*&titles=' + encodeURIComponent(title);
            
            var proxies = ['', 'https://corsproxy.io/?'];
            
            for (var i = 0; i < proxies.length; i++) {
                try {
                    var fetchUrl = proxies[i] ? proxies[i] + encodeURIComponent(url) : url;
                    var response = await fetch(fetchUrl);
                    
                    if (response.ok) {
                        var data = await response.json();
                        var pages = data.query.pages;
                        
                        for (var pageId in pages) {
                            if (pages.hasOwnProperty(pageId)) {
                                return pages[pageId].extract || '';
                            }
                        }
                    }
                } catch (e) { continue; }
            }
        } catch (e) { }
        
        return '';
    }
    
    // Yandex через публичный поиск
    async function searchYandex(query, numResults) {
        var proxy = 'https://corsproxy.io/?';
        var url = 'https://yandex.ru/search/text?text=' + encodeURIComponent(query);
        
        var response = await fetch(proxy + encodeURIComponent(url));
        
        if (!response.ok) throw new Error('Yandex error');
        
        var html = await response.text();
        var results = parseSearch(html, 'yandex');
        
        if (results.length === 0) throw new Error('Нет результатов');
        
        return {
            query: query,
            results: results,
            totalResults: results.length,
            engine: 'yandex'
        };
    }
    
    // DuckDuckGo
    async function searchDuckDuckGo(query, numResults) {
        var proxy = 'https://api.allorigins.win/raw?url=';
        var url = 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent(query);
        
        var response = await fetch(proxy + encodeURIComponent(url));
        
        if (!response.ok) throw new Error('DuckDuckGo error');
        
        var html = await response.text();
        var results = parseSearch(html, 'duckduckgo');
        
        if (results.length === 0) throw new Error('Нет результатов');
        
        return {
            query: query,
            results: results,
            totalResults: results.length,
            engine: 'duckduckgo'
        };
    }
    
    // Парсинг результатов
    function parseSearch(html, engine) {
        var results = [];
        var parser = new DOMParser();
        var doc = parser.parseFromString(html, 'text/html');
        
        var items = doc.querySelectorAll('a.result__a, .organic__title, h2 a');
        
        for (var i = 0; i < Math.min(items.length, 10); i++) {
            var item = items[i];
            var title = item.textContent || '';
            var href = item.getAttribute('href') || '';
            
            if (title && href) {
                results.push({
                    title: title.trim(),
                    url: href.startsWith('http') ? href : 'https://' + engine + '.ru' + href,
                    snippet: '',
                    source: engine + '.ru',
                    credibility: 7,
                    type: 'search'
                });
            }
        }
        
        return results;
    }
    
    // Генерация полного ответа
    function generateFullAnswer(searchResults) {
        if (!searchResults.results || searchResults.results.length === 0) {
            return 'К сожалению, информация не найдена.';
        }
        
        var answer = '';
        var firstResult = searchResults.results[0];
        
        // Если есть полный контент (статья Wikipedia)
        if (firstResult.content && firstResult.content.length > 200) {
            var paragraphs = firstResult.content.split('\n\n');
            
            answer = '📚 **Подробный ответ:**\n\n';
            
            // Первые 3-4 абзаца для ответа
            for (var i = 0; i < Math.min(4, paragraphs.length); i++) {
                if (paragraphs[i].trim().length > 50) {
                    answer += paragraphs[i].trim() + '\n\n';
                }
            }
            
            answer += '\n---\n\n**Источники:**\n\n';
        } else {
            answer = '📚 **Ответ из интернета:**\n\n';
            
            if (firstResult.snippet) {
                answer += firstResult.snippet + '\n\n';
            }
            
            answer += '**Источники:**\n\n';
        }
        
        // Список источников
        searchResults.results.slice(0, 5).forEach(function(source, i) {
            answer += (i + 1) + '. **' + source.title + '**\n';
            
            if (source.snippet && source.snippet.length > 0) {
                answer += '   _' + source.snippet + '_\n';
            }
            
            answer += '   🔗 ' + source.url + '\n';
            answer += '   ⭐ Достоверность: ' + (source.credibility || 7) + '/10\n\n';
        });
        
        // Статистика
        if (searchResults.summary) {
            answer += '\n📊 **Анализ:**\n';
            answer += '• Найдено источников: ' + searchResults.summary.totalSources + '\n';
            answer += '• Высокая достоверность: ' + searchResults.summary.highCredibility + '\n';
        }
        
        return answer.trim();
    }
    
    // Тест
    async function testConnection() {
        try {
            await search('тест', 1);
            return { success: true, message: 'Поиск работает!' };
        } catch (e) {
            return { success: false, message: e.message };
        }
    }
    
    return {
        search: search,
        generateFullAnswer: generateFullAnswer,
        testConnection: testConnection,
        clearCache: function() { cachedResults.clear(); }
    };
})();

console.log('✅ WebSearch готов (Full Answer)');
