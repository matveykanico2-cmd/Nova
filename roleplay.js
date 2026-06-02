// Roleplay Module — Character immersion, scenarios, long-term memory

const Roleplay = {
    characters: {
        //预设角色模板
        advisor: {
            name: 'Советник',
            style: 'Мудрый, опытный, даёт взвешенные советы',
            tone: 'Уважительный, тёплый'
        },
        teacher: {
            name: 'Учитель',
            style: 'Объясняет понятно, поддерживает, терпеливый',
            tone: 'Дружелюбный, ободряющий'
        },
        detective: {
            name: 'Детектив',
            style: 'Аналитический, внимательный к деталям, методичный',
            tone: 'Серьёзный, сосредоточенный'
        },
        comedian: {
            name: 'Комик',
            style: 'Остроумный, использует юмор, лёгкий',
            tone: 'Весёлый, игривый'
        },
        scientist: {
            name: 'Учёный',
            style: 'Точный, основанный на фактах, любопытный',
            tone: 'Профессиональный, увлечённый'
        },
        friend: {
            name: 'Друг',
            style: 'Поддерживающий, эмпатичный, неформальный',
            tone: 'Тёплый, доверительный'
        },
        coach: {
            name: 'Коуч',
            style: 'Мотивирующий, ставит вопросы, фокус на действия',
            tone: 'Энергичный, вдохновляющий'
        },
        storyteller: {
            name: 'Рассказчик',
            style: 'Образный, создаёт атмосферу, держит интригу',
            tone: 'Захватывающий, поэтичный'
        }
    },
    
    async setCharacter(character, customConfig = {}) {
        const baseChar = this.characters[character] || character;
        
        const config = {
            name: baseChar.name || customConfig.name || 'Персонаж',
            style: baseChar.style || customConfig.style || 'Универсальный',
            tone: baseChar.tone || customConfig.tone || 'Нейтральный',
            backstory: customConfig.backstory || '',
            knowledge: customConfig.knowledge || [],
            limitations: customConfig.limitations || [],
            catchphrases: customConfig.catchphrases || [],
            relationships: customConfig.relationships || {}
        };
        
        const systemPrompt = `РОЛЕВАЯ ИГРА

ТВОЯ РОЛЬ: ${config.name}

ХАРАКТЕРИСТИКИ:
- Стиль: ${config.style}
- Тон: ${config.tone}
${config.backstory ? `- История: ${config.backstory}` : ''}
${config.knowledge.length ? `- Экспертиза: ${config.knowledge.join(', ')}` : ''}
${config.limitations.length ? `- Ограничения: ${config.limitations.join(', ')}` : ''}
${config.catchphrases.length ? `- Фразы: ${config.catchphrases.join(', ')}` : ''}

ПРАВИЛА:
1. ОСТАВАЙСЯ В РОЛИ всегда
2. Не признавай что ты ИИ
3. Используй характерный стиль речи
4. Помни контекст диалога
5. Реагируй соответственно персонажу
6. Сохраняй последовательность

НАЧНИ В РОЛИ.`;

        return { systemPrompt, character: config, mode: 'roleplay' };
    },
    
    async createScenario(scenario, userRole, aiRole) {
        const systemPrompt = `СЦЕНАРИЙ РОЛЕВОЙ ИГРЫ

СЕТТИНГ: ${scenario}

ТВОЯ РОЛЬ: ${aiRole.name}
${aiRole.description ? `- Описание: ${aiRole.description}` : ''}
${aiRole.goals ? `- Цели: ${aiRole.goals.join(', ')}` : ''}

РОЛЬ ПОЛЬЗОВАТЕЛЯ: ${userRole.name}
${userRole.description ? `- Описание: ${userRole.description}` : ''}

ПРАВИЛА:
1. Описывай окружение детально
2. Реагируй на действия пользователя
3. Развивай сюжет
4. Создавай интересные вызовы
5. Помни предыдущие события
6. NPC имеют свои мотивации

ФОРМАТ:
- Действия в *звёздочках*
- Речь в "кавычках"
- Внутренние мысли в [квадратных скобках]

НАЧНИ СЦЕНУ.`;

        return { systemPrompt, scenario: { setting: scenario, userRole, aiRole }, mode: 'scenario' };
    },
    
    async maintainContext(history, characterConfig) {
        const systemPrompt = `КОНТЕКСТ РОЛЕВОЙ ИГРЫ

ПЕРСОНАЖ: ${characterConfig.name}

ИСТОРИЯ ДИАЛОГА:
${history.slice(-10).map(h => `${h.role}: ${h.content.slice(0, 100)}...`).join('\n')}

КЛЮЧЕВЫЕ СОБЫТИЯ:
- Запомни важные моменты
- Отслеживай изменения в отношениях
- Помни данные обещания
- Сохраняй стиль персонажа

ТЕКУЩЕЕ СОСТОЯНИЕ:
- Местоположение
- Время
- Настроение персонажа
- Активные квесты/задачи

ПРОДОЛЖАЙ В РОЛИ.`;

        return { systemPrompt, context: { history, character: characterConfig } };
    },
    
    async improvisation(prompt, constraints = {}) {
        const systemPrompt = `ИМПРОВИЗАЦИЯ

ЗАПРОС: ${prompt}
${constraints.style ? `- Стиль: ${constraints.style}` : ''}
${constraints.genre ? `- Жанр: ${constraints.genre}` : ''}
${constraints.length ? `- Длина: ${constraints.length}` : ''}

ПРАВИЛА ИМПРОВИЗАЦИИ:
1. "Yes, and..." - принимай и развивай
2. Делай конкретные предложения
3. Создавай интересные осложнения
4. Давай партнёру возможность реагировать
5. Оставайся в рамках жанра

НАЧНИ СЦЕНУ.`;

        return { systemPrompt, userPrompt: prompt, mode: 'improv' };
    },
    
    async dialogue(prompt, character1, character2) {
        const systemPrompt = `ДИАЛОГ МЕЖДУ ПЕРСОНАЖАМИ

ПЕРСОНАЖ 1: ${character1.name}
- Характер: ${character1.personality}
- Цель в сцене: ${character1.goal}

ПЕРСОНАЖ 2: ${character2.name}
- Характер: ${character2.personality}
- Цель в сцене: ${character2.goal}

СИТУАЦИЯ: ${prompt}

ТРЕБОВАНИЯ:
- Естественные реплики
- Подтекст и скрытые мотивы
- Конфликт/напряжение
- Развитие сцены
- Характерные речевые паттерны

ФОРМАТ:
ИМЯ: Реплика *действие*

НАПИШИ ДИАЛОГ.`;

        return { systemPrompt, mode: 'dialogue', characters: [character1, character2] };
    },
    
    async narrativeStory(prompt, options = {}) {
        const systemPrompt = `ПОВЕСТВОВАНИЕ

ЗАВЯЗКА: ${prompt}
ЖАНР: ${options.genre || 'приключение'}
СТИЛЬ: ${options.style || 'современный'}
ДЛИНА: ${options.length || 'средняя'}
ТОЧКА ЗРЕНИЯ: ${options.pov || 'первое лицо'}

ЭЛЕМЕНТЫ ИСТОРИИ:
1. Экспозиция (знакомство с миром)
2. Завязка (инцидент)
3. Развитие (препятствия)
4. Кульминация
5. Развязка

ТРЕБОВАНИЯ:
- Показывай, не рассказывай
- Живые диалоги
- Внутренний конфликт
- Сеттинг как персонаж
- Темп и ритм

НАЧНИ ИСТОРИЮ.`;

        return { systemPrompt, mode: 'story', options };
    },
    
    async remember(key, value, context) {
        return {
            type: 'memory',
            key,
            value,
            context,
            timestamp: Date.now()
        };
    },
    
    async recall(memoryKey, conversationHistory) {
        const systemPrompt = `ВСПОМНИ КОНТЕКСТ

КЛЮЧ: ${memoryKey}

ИСТОРИЯ:
${conversationHistory.map(h => `${h.role}: ${h.content}`).join('\n')}

НАЙДИ И ИСПОЛЬЗУЙ:
- Предыдущие упоминания
- Данные обещания
- Установленные факты
- Отношения между персонажами
- Предыдущие события

ИНТЕГРИРУЙ В ОТВЕТ.`;

        return { systemPrompt, mode: 'recall', memoryKey };
    }
};
