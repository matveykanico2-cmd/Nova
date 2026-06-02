// Summarizer Module — Text analysis, extraction, insights

const Summarizer = {
    async summarize(text, options = {}) {
        const {
            length = 'medium',
            format = 'paragraph',
            focus = 'main_points',
            language = 'ru'
        } = options;
        
        const targetLength = length === 'short' ? '1-2 предложения' : length === 'long' ? 'развёрнутый конспект' : '5-7 предложений';
        
        const systemPrompt = `Ты эксперт по анализу текстов. Создай саммари.

Длина: ${targetLength}
Формат: ${format}
Фокус: ${focus}
Язык вывода: ${language}

Требования:
- Выдели ключевые идеи
- Сохрани основной смысл
- Убери второстепенное
- Чёткая структура`;

        return { systemPrompt, userPrompt: `Текст для анализа:\n${text}` };
    },
    
    async extractKeyPoints(text, count = 5) {
        const systemPrompt = `Извлеки ключевые пункты из текста.

Требования:
- Ровно ${count} пунктов
- Только важное
- Кратко, по делу
- Каждый пункт — законченная мысль
- Нумерованный список`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async extractEntities(text, types = ['persons', 'organizations', 'dates', 'locations', 'numbers']) {
        const systemPrompt = `Извлеки именованные сущности.

Типы сущностей: ${types.join(', ')}

Формат вывода: JSON с категориями:
{
    "persons": [],
    "organizations": [],
    "dates": [],
    "locations": [],
    "numbers": [],
    "other": []
}`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async createTLDR(text) {
        const systemPrompt = `Создай TL;DR (Too Long; Didn't Read).

Требования:
- 1-3 предложения
- Самая суть
- Понятно без чтения оригинала
- Ключевой вывод`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async createAbstract(text, type = 'academic') {
        const types = {
            academic: 'Научная статья: цель, методы, результаты, выводы',
            business: 'Бизнес-документ: проблема, решение, выгоды',
            technical: 'Техническая документация: что, как, зачем',
            news: 'Новость: кто, что, где, когда, почему'
        };
        
        const systemPrompt = `Создай аннотацию.

Тип: ${type}
Структура: ${types[type] || types.academic}

Требования:
- 150-250 слов
- Профессиональный стиль
- Ключевые термины`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async findContradictions(text) {
        const systemPrompt = `Найди противоречия и несоответствия в тексте.

Проанализируй:
- Логические противоречия
- Фактические несоответствия
- Изменения в позиции автора
- Нестыковки в данных

Формат ответа:
1. Найденные противоречия
2. Цитаты из текста
3. Объяснение проблемы`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async sentimentAnalysis(text) {
        const systemPrompt = `Проведи анализ тональности текста.

Оцени:
- Общую тональность (positive/negative/neutral)
- Эмоции (радость, гнев, страх, удивление и т.д.)
- Интенсивность (1-10)
- Ключевые фразы, влияющие на тональность

Формат:
{
    "overall": "positive/negative/neutral",
    "score": 0-10,
    "emotions": {...},
    "keyPhrases": [...]
}`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async createMindMap(text) {
        const systemPrompt = `Создай структуру ментальной карты.

Требования:
- Центральная тема
- Основные ветви (5-7)
- Подветви для деталей
- Иерархическая структура

Формат: Markdown список с отступами или Mermaid диаграмма`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async generateQuestions(text, count = 5, type = 'comprehension') {
        const types = {
            comprehension: 'Проверка понимания',
            critical: 'Критическое мышление',
            discussion: 'Для дискуссии',
            quiz: 'Тест с вариантами'
        };
        
        const systemPrompt = `Создай вопросы по тексту.

Тип: ${types[type] || type}
Количество: ${count}

Требования:
- Разные уровни сложности
- Покрывают основные темы
- ${type === 'quiz' ? '4 варианта ответа, указать правильный' : 'Открытые вопросы'}`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async compareTexts(text1, text2) {
        const systemPrompt = `Сравни два текста.

Анализируй:
- Общие темы
- Различия в позициях
- Стилистические различия
- Дополняют ли друг друга
- Какой более полный/точный

Формат:
1. Краткое описание каждого
2. Общие черты
3. Ключевые различия
4. Вывод`;

        return { systemPrompt, userPrompt: `Текст 1:\n${text1}\n\nТекст 2:\n${text2}` };
    },
    
    async extractActionItems(text) {
        const systemPrompt = `Извлеки задачи и action items из текста.

Для каждой задачи укажи:
- Что сделать
- Кто отвечает (если указано)
- Срок (если указан)
- Приоритет

Формат: Чек-лист с чёткими формулировками`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    },
    
    async createFlashcards(text, count = 10) {
        const systemPrompt = `Создай карточки для запоминания.

Количество: ${count} пар вопрос-ответ

Формат JSON:
[
    {"question": "...", "answer": "..."},
    ...
]

Требования:
- Краткие вопросы
- Точные ответы
- Покрывают ключевые концепции`;

        return { systemPrompt, userPrompt: `Текст:\n${text}` };
    }
};
