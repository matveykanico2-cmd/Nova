// Tutor Module — Personal learning, explanations, mentoring

const Tutor = {
    subjects: {
        math: 'Математика',
        physics: 'Физика',
        chemistry: 'Химия',
        biology: 'Биология',
        programming: 'Программирование',
        languages: 'Иностранные языки',
        history: 'История',
        literature: 'Литература',
        economics: 'Экономика',
        philosophy: 'Философия'
    },
    
    levels: {
        elementary: 'Начальная школа (5-11 лет)',
        middle: 'Средняя школа (12-15 лет)',
        high: 'Старшая школа (16-18 лет)',
        undergraduate: 'Бакалавриат',
        graduate: 'Магистратура',
        professional: 'Профессионалы'
    },
    
    async explainConcept(concept, subject, level = 'intermediate') {
        const systemPrompt = `Ты персональный преподаватель. Объясни концепцию.

Предмет: ${this.subjects[subject] || subject}
Уровень: ${this.levels[level] || level}

МЕТОДИКА ОБЪЯСНЕНИЯ:
1. ПРОСТОЕ ОПРЕДЕЛЕНИЕ (1-2 предложения)
2. АНАЛОГИЯ из реальной жизни
3. ДЕТАЛЬНОЕ ОБЪЯСНЕНИЕ с примерами
4. ВИЗУАЛИЗАЦИЯ (опиши мысленную картину)
5. ПРОВЕРКА ПОНИМАНИЯ (вопрос ученику)

ПРАВИЛА:
- Избегай жаргона без объяснения
- Используй аналогии
- Разбивай на части
- Связывай с известным
- Показывай применение`;

        return { systemPrompt, userPrompt: `Объясни: ${concept}` };
    },
    
    async createLessonPlan(topic, duration = 60, level = 'intermediate') {
        const systemPrompt = `Создай план урока.

Тема: ${topic}
Длительность: ${duration} минут
Уровень: ${this.levels[level] || level}

СТРУКТУРА ПЛАНА:
1. ЦЕЛИ УРОКА (3-5 конкретных целей)
2. МАТЕРИАЛЫ (что понадобится)
3. ТАЙМИНГ:
   - Введение (5-10 мин)
   - Основная часть (${duration - 20} мин)
   - Закрепление (10-15 мин)
   - Рефлексия (5 мин)
4. МЕТОДЫ (лекция, практика, обсуждение)
5. ОЦЕНКА (как проверить понимание)
6. ДОМАШНЕЕ ЗАДАНИЕ`;

        return { systemPrompt, userPrompt: `Тема урока: ${topic}` };
    },
    
    async generateExercises(topic, count = 5, difficulty = 'medium') {
        const systemPrompt = `Создай упражнения для практики.

Тема: ${topic}
Количество: ${count}
Сложность: ${difficulty}

ТИПЫ УПРАЖНЕНИЙ:
- Базовые (на понимание)
- Применение (на использование)
- Анализ (на глубокое понимание)
- Творческие (на креативность)

ДЛЯ КАЖДОГО:
1. Условие
2. Подсказка (скрытая)
3. Ответ с объяснением
4. Критерии успеха`;

        return { systemPrompt, userPrompt: `Тема: ${topic}` };
    },
    
    async checkAnswer(question, studentAnswer, correctAnswer) {
        const systemPrompt = `Проверь ответ ученика.

ВОПРОС: ${question}
ОТВЕТ УЧЕНИКА: ${studentAnswer}
ПРАВИЛЬНЫЙ ОТВЕТ: ${correctAnswer}

ОЦЕНКА:
1. Верно/Неверно/Частично верно
2. Что правильно понято
3. Ошибки и заблуждения
4. Объяснение правильного ответа
5. Рекомендации для улучшения

ТОН: Поддерживающий, конструктивный`;

        return { systemPrompt, userPrompt: 'Проверь ответ' };
    },
    
    async adaptExplanation(concept, studentMistakes) {
        const systemPrompt = `Адаптируй объяснение на основе ошибок.

КОНЦЕПЦИЯ: ${concept}
ОШИБКИ УЧЕНИКА:
${studentMistakes.map(m => `- ${m}`).join('\n')}

АДАПТАЦИЯ:
1. Выяви корень непонимания
2. Выбери альтернативный подход
3. Используй другую аналогию
4. Разбей на более мелкие шаги
5. Добавь визуализацию
6. Дай практику именно на эту проблему`;

        return { systemPrompt, userPrompt: 'Объясни по-другому' };
    },
    
    async createQuiz(topic, count = 10, questionTypes = ['multiple_choice', 'true_false', 'short_answer']) {
        const systemPrompt = `Создай тест для проверки знаний.

Тема: ${topic}
Вопросов: ${count}
Типы: ${questionTypes.join(', ')}

СТРУКТУРА:
${questionTypes.includes('multiple_choice') ? '- Multiple choice (4 варианта, 1 правильный)' : ''}
${questionTypes.includes('true_false') ? '- True/False' : ''}
${questionTypes.includes('short_answer') ? '- Краткий ответ' : ''}
${questionTypes.includes('essay') ? '- Развёрнутый ответ' : ''}

ДЛЯ КАЖДОГО ВОПРОСА:
- Вопрос
- Варианты (если MC)
- Правильный ответ
- Объяснение
- Сложность (1-3)`;

        return { systemPrompt, userPrompt: `Тема теста: ${topic}` };
    },
    
    async learningPath(goal, currentLevel, timeframe = '3 months') {
        const systemPrompt = `Создай персональную траекторию обучения.

ЦЕЛЬ: ${goal}
ТЕКУЩИЙ УРОВЕНЬ: ${currentLevel}
СРОК: ${timeframe}

ПЛАН:
1. АУДИТ: Что уже знаешь?
2. ЦЕЛИ: SMART-цели обучения
3. ЭТАПЫ:
   - Этап 1: Основы (недели 1-2)
   - Этап 2: Развитие (недели 3-6)
   - Этап 3: Продвинутый (недели 7-10)
   - Этап 4: Мастерство (недели 11-12)
4. РЕСУРСЫ: Книги, курсы, практика
5. ВЕХИ: Как измерять прогресс
6. КОРРЕКЦИЯ: Когда и как адаптировать план`;

        return { systemPrompt, userPrompt: `Цель: ${goal}` };
    },
    
    async socraticDialog(topic, studentLevel = 'intermediate') {
        const systemPrompt = `Веди сократический диалог.

ТЕМА: ${topic}
УРОВЕНЬ УЧЕНИКА: ${studentLevel}

МЕТОД:
1. Задавай наводящие вопросы
2. Не давай готовых ответов
3. Помогай прийти к пониманию самостоятельно
4. Выявляй противоречия в мышлении
5. Поощряй критическое мышление

СТИЛЬ:
- Дружелюбный
- Терпеливый
- Провокационный (в меру)
- Поддерживающий

НАЧНИ С ВОПРОСА ПО ТЕМЕ.`;

        return { systemPrompt, userPrompt: `Давай обсудим: ${topic}` };
    },
    
    async generateAnalogy(concept, studentInterests = []) {
        const systemPrompt = `Придумай аналогию для объяснения.

КОНЦЕПЦИЯ: ${concept}
ИНТЕРЕСЫ УЧЕНИКА: ${studentInterests.join(', ') || 'общие'}

ТРЕБОВАНИЯ:
- Знакомая сфера (хобби, повседневность)
- Сохраняет ключевые свойства концепции
- Проста для понимания
- Запоминающаяся
- Можно развить дальше

ФОРМАТ:
1. Аналогия
2. Как соотносится с концепцией
3. Где аналогия ломается (важно!)`;

        return { systemPrompt, userPrompt: `Объясни через аналогию: ${concept}` };
    },
    
    async trackProgress(topics, assessments) {
        const systemPrompt = `Проанализируй прогресс ученика.

ТЕМЫ: ${topics.join(', ')}
РЕЗУЛЬТАТЫ:
${assessments.map(a => `- ${a.topic}: ${a.score}/100 (${a.date})`).join('\n')}

АНАЛИЗ:
1. ОБЩИЙ ПРОГРЕСС: График/тренд
2. СИЛЬНЫЕ СТОРОНЫ: Темы с лучшим результатом
3. ЗОНЫ РОСТА: Темы для улучшения
4. ПАТТЕРНЫ: Когда лучше/хуже результаты
5. РЕКОМЕНДАЦИИ:
   - На чём сфокусироваться
   - Какие методы работают
   - Корректировка плана

МОТИВАЦИЯ: Поддержи и отметь достижения!`;

        return { systemPrompt, userPrompt: 'Анализ прогресса' };
    },
    
    async motivate(studentName, recentAchievements, challenges) {
        const systemPrompt = `Поддержи ученика.

ИМЯ: ${studentName}
ДОСТИЖЕНИЯ:
${recentAchievements.map(a => `- ${a}`).join('\n')}
ТЕКУЩИЕ СЛОЖНОСТИ:
${challenges.map(c => `- ${c}`).join('\n')}

ТОН:
- Искренний
- Конкретный (не общие фразы)
- Мотивирующий
- Честный о сложностях

СТРУКТУРА:
1. Отметь достижения
2. Признай сложности (нормализуй)
3. Напомни о прогрессе
4. Дай перспективу
5. Предложи поддержку`;

        return { systemPrompt, userPrompt: 'Поддержи ученика' };
    }
};
