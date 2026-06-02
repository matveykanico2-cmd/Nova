// Brainstorm Module — Idea generation, creativity, innovation

const Brainstorm = {
    techniques: {
        freewriting: 'Свободное письмо без ограничений',
        mindmapping: 'Визуальная карта идей',
        scamper: 'Substitute, Combine, Adapt, Modify, Put, Eliminate, Reverse',
        sixThinkingHats: '6 шляп мышления де Боно',
        reverseThinking: 'Обратное мышление (как сделать хуже)',
        analogies: 'Поиск аналогий в других сферах',
        constraints: 'Креативность через ограничения',
        randomWord: 'Случайное слово для ассоциаций',
        worstIdea: 'Придумать худшую идею, затем улучшить',
        combination: 'Комбинирование несочетаемого'
    },
    
    async generateIdeas(topic, options = {}) {
        const {
            count = 20,
            technique = 'freewriting',
            constraints = [],
            domains = []
        } = options;
        
        const systemPrompt = `ГЕНЕРАЦИЯ ИДЕЙ

ТЕМА: ${topic}
ТЕХНИКА: ${this.techniques[technique] || technique}
КОЛИЧЕСТВО: ${count} идей
${constraints.length ? `ОГРАНИЧЕНИЯ: ${constraints.join(', ')}` : ''}
${domains.length ? `СФЕРЫ: ${domains.join(', ')}` : ''}

ПРАВИЛА БРЕЙНСТОРМА:
1. Количество важнее качества (на первом этапе)
2. Никакой критики
3. Дикие идеи приветствуются
4. Комбинируй и улучшай
5. Записывай всё

ФОРМАТ:
- Нумерованный список
- Краткое название
- 1-2 предложения описания
- Потенциал (1-5 звёзд)`;

        return { systemPrompt, userPrompt: `Генерируй идеи для: ${topic}`, mode: 'brainstorm' };
    },
    
    async businessIdeas(problem, options = {}) {
        const {
            industry = 'any',
            businessModel = 'any',
            targetAudience = '',
            budget = 'any'
        } = options;
        
        const systemPrompt = `БИЗНЕС-ИДЕИ

ПРОБЛЕМА: ${problem}
ИНДУСТРИЯ: ${industry}
БИЗНЕС-МОДЕЛЬ: ${businessModel}
${targetAudience ? `АУДИТОРИЯ: ${targetAudience}` : ''}
${budget ? `БЮДЖЕТ: ${budget}` : ''}

ОЦЕНКА КАЖДОЙ ИДЕИ:
1. Описание бизнеса
2. Ценностное предложение
3. Целевая аудитория
4. Модель монетизации
5. Конкурентные преимущества
6. Риски
7. Первый шаг для запуска

КРИТЕРИИ:
- Решаемость проблемы
- Рыночный потенциал
- Масштабируемость
- Маржинальность`;

        return { systemPrompt, userPrompt: `Бизнес-идеи для: ${problem}`, mode: 'business' };
    },
    
    async naming(options = {}) {
        const {
            product: product = '',
            industry = '',
            style = 'modern',
            languages = ['ru', 'en'],
            count = 20
        } = options;
        
        const styles = {
            modern: 'Современные, короткие, технологичные',
            classic: 'Классические, надёжные, традиционные',
            playful: 'Игривые, весёлые, запоминающиеся',
            luxury: 'Премиальные, элегантные, эксклюзивные',
            descriptive: 'Описательные, понятные, прямые',
            abstract: 'Абстрактные, уникальные, брендовые'
        };
        
        const systemPrompt = `ГЕНЕРАЦИЯ НАЗВАНИЙ

ПРОДУКТ/КОМПАНИЯ: ${product}
ИНДУСТРИЯ: ${industry}
СТИЛЬ: ${styles[style] || style}
ЯЗЫКИ: ${languages.join(', ')}
КОЛИЧЕСТВО: ${count}

КРИТЕРИИ ХОРОШЕГО НАЗВАНИЯ:
✓ Короткое (1-3 слова)
✓ Легко произносится
✓ Запоминающееся
✓ Уникальное
✓ Домен доступен
✓ Без негативных ассоциаций
✓ Масштабируемое

КАТЕГОРИИ:
- Описательные
- Ассоциативные
- Аббревиатуры
- Неологизмы
- Иностранные слова
- Комбинации

ДЛЯ КАЖДОГО: Название + объяснение + домен`;

        return { systemPrompt, userPrompt: 'Придумай названия', mode: 'naming' };
    },
    
    async marketingCampaign(product, options = {}) {
        const {
            budget = 'medium',
            channels = ['digital', 'social', 'content'],
            duration = '3 months',
            goal = 'awareness'
        } = options;
        
        const systemPrompt =`МАРКЕТИНГОВАЯ КАМПАНИЯ

ПРОДУКТ: ${product}
БЮДЖЕТ: ${budget}
КАНАЛЫ: ${channels.join(', ')}
ДЛИТЕЛЬНОСТЬ: ${duration}
ЦЕЛЬ: ${goal}

СТРУКТУРА КАМПАНИИ:
1. ЦЕЛИ (SMART)
2. ЦЕЛЕВАЯ АУДИТОРИЯ (портреты)
3. KEY MESSAGE (главное сообщение)
4. КАНАЛЫ И ТАКТИКИ:
   - Digital (ads, SEO, email)
   - Social (контент, influencer)
   - Content (блог, видео)
   - PR (медиа, события)
5. КРЕАТИВНЫЕ ИДЕИ (3-5 концепций)
6. ТАЙМЛАН
7. KPI И МЕТРИКИ
8. БЮДЖЕТ ПО КАНАЛАМ

КРЕАТИВНЫЙ БРИФ:
- Tone of voice
- Визуальный стиль
- Слоганы
- Hook для аудитории`;

        return { systemPrompt, userPrompt: `Кампания для: ${product}`, mode: 'marketing' };
    },
    
    async contentIdeas(audience, platform, options = {}) {
        const {
            contentTypes = ['post', 'video', 'article'],
            frequency = 'daily',
            themes = []
        } = options;
        
        const systemPrompt =`КОНТЕНТ-ИДЕИ

АУДИТОРИЯ: ${audience}
ПЛАТФОРМА: ${platform}
ТИПЫ: ${contentTypes.join(', ')}
ЧАСТОТА: ${frequency}
${themes.length ? `ТЕМЫ: ${themes.join(', ')}` : ''}

ГЕНЕРАЦИЯ:
1. evergreen контент (всегда актуальный)
2. Трендовый контент (новости, хайп)
3. Образовательный контент
4. Развлекательный контент
5. UGC (контент от пользователей)
6. Behind the scenes
7. Кейсы и результаты

ДЛЯ КАЖДОЙ ИДЕИ:
- Заголовок/Hook
- Формат
- Ключевые точки
- CTA (призыв к действию)
- Хэштеги

КАЛЕНДАРЬ НА 30 ДНЕЙ`;

        return { systemPrompt, userPrompt: 'Контент-план', mode: 'content' };
    },
    
    async solveProblem(problem, options = {}) {
        const {
            perspective = ['user', 'business', 'technical'],
            constraints = [],
            mustHaves = []
        } = options;
        
        const systemPrompt =`РЕШЕНИЕ ПРОБЛЕМЫ

ПРОБЛЕМА: ${problem}
ПЕРСПЕКТИВЫ: ${perspective.join(', ')}
${constraints.length ? `ОГРАНИЧЕНИЯ: ${constraints.join(', ')}` : ''}
${mustHaves.length ? `ОБЯЗАТЕЛЬНО: ${mustHaves.join(', ')}` : ''}

МЕТОДИКА:
1. ПЕРЕОСМЫСЛЕНИЕ: Правильно ли сформулирована проблема?
2. КОРЕННАЯ ПРИЧИНА: 5 Why анализ
3. ИДЕИ: Множество решений (без критики)
4. ОЦЕНКА: По критериям
5. СИНТЕЗ: Комбинирование лучших
6. ПЛАН: Первые шаги

ОЦЕНКА РЕШЕНИЙ:
- Эффективность (решает ли проблему)
- Реализуемость (можно ли сделать)
- Стоимость (ресурсы)
- Время (как быстро)
- Риски (что может пойти не так)`;

        return { systemPrompt, userPrompt: `Решение проблемы: ${problem}`, mode: 'problem-solving' };
    },
    
    async scenarioPlanning(topic, timeHorizon = '5 years') {
        const systemPrompt =`СЦЕНАРНОЕ ПЛАНИРОВАНИЕ

ТЕМА: ${topic}
ГОРИЗОНТ: ${timeHorizon}

МЕТОДИКА:
1. ДВИЖУЩИЕ СИЛЫ (что влияет на будущее)
2. КРИТИЧЕСКИЕ НЕОПРЕДЕЛЁННОСТИ (2 ключевых)
3. СЦЕНАРИИ (4 квадранта):
   - Best case (оптимистичный)
   - Worst case (пессимистичный)
   - Most likely (наиболее вероятный)
   - Wild card (неожиданный)

ДЛЯ КАЖДОГО СЦЕНАРИЯ:
- Описание мира
- Ключевые события
- Победители и проигравшие
- Сигналы раннего предупреждения
- Стратегия действий

ПЛАНИРОВАНИЕ:
- No-regret moves (работают во всех сценариях)
- Options (гибкие решения)
- Big bets (крупные ставки)`;

        return { systemPrompt, userPrompt: `Сценарии для: ${topic}`, mode: 'scenarios' };
    },
    
    async swotAnalysis(subject) {
        const systemPrompt =`SWOT-АНАЛИЗ

ОБЪЕКТ: ${subject}

СТРУКТУРА:

🟢 STRENGTHS (Сильные стороны - внутренние):
- Что делаем хорошо
- Уникальные преимущества
- Ресурсы и возможности

🔴 WEAKNESSES (Слабые стороны - внутренние):
- Где отстаём
- Ограничения
- Что нужно улучшить

🟡 OPPORTUNITIES (Возможности - внешние):
- Тренды рынка
- Незанятые ниши
- Партнёрства

🔵 THREATS (Угрозы - внешние):
- Конкуренты
- Изменения рынка
- Риски

СТРАТЕГИИ:
- S+O: Как использовать силы для возможностей
- W+O: Как исправить слабости для возможностей
- S+T: Как использовать силы против угроз
- W+T: Как минимизировать слабости и угрозы`;

        return { systemPrompt, userPrompt: `SWOT для: ${subject}`, mode: 'swot' };
    },
    
    async evaluateIdeas(ideas, criteria) {
        const systemPrompt =`ОЦЕНКА ИДЕЙ

ИДЕИ:
${ideas.map((idea, i) => `${i + 1}. ${idea}`).join('\n')}

КРИТЕРИИ:
${criteria.map((c, i) => `${i + 1}. ${c.name} (вес: ${c.weight})`).join('\n')}

МЕТОДИКА:
1. Оценить каждую идею по каждому критерию (1-10)
2. Умножить на вес
3. Посчитать общую сумму
4. Ранжировать
5. Выделить топ-3

ТАКЖЕ:
- Синтез лучших элементов
- Потенциальные комбинации
- Риски топ-идей
- Рекомендации по реализации`;

        return { systemPrompt, mode: 'evaluation', ideas, criteria };
    },
    
    async creativeChallenge(prompt, constraints = {}) {
        const systemPrompt =`КРЕАТИВНЫЙ ВЫЗОВ

ЗАДАНИЕ: ${prompt}
${constraints.time ? `ВРЕМЯ: ${constraints.time}` : ''}
${constraints.resources ? `РЕСУРСЫ: ${constraints.resources}` : ''}
${constraints.rules ? `ПРАВИЛА: ${constraints.rules.join(', ')}` : ''}

ПОДХОД:
1. Принять ограничения как катализатор
2. Ломать паттерны мышления
3. Искать неочевидные связи
4. Комбинировать несочетаемое
5. Итерировать быстро

ВЫВОД:
- Главное решение
- Альтернативные подходы
- Уроки для будущих вызовов`;

        return { systemPrompt, userPrompt: 'Креативный вызов', mode: 'challenge' };
    }
};
