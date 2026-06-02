// Audio Processor Module — Transcription, analysis, generation

const AudioProcessor = {
    async transcribe(audioData, options = {}) {
        const {
            language = 'ru',
            speakerDiarization = false,
            timestamps = true,
            filterFillerWords = false
        } = options;
        
        const systemPrompt = `Транскрибируй аудио.

Язык: ${language}
${speakerDiarization ? '- Разделяй спикеров' : ''}
${timestamps ? '- Добавляй таймкоды' : ''}
${filterFillerWords ? '- Убери слова-паразиты' : 'Сохрани полную речь'}

Требования:
- Максимальная точность
- Пунктуация
- Отметь неразборчивые участки [неразборчиво]
- Сохрани термины и имена`;

        return { 
            systemPrompt, 
            userPrompt: 'Транскрибируй это аудио',
            audio: audioData,
            modalities: ['audio', 'text']
        };
    },
    
    async detectEmotions(audioData) {
        const systemPrompt = `Проанализируй эмоции в голосе.

Определи:
- Основную эмоцию
- Интенсивность (1-10)
- Изменения эмоций во времени
- Тон (высокий/низкий)
- Темп речи
- Уверенность/нервозность

Эмоции: радость, грусть, гнев, страх, удивление, отвращение, нейтрально`;

        return { 
            systemPrompt, 
            userPrompt: 'Проанализируй эмоции в голосе',
            audio: audioData,
            modalities: ['audio', 'text']
        };
    },
    
    async summarizeAudio(audioData, length = 'medium') {
        const systemPrompt = `Саммари аудио-контента.

Длина: ${length === 'short' ? '1-2 предложения' : length === 'long' ? 'развёрнуто' : '5-7 пунктов'}

Извлеки:
- Основную тему
- Ключевые пункты
- Важные цитаты
- Выводы`;

        return { 
            systemPrompt, 
            userPrompt: 'Сделай саммари аудио',
            audio: audioData,
            modalities: ['audio', 'text']
        };
    },
    
    async extractActionItemsFromAudio(audioData) {
        const systemPrompt = `Извлеки задачи и договорённости из аудио.

Для каждой задачи:
- Что сделать
- Кто отвечает
- Срок
- Приоритет

Формат: Чек-лист`;

        return { 
            systemPrompt, 
            userPrompt: 'Извлеки все задачи и договорённости',
            audio: audioData,
            modalities: ['audio', 'text']
        };
    },
    
    async identifySpeaker(audioData) {
        const systemPrompt = `Идентифицируй характеристики спикера.

Определи:
- Пол (муж/жен)
- Примерный возраст
- Акцент/диалект
- Особенности речи
- Эмоциональное состояние
- Уверенность в голосе`;

        return { 
            systemPrompt, 
            userPrompt: 'Опиши характеристики спикера',
            audio: audioData,
            modalities: ['audio', 'text']
        };
    },
    
    async detectLanguage(audioData) {
        const systemPrompt = `Определи язык речи в аудио.

Верни:
- Код языка (ru, en, es, etc.)
- Уверенность (0-100%)
- Возможные диалекты
- Наличие акцента`;

        return { 
            systemPrompt, 
            userPrompt: 'Определи язык',
            audio: audioData,
            modalities: ['audio', 'text']
        };
    },
    
    async generateSpeech(text, options = {}) {
        const {
            voice = 'default',
            speed = 1.0,
            pitch = 1.0,
            emotion = 'neutral',
            language = 'ru'
        } = options;
        
        const systemPrompt = `Сгенерируй речь из текста.

Параметры:
- Голос: ${voice}
- Скорость: ${speed}x
- Тон: ${pitch}
- Эмоция: ${emotion}
- Язык: ${language}

Требования:
- Естественное звучание
- Правильная интонация
- Паузы в нужных местах
- Чёткое произношение`;

        return { 
            systemPrompt, 
            userPrompt: text,
            modalities: ['text', 'audio'],
            ttsOptions: options
        };
    },
    
    async translateAudio(audioData, fromLang, toLang) {
        const systemPrompt = `Переведи аудио с одного языка на другой.

С: ${fromLang}
На: ${toLang}

Подход:
1. Транскрибация
2. Перевод
3. Синтез речи на целевом языке

Сохраняй:
- Смысл
- Эмоциональную окраску
- Имена собственные`;

        return { 
            systemPrompt, 
            userPrompt: `Переведи с ${fromLang} на ${toLang}`,
            audio: audioData,
            modalities: ['audio', 'text', 'audio'],
            translationOptions: { from: fromLang, to: toLang }
        };
    },
    
    async cleanAudio(audioData, options = {}) {
        const {
            removeNoise = true,
            normalizeVolume = true,
            removeSilence = false,
            enhanceVoice = true
        } = options;
        
        const systemPrompt = `Обработай аудио.

Обработки:
${removeNoise ? '- Удаление шума' : ''}
${normalizeVolume ? '- Нормализация громкости' : ''}
${removeSilence ? '- Удаление тишины' : ''}
${enhanceVoice ? '- Улучшение голоса' : ''}

Цель: Чистое, разборчивое аудио`;

        return { 
            systemPrompt, 
            userPrompt: 'Обработай аудио',
            audio: audioData,
            modalities: ['audio'],
            processingOptions: options
        };
    },
    
    async detectMusic(audioData) {
        const systemPrompt = `Проанализируй музыку в аудио.

Определи:
- Жанр
- Темп (BPM)
- Тональность
- Инструменты
- Настроение
- Структура (куплет, припев, etc.)
- Похожие исполнители`;

        return { 
            systemPrompt, 
            userPrompt: 'Проанализируй музыку',
            audio: audioData,
            modalities: ['audio', 'text']
        };
    }
};
