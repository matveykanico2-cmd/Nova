// Vision Processor Module — Image understanding, OCR, analysis

const VisionProcessor = {
    async analyze(imageData, prompt = 'Опиши это изображение') {
        const systemPrompt = `Ты эксперт по компьютерному зрению. Проанализируй изображение.

Задача: ${prompt}

Анализируй:
- Объекты и сцены
- Текст (если есть)
- Цвета и композицию
- Контекст и значение
- Детали, которые могут быть важны`;

        return { 
            systemPrompt, 
            userPrompt: prompt,
            image: imageData,
            modalities: ['vision', 'text']
        };
    },
    
    async ocr(imageData, options = {}) {
        const {
            language = 'ru',
            preserveLayout = true,
            detectHandwriting = false
        } = options;
        
        const systemPrompt = `Распознай текст на изображении.

Язык: ${language}
${preserveLayout ? '- Сохрани исходную структуру' : ''}
${detectHandwriting ? '- Включая рукописный текст' : ''}

Требования:
- Максимальная точность
- Отметь неуверенные участки
- Сохрани форматирование`;

        return { 
            systemPrompt, 
            userPrompt: 'Извлеки весь текст из изображения',
            image: imageData,
            modalities: ['vision', 'text']
        };
    },
    
    async describeImage(imageData, options = {}) {
        const {
            detail = 'medium',
            focus = 'general',
            includeColors = true,
            includeEmotions = true
        } = options;
        
        const systemPrompt = `Опиши изображение.

Детализация: ${detail === 'short' ? 'кратко' : detail === 'long' ? 'подробно' : 'средне'}
Фокус: ${focus}
${includeColors ? '- Опиши цвета' : ''}
${includeEmotions ? '- Атмосфера и эмоции' : ''}

Структура:
1. Общее описание
2. Ключевые объекты
3. Детали
4. Контекст/настроение`;

        return { 
            systemPrompt, 
            userPrompt: 'Дай подробное описание изображения',
            image: imageData,
            modalities: ['vision', 'text']
        };
    },
    
    async solveFromImage(imageData, subject = 'math') {
        const systemPrompt = `Реши задачу с изображения.

Предмет: ${subject}

Подход:
1. Распознай условие задачи
2. Определи тип задачи
3. Выбери метод решения
4. Реши пошагово
5. Проверь ответ

Покажи полное решение с объяснениями.`;

        return { 
            systemPrompt, 
            userPrompt: `Реши задачу по ${subject}`,
            image: imageData,
            modalities: ['vision', 'text', 'reasoning']
        };
    },
    
    async extractData(imageData, dataType = 'table') {
        const types = {
            table: 'Табличные данные в CSV/JSON',
            chart: 'Данные графика/диаграммы',
            form: 'Данные из формы',
            receipt: 'Данные из чека',
            card: 'Данные из визитки',
            document: 'Структурированные данные из документа'
        };
        
        const systemPrompt = `Извлеки структурированные данные.

Тип: ${types[dataType] || dataType}

Формат вывода: JSON
Точность: Максимальная
Проверь полноту данных`;

        return { 
            systemPrompt, 
            userPrompt: `Извлеки данные типа "${dataType}"`,
            image: imageData,
            modalities: ['vision', 'text']
        };
    },
    
    async generateCodeFromDesign(imageData, framework = 'react') {
        const systemPrompt = `Сгенерируй код интерфейса по изображению.

Фреймворк: ${framework}

Требования:
- Точное соответствие дизайну
- Адаптивная вёрстка
- Чистый, поддерживаемый код
- Семантическая вёрстка
- Доступность (a11y)

Включи:
- HTML/JSX структуру
- CSS/Styling
- Компонентную структуру`;

        return { 
            systemPrompt, 
            userPrompt: 'Создай код по этому макету',
            image: imageData,
            modalities: ['vision', 'code']
        };
    },
    
    async detectObjects(imageData) {
        const systemPrompt = `Обнаружь и классифицируй объекты на изображении.

Для каждого объекта укажи:
- Класс/категория
- Примерное расположение
- Уверенность детекции
- Атрибуты (цвет, размер, состояние)

Формат: Список объектов с описанием`;

        return { 
            systemPrompt, 
            userPrompt: 'Найди все объекты на изображении',
            image: imageData,
            modalities: ['vision', 'text']
        };
    },
    
    async compareImages(image1Data, image2Data) {
        const systemPrompt = `Сравни два изображения.

Анализируй:
- Общие элементы
- Различия
- Изменения между ними
-Similarity score (0-100%)

Формат:
1. Описание каждого
2. Общие черты
3. Ключевые различия
4. Вывод`;

        return { 
            systemPrompt, 
            userPrompt: 'Сравни эти два изображения',
            images: [image1Data, image2Data],
            modalities: ['vision', 'text']
        };
    },
    
    async readChart(imageData) {
        const systemPrompt = `Проанализируй график/диаграмму.

Извлеки:
- Тип визуализации
- Оси и единицы измерения
- Ключевые точки данных
- Тренды и паттерны
- Выводы и инсайты

Формат:
1. Описание графика
2. Данные (таблица)
3. Анализ трендов
4. Ключевые выводы`;

        return { 
            systemPrompt, 
            userPrompt: 'Проанализируй этот график',
            image: imageData,
            modalities: ['vision', 'text', 'data']
        };
    },
    
    async identifyArtwork(imageData) {
        const systemPrompt = `Идентифицируй произведение искусства.

Определи:
- Название (если известно)
- Автор/художник
- Год создания
- Стиль/направление
- Техника
- Исторический контекст
- Значение и интерпретация

Если не уверен — скажи честно и опиши что видишь.`;

        return { 
            systemPrompt, 
            userPrompt: 'Расскажи об этом произведении',
            image: imageData,
            modalities: ['vision', 'text', 'knowledge']
        };
    }
};
