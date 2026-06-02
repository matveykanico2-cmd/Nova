// Text Processor Module — Generation, editing, writing

const TextProcessor = {
    styles: {
        formal: 'Официальный, профессиональный тон',
        casual: 'Дружеский, неформальный стиль',
        academic: 'Научный, академический стиль',
        creative: 'Творческий, художественный стиль',
        technical: 'Технический, точный язык',
        marketing: 'Продающий, убедительный текст'
    },
    
    formats: {
        article: 'Статья с заголовком, введением, основными разделами',
        essay: 'Эссе с тезисом, аргументами, заключением',
        post: 'Пост для соцсетей с эмодзи и хештегами',
        email: 'Письмо с приветствием, телом, подписью',
        poem: 'Стихотворение с рифмой и ритмом',
        script: 'Сценарий с диалогами и ремарками',
        story: 'Рассказ с сюжетом и персонажами'
    },
    
    async generate(prompt, options = {}) {
        const {
            style = 'casual',
            format = 'article',
            length = 'medium',
            tone = 'positive'
        } = options;
        
        const systemPrompt = `Ты профессиональный писатель. Создай ${this.formats[format]} в стиле "${this.styles[style]}".
Тон: ${tone}. Длина: ${length === 'short' ? '100-300 слов' : length === 'long' ? '1000+ слов' : '400-800 слов'}.

Тема: ${prompt}

Требования:
- Уникальный, engaging контент
- Правильная структура
- Грамотный язык
- Естественное течение мысли`;

        return { systemPrompt, userPrompt: prompt };
    },
    
    async edit(text, instructions) {
        const systemPrompt = `Ты профессиональный редактор. Отредактируй текст по инструкциям.

Инструкции: ${instructions}

Требования:
- Сохрани основной смысл
- Улучши читаемость
- Исправь ошибки
- Оптимизируй структуру`;

        return { systemPrompt, userPrompt: `Текст для редактирования:\n\n${text}` };
    },
    
    async rewrite(text, options = {}) {
        const { style = 'same', simplify = false, expand = false } = options;
        
        let instructions = [];
        if (simplify) instructions.push('Упрости язык для широкой аудитории');
        if (expand) instructions.push('Расширь, добавь деталей и примеров');
        if (style !== 'same') instructions.push(`Измени стиль на: ${this.styles[style]}`);
        
        return this.edit(text, instructions.join('. ') || 'Улучши текст');
    },
    
    async generateIdeas(topic, count = 10) {
        const systemPrompt = `Генератор идей. Создай ${count} уникальных идей по теме.

Требования:
- Разнообразные подходы
- Практическая применимость
- Креативность
- Конкретика`;

        return { systemPrompt, userPrompt: `Тема: ${topic}` };
    },
    
    async createOutline(topic, sections = 5) {
        const systemPrompt = `Создай детальную структуру для материала.

Требования:
- Логичная последовательность
- ${sections} основных разделов
- Подпункты для каждого раздела
- Введение и заключение`;

        return { systemPrompt, userPrompt: `Тема: ${topic}` };
    },
    
    async writeCodeComment(code, language) {
        const systemPrompt = `Напиши подробные комментарии для кода на ${language}.

Требования:
- Объясни сложные участки
- Документируй функции
- Укажи входные/выходные данные
- Добавь примеры использования`;

        return { systemPrompt, userPrompt: `Код:\n${code}` };
    },
    
    async generateTitles(topic, count = 5, style = 'catchy') {
        const systemPrompt = `Придумай ${count} заголовков в стиле "${style}".

Стили:
- catchy: цепляющие, кликабельные
- descriptive: описательные, информативные
- question: в форме вопроса
- howto: "Как..."
- list: списки ("5 способов...")`;

        return { systemPrompt, userPrompt: `Тема: ${topic}` };
    }
};
