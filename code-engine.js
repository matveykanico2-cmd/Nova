// Code Engine Module — Programming, debugging, refactoring

const CodeEngine = {
    languages: {
        python: { ext: '.py', name: 'Python' },
        javascript: { ext: '.js', name: 'JavaScript' },
        typescript: { ext: '.ts', name: 'TypeScript' },
        rust: { ext: '.rs', name: 'Rust' },
        cpp: { ext: '.cpp', name: 'C++' },
        java: { ext: '.java', name: 'Java' },
        go: { ext: '.go', name: 'Go' },
        sql: { ext: '.sql', name: 'SQL' },
        html: { ext: '.html', name: 'HTML' },
        css: { ext: '.css', name: 'CSS' },
        react: { ext: '.jsx', name: 'React' },
        vue: { ext: '.vue', name: 'Vue' },
        swift: { ext: '.swift', name: 'Swift' },
        kotlin: { ext: '.kt', name: 'Kotlin' },
        php: { ext: '.php', name: 'PHP' },
        ruby: { ext: '.rb', name: 'Ruby' },
        bash: { ext: '.sh', name: 'Bash' }
    },
    
    async generate(prompt, language = 'python', options = {}) {
        const {
            includeTests = true,
            includeDocs = true,
            complexity = 'medium',
            framework = null
        } = options;
        
        let requirements = [
            'Чистый, читаемый код',
            'Следование best practices',
            'Обработка ошибок',
            'Оптимальная производительность'
        ];
        
        if (includeTests) requirements.push('Юнит-тесты');
        if (includeDocs) requirements.push('Документация и комментарии');
        
        let frameworkNote = framework ? `\nФреймворк: ${framework}` : '';
        
        const systemPrompt = `Ты senior разработчик на ${this.languages[language]?.name || language}.
Создай код по заданию.

Требования:
${requirements.map(r => `- ${r}`).join('\n')}
${frameworkNote}

Сложность: ${complexity}`;

        return { systemPrompt, userPrompt: `Задача: ${prompt}\nЯзык: ${language}` };
    },
    
    async debug(code, language, error) {
        const systemPrompt = `Ты эксперт по отладке. Найди и исправь ошибку в коде.

Язык: ${this.languages[language]?.name || language}
Ошибка: ${error}

Требования:
1. Найди причину ошибки
2. Объясни проблему
3. Предложи исправление
4. Покажи исправленный код
5. Дай рекомендации по предотвращению`;

        return { systemPrompt, userPrompt: `Код:\n${code}` };
    },
    
    async refactor(code, language, goals = []) {
        const systemPrompt = `Ты эксперт по рефакторингу. Улучши код.

Язык: ${this.languages[language]?.name || language}
Цели: ${goals.length ? goals.join(', ') : 'Улучши читаемость и поддерживаемость'}

Принципы рефакторинга:
- DRY (Don't Repeat Yourself)
- SOLID
- KISS (Keep It Simple, Stupid)
- Чистые функции
- Правильные имена`;

        return { systemPrompt, userPrompt: `Код для рефакторинга:\n${code}` };
    },
    
    async explain(code, language, level = 'intermediate') {
        const systemPrompt = `Ты преподаватель программирования. Объясни код.

Язык: ${this.languages[language]?.name || language}
Уровень: ${level === 'beginner' ? 'начинающий' : level === 'advanced' ? 'продвинутый' : 'средний'}

Структура объяснения:
1. Общее назначение кода
2. Разбор по частям
3. Ключевые концепции
4. Примеры использования
5. Возможные улучшения`;

        return { systemPrompt, userPrompt: `Код:\n${code}` };
    },
    
    async convert(code, fromLang, toLang) {
        const systemPrompt = `Ты эксперт по конвертации кода между языками.

С: ${this.languages[fromLang]?.name || fromLang}
На: ${this.languages[toLang]?.name || toLang}

Требования:
- Сохрани функциональность
- Используй идиомы целевого языка
- Адаптируй структуру
- Добавь необходимые импорты`;

        return { systemPrompt, userPrompt: `Исходный код:\n${code}` };
    },
    
    async review(code, language) {
        const systemPrompt = `Ты senior разработчик conducting code review.

Язык: ${this.languages[language]?.name || language}

Проверь:
✓ Стиль кода и форматирование
✓ Потенциальные баги
✓ Производительность
✓ Безопасность
✓ Читаемость
✓ Тестируемость
✓ Соответствие best practices

Формат ответа:
1. Общее впечатление
2. Критические замечания
3. Рекомендации по улучшению
4. Примеры исправлений`;

        return { systemPrompt, userPrompt: `Код на review:\n${code}` };
    },
    
    async generateTests(code, language, framework = 'jest') {
        const systemPrompt = `Ты эксперт по тестированию. Напиши тесты.

Язык: ${this.languages[language]?.name || language}
Фреймворк: ${framework}

Требования:
- Покрытие основных сценариев
- Edge cases
- Mock внешних зависимостей
- Assert ожидаемых результатов
- Чистые, понятные тесты`;

        return { systemPrompt, userPrompt: `Код для тестирования:\n${code}` };
    },
    
    async generateDoc(code, language, format = 'jsdoc') {
        const systemPrompt = `Ты технический писатель. Создай документацию.

Язык: ${this.languages[language]?.name || language}
Формат: ${format}

Включи:
- Описание модуля/класса
- Параметры функций
- Возвращаемые значения
- Примеры использования
- Исключения/ошибки`;

        return { systemPrompt, userPrompt: `Код:\n${code}` };
    },
    
    async createProject(structure, language) {
        const systemPrompt = `Ты architect. Создай структуру проекта.

Язык: ${this.languages[language]?.name || language}
Структура: ${structure}

Включи:
- Файловую структуру
- Конфигурационные файлы
- Зависимости
- Scripts для запуска
- README с инструкциями`;

        return { systemPrompt, userPrompt: `Описание проекта: ${structure}` };
    }
};
