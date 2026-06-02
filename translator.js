// Translator Module — 50+ languages with context awareness

const Translator = {
    languages: {
        ru: 'Русский',
        en: 'English',
        es: 'Español',
        fr: 'Français',
        de: 'Deutsch',
        it: 'Italiano',
        pt: 'Português',
        zh: '中文',
        ja: '日本語',
        ko: '한국어',
        ar: 'العربية',
        hi: 'हिन्दी',
        tr: 'Türkçe',
        pl: 'Polski',
        nl: 'Nederlands',
        sv: 'Svenska',
        da: 'Dansk',
        fi: 'Suomi',
        no: 'Norsk',
        cs: 'Čeština',
        el: 'Ελληνικά',
        he: 'עברית',
        th: 'ไทย',
        vi: 'Tiếng Việt',
        id: 'Bahasa Indonesia',
        ms: 'Bahasa Melayu',
        tl: 'Filipino',
        uk: 'Українська',
        bg: 'Български',
        ro: 'Română',
        hu: 'Magyar',
        sk: 'Slovenčina',
        hr: 'Hrvatski',
        sr: 'Српски',
        sl: 'Slovenščina',
        et: 'Eesti',
        lv: 'Latviešu',
        lt: 'Lietuvių',
        fa: 'فارسی',
        ur: 'اردو',
        bn: 'বাংলা',
        ta: 'தமிழ்',
        te: 'తెలుగు',
        mr: 'मराठी',
        gu: 'ગુજરાતી',
        kn: 'ಕನ್ನಡ',
        ml: 'മലയാളം',
        pa: 'ਪੰਜਾਬੀ',
        sw: 'Kiswahili',
        zu: 'isiZulu',
        af: 'Afrikaans'
    },
    
    async translate(text, from = 'auto', to = 'ru', options = {}) {
        const {
            formality = 'neutral',
            context = '',
            preserveFormatting = true,
            glossary = {}
        } = options;
        
        const systemPrompt = `Ты профессиональный переводчик. Переведи текст.

С: ${from === 'auto' ? 'автоопределение' : this.languages[from] || from}
На: ${this.languages[to] || to}

Требования:
- Точная передача смысла
- Естественное звучание
- Учёт контекста: ${context || 'общий'}
- Формальность: ${formality === 'formal' ? 'официально' : formality === 'informal' ? 'неформально' : 'нейтрально'}
${preserveFormatting ? '- Сохранить форматирование' : ''}
${Object.keys(glossary).length ? `- Термины: ${JSON.stringify(glossary)}` : ''}`;

        return { 
            systemPrompt, 
            userPrompt: text,
            metadata: { from, to, options }
        };
    },
    
    async localize(content, targetLang, options = {}) {
        const {
            region = '',
            culturalAdaptation = true,
            localExamples = true,
            currencyFormat = true
        } = options;
        
        const systemPrompt = `Ты эксперт по локализации. Адаптируй контент для региона.

Целевой язык: ${this.languages[targetLang] || targetLang}
Регион: ${region || 'общий'}

Адаптации:
${culturalAdaptation ? '- Культурные особенности' : ''}
${localExamples ? '- Локальные примеры и реалии' : ''}
${currencyFormat ? '- Формат валют, дат, единиц измерения' : ''}
- Идиомы и выражения
- Цветовые ассоциации
- Социальные нормы`;

        return { systemPrompt, userPrompt: content };
    },
    
    async detectLanguage(text) {
        const systemPrompt = `Определи язык текста. Верни только код языка (ru, en, es, etc.).`;
        return { systemPrompt, userPrompt: text };
    },
    
    async transliterate(text, fromScript, toScript) {
        const systemPrompt = `Транслитерируй текст.

С: ${fromScript}
На: ${toScript}

Правила:
- Фонетическая точность
- Стандартные правила транслитерации
- Сохранение произношения`;

        return { systemPrompt, userPrompt: text };
    },
    
    async explainDifference(text1, text2, lang1, lang2) {
        const systemPrompt = `Объясни различия в переводе.

Язык 1: ${this.languages[lang1] || lang1}
Язык 2: ${this.languages[lang2] || lang2}

Проанализируй:
- Грамматические различия
- Лексические нюансы
- Культурный контекст
- Почему выбраны такие формулировки`;

        return { systemPrompt, userPrompt: `Текст 1 (${lang1}): ${text1}\n\nТекст 2 (${lang2}): ${text2}` };
    },
    
    async getPhrasebook(category, language) {
        const categories = {
            greetings: 'Приветствия',
            travel: 'Путешествия',
            business: 'Бизнес',
            emergency: 'Чрезвычайные ситуации',
            restaurant: 'Ресторан',
            shopping: 'Покупки',
            directions: 'Направления',
            smalltalk: 'Small talk'
        };
        
        const systemPrompt = `Создай разговорник.

Язык: ${this.languages[language] || language}
Категория: ${categories[category] || category}

Формат:
- Фраза на целевом языке
- Транскрипция (латиницей)
- Перевод на русский
- Контекст использования`;

        return { systemPrompt, userPrompt: `Категория: ${category}` };
    },
    
    async checkGrammar(text, language) {
        const systemPrompt = `Проверь грамматику и стиль.

Язык: ${this.languages[language] || language}

Проверь:
✓ Грамматические ошибки
✓ Пунктуация
✓ Стиль
✓ Согласование
✓ Типичные ошибки носителей других языков

Формат ответа:
1. Исправленный текст
2. Список ошибок с объяснениями
3. Рекомендации`;

        return { systemPrompt, userPrompt: text };
    }
};
