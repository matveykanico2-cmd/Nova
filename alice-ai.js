// Alice Yandex AI - Short Version
/* exported AliceAI */

var AliceAI = (function() {
    'use strict';
    
    var API_KEY = 'AQVN2PIqJMJL2IAd2nXFjmoYaRK0WXHnJ_P_SgOH';
    var API_URL = 'https://llm.api.cloud.yandex.net/foundationModels/v1/completion';
    
    console.log('🔮 Alice AI (API)');
    
    async function generateText(prompt, context) {
        try {
            var response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Api-Key ' + API_KEY
                },
                body: JSON.stringify({
                    modelUri: 'gpt://b1gq8gqc0kqjqv8d5vqo/yandexgpt/latest',
                    completionOptions: { temperature: 0.7, maxTokens: 2000 },
                    prompt: { parts: [{ text: prompt }] }
                })
            });
            
            if (!response.ok) throw new Error(response.statusText);
            
            var data = await response.json();
            var text = data.result?.alternatives?.[0]?.message?.text || '';
            
            return { success: true, text: text, source: 'alice-api' };
        } catch (error) {
            console.error('Alice API error:', error);
            return { success: false, text: 'Ошибка: ' + error.message, source: 'error' };
        }
    }
    
    async function generateCode(prompt, language) {
        var fullPrompt = 'Напиши код на ' + (language || 'JavaScript') + ': ' + prompt;
        var result = await generateText(fullPrompt);
        
        if (result.success) {
            var code = result.text.match(/```[\s\S]*?```/) 
                ? result.text.match(/```[\s\S]*?```/)[0].replace(/```\w*\n?/g, '').replace(/```/g, '')
                : result.text;
            
            return { success: true, code: code, language: language || 'javascript', source: 'alice-api' };
        }
        
        return result;
    }
    
    async function generateImage(prompt, options) {
        try {
            // Используем Kandinsky через Yandex API
            var response = await fetch('https://llm.api.cloud.yandex.net/foundationModels/v1/completion', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Api-Key ' + API_KEY
                },
                body: JSON.stringify({
                    modelUri: 'gpt://b1gq8gqc0kqjqv8d5vqo/yandexgpt-art/latest',
                    completionOptions: { temperature: 0.7, maxTokens: 2000 },
                    prompt: { parts: [{ text: 'Нарисуй: ' + prompt }] }
                })
            });
            
            if (!response.ok) throw new Error(response.statusText);
            
            var data = await response.json();
            var imageUrl = data.result?.alternatives?.[0]?.message?.text || '';
            
            return { success: true, imageUrl: imageUrl, source: 'alice-art' };
        } catch (error) {
            // Запасной вариант - placeholder
            return {
                success: false,
                imageUrl: 'https://via.placeholder.com/1024x1024/6366f1/ffffff?text=' + encodeURIComponent(prompt.slice(0, 20)),
                source: 'placeholder'
            };
        }
    }
    
    async function testConnection() {
        try {
            var test = await generateText('Привет', []);
            return {
                success: test.success,
                message: test.success ? 'Алиса работает!' : 'Алиса недоступна',
                source: test.source
            };
        } catch (e) {
            return { success: false, message: 'Ошибка: ' + e.message };
        }
    }
    
    return {
        generateText: generateText,
        generateCode: generateCode,
        generateImage: generateImage,
        testConnection: testConnection
    };
})();

console.log('✅ Alice AI готова (API)');

