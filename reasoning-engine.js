// Reasoning Engine Module - Chain-of-Thought, logic, problem solving
/* exported ReasoningEngine */

const ReasoningEngine = {
    async solveWithCoT(problem, domain) {
        if (!domain) {
            domain = 'general';
        }
        
        var domains = {
            general: 'Общие рассуждения',
            math: 'Математика и вычисления',
            logic: 'Логические задачи',
            science: 'Естественные науки',
            programming: 'Программирование и алгоритмы',
            ethics: 'Этические дилеммы',
            strategy: 'Стратегическое планирование'
        };
        
        const systemPrompt = "Реши задачу методом Chain-of-Thought.\n\n" +
            "Домен: " + (domains[domain] || domain) + "\n\n" +
            "СТРУКТУРА РАССУЖДЕНИЯ:\n" +
            "1. ПОНИМАНИЕ: Переформулируй задачу своими словами\n" +
            "2. АНАЛИЗ: Выдели известные данные и неизвестные\n" +
            "3. ПОДХОД: Выбери метод решения\n" +
            "4. ШАГИ: Реши пошагово с объяснениями\n" +
            "5. ПРОВЕРКА: Проверь ответ на корректность\n" +
            "6. ВЫВОД: Дай окончательный ответ\n\n" +
            "ВАЖНО:\n" +
            "- Думай вслух\n" +
            "- Не пропускай шаги\n" +
            "- Объясняй каждое решение\n" +
            "- Признавай неопределенности";

        return { 
            systemPrompt: systemPrompt,
            userPrompt: "Задача: " + problem,
            reasoningMode: 'cot',
            domain: domain
        };
    },
    
    async breakDownProblem(problem) {
        const systemPrompt = `Разбей сложную задачу на подзадачи.

Требования:
1. Выдели главную цель
2. Разбей на 3-7 подзадач
3. Укажи зависимости между ними
4. Оцени сложность каждой (1-10)
5. Предложи порядок выполнения

Формат:
[БЛОК С ГЛАВНОЙ ЦЕЛЬЮ]
ГЛАВНАЯ ЦЕЛЬ: ...

[БЛОК С ПОДЗАДАЧАМИ]
ПОДЗАДАЧИ:
1. [Название] (сложность: X/10)
   - Описание
   - Зависит от: [...]
   - Критерии выполнения: [...]

...`;

        return { systemPrompt, userPrompt: "Задача: " + problem };
    },
    
    async analyzeArguments(claim, context) {
        const systemPrompt = "Проанализируй аргументацию.\n\n" +
            "Утверждение: " + claim + "\n" +
            (context ? "Контекст: " + context + "\n" : "") + "\n" +
            "АНАЛИЗ:\n" +
            "1. Тип аргумента (логический, эмпирический, авторитет, etc.)\n" +
            "2. Сильные стороны\n" +
            "3. Слабые стороны\n" +
            "4. Логические ошибки (если есть)\n" +
            "5. Контраргументы\n" +
            "6. Оценка достоверности (1-10)\n\n" +
            "ЛОГИЧЕСКИЕ ОШИБКИ для проверки:\n" +
            "- Ad hominem\n" +
            "- Straw man\n" +
            "- False dilemma\n" +
            "- Circular reasoning\n" +
            "- Appeal to authority\n" +
            "- Correlation != causation\n" +
            "- Hasty generalization";

        return { systemPrompt, userPrompt: claim };
    },
    
    async solveMathProblem(problem, showSteps) {
        if (showSteps === undefined) {
            showSteps = true;
        }
        
        const stepsText = showSteps ? 
            "ПОКАЖИ ПОЛНОЕ РЕШЕНИЕ ПО ШАГАМ:" : 
            "Дай ответ с кратким объяснением";
        
        const systemPrompt = "Реши математическую задачу.\n\n" +
            stepsText + "\n\n" +
            "ТРЕБОВАНИЯ:\n" +
            "1. Запиши данное\n" +
            "2. Выбери метод/формулу\n" +
            "3. Покажи вычисления\n" +
            "4. Проверь ответ\n" +
            "5. Запиши ответ\n\n" +
            "ФОРМАТИРОВАНИЕ:\n" +
            "- Используй LaTeX для формул\n" +
            "- Нумеруй шаги\n" +
            "- Объясняй переходы";

        return { systemPrompt, userPrompt: "Задача: " + problem, domain: "math" };
    },
        
    async logicalDeduction(premises, conclusion) {
        const premisesText = premises.map(function(p, i) {
            return (i + 1) + ". " + p;
        }).join("\n");
        
        const systemPrompt = "Проверь логический вывод.\n\n" +
            "ПОСЫЛКИ:\n" + premisesText + "\n\n" +
            "ЗАКЛЮЧЕНИЕ: " + conclusion + "\n\n" +
            "АНАЛИЗ:\n" +
            "1. Формализуй посылки\n" +
            "2. Проверь валидность вывода\n" +
            "3. Укажи правила логики\n" +
            "4. Найди ошибки (если есть)\n" +
            "5. Вердикт: валидно/невалидно\n\n" +
            "СИСТЕМЫ ЛОГИКИ:\n" +
            "- Пропозициональная\n" +
            "- Предикатов\n" +
            "- Модальная\n" +
            "- Нечёткая";

        return { systemPrompt, userPrompt: "Проверь вывод" };
    },
    
    async decisionMatrix(options, criteria) {
        const systemPrompt = "Помоги принять решение матричным методом.\n\n" +
            "ОПЦИИ: " + options.join(", ") + "\n" +
            "КРИТЕРИИ: " + criteria.map(function(c) { return c.name; }).join(", ") + "\n\n" +
            "МЕТОДИКА:\n" +
            "1. Создай матрицу решений\n" +
            "2. Присвой веса критериям (сумма = 1)\n" +
            "3. Оцени каждую опцию по критериям (1-10)\n" +
            "4. Вычисли взвешенные суммы\n" +
            "5. Ранжируй опции\n" +
            "6. Дай рекомендацию\n\n" +
            "ФОРМАТ: Таблица + анализ";

        return { 
            systemPrompt: systemPrompt,
            userPrompt: "Прими решение",
            decisionData: { options: options, criteria: criteria }
        };
    },
        
    async firstPrinciples(problem) {
        const systemPrompt = "Реши задачу через первые принципы.\n\n" +
            "МЕТОДИКА:\n" +
            "1. ИДЕНТИФИКАЦИЯ: Что мы пытаемся решить?\n" +
            "2. ДЕКОМПОЗИЦИЯ: Разбей на фундаментальные компоненты\n" +
            "3. АКСИОМЫ: Какие истины безусловны?\n" +
            "4. РЕКОНСТРУКЦИЯ: Собери решение с нуля\n" +
            "5. ВАЛИДАЦИЯ: Проверь логику\n\n" +
            "ИЗБЕГАЙ:\n" +
            "- Аналогий без проверки\n" +
            "- \"Так принято\"\n" +
            "- Авторитета без доказательств";

        return { systemPrompt, userPrompt: "Задача: " + problem };
    },
    
    async counterfactual(scenario, modification) {
        const systemPrompt = "Проанализируй контрфактический сценарий.\n\n" +
            "ИСХОДНЫЙ СЦЕНАРИЙ: " + scenario + "\n" +
            "МОДИФИКАЦИЯ: " + modification + "\n\n" +
            "АНАЛИЗ:\n" +
            "1. Прямые последствия модификации\n" +
            "2. Вторичные эффекты\n" +
            "3. Каскадные изменения\n" +
            "4. Точки бифуркации\n" +
            "5. Конечное состояние\n\n" +
            "МЕТОД:\n" +
            "- Ceteris paribus (прочее равным)\n" +
            "- Причинно-следственные цепи\n" +
            "- Системное мышление";

        return { systemPrompt, userPrompt: "Что если..." };
    },
    
    async probabilisticReasoning(hypothesis, evidence) {
        const evidenceText = evidence.map(function(e) {
            return "- " + e;
        }).join("\n");
        
        const systemPrompt = "Оцени вероятность гипотезы.\n\n" +
            "ГИПОТЕЗА: " + hypothesis + "\n" +
            "ДОКАЗАТЕЛЬСТВА:\n" + evidenceText + "\n\n" +
            "БАЙЕСОВСКИЙ АНАЛИЗ:\n" +
            "1. Prior probability (априорная)\n" +
            "2. Likelihood (правдоподобие данных)\n" +
            "3. Posterior probability (апостериорная)\n" +
            "4. Confidence interval\n\n" +
            "ФАКТОРЫ:\n" +
            "- Сила доказательств\n" +
            "- Альтернативные объяснения\n" +
            "- Предвзятости\n" +
            "- Неопределенности\n\n" +
            "ВЫВОД: Вероятность % с обоснованием";

        return { systemPrompt, userPrompt: "Оцени вероятность" };
    },
    
    async rootCauseAnalysis(problem) {
        const systemPrompt = "Найди коренную причину проблемы.\n\n" +
            "ПРОБЛЕМА: " + problem + "\n\n" +
            "МЕТОДЫ:\n" +
            "1. 5 WHY (Пять почему)\n" +
            "2. Fishbone diagram (Ишикава)\n" +
            "3. Fault tree analysis\n\n" +
            "ВЫПОЛНИ:\n" +
            "1. Описание проблемы\n" +
            "2. 5 WHY анализ\n" +
            "3. Категории причин (люди, процесс, система, внешние)\n" +
            "4. Коренная причина\n" +
            "5. Рекомендации по устранению";

        return { systemPrompt, userPrompt: "Найди коренную причину" };
    },
    
    async systemsThinking(problem) {
        const systemPrompt = "Проанализируй проблему через системное мышление.\n\n" +
            "ПРОБЛЕМА: " + problem + "\n\n" +
            "АНАЛИЗ:\n" +
            "1. ГРАНИЦЫ СИСТЕМЫ: Что внутри/снаружи?\n" +
            "2. ЭЛЕМЕНТЫ: Ключевые компоненты\n" +
            "3. СВЯЗИ: Как элементы взаимодействуют?\n" +
            "4. ПОТОКИ: Что циркулирует в системе?\n" +
            "5. ОБРАТНАЯ СВЯЗЬ: Усиливающая/балансирующая?\n" +
            "6. ЗАДЕРЖКИ: Где лаги между действием и результатом?\n" +
            "7. ЛЕВЕРИДЖ: Точки максимального воздействия\n\n" +
            "ВЫВОД: Системная карта + интервенции";

        return { systemPrompt, userPrompt: "Системный анализ" };
    },
    
    async ethicalFramework(dilemma, frameworks) {
        if (!frameworks) {
            frameworks = ['utilitarian', 'deontological', 'virtue'];
        }
        
        var frameworkDesc = {
            utilitarian: 'Утилитаризм: максимальное благо для максимального числа',
            deontological: 'Деонтология: следование правилам и обязанностям',
            virtue: 'Этика добродетелей: что сделал бы добродетельный человек',
            rights: 'Теория прав: защита фундаментальных прав',
            justice: 'Справедливость: честное распределение благ'
        };
        
        var frameworksText = frameworks.map(function(f) {
            return "\n" + f.toUpperCase() + ": " + (frameworkDesc[f] || '');
        }).join('');
        
        const systemPrompt = "Проанализируй этическую дилемму.\n\n" +
            "ДИЛЕММА: " + dilemma + "\n\n" +
            "АНАЛИЗ ПО ФРЕЙМВОРКАМ:" + frameworksText + "\n\n" +
            "ДЛЯ КАЖДОГО:\n" +
            "1. Применение к дилемме\n" +
            "2. Вывод (правильно/неправильно)\n" +
            "3. Сильные стороны подхода\n" +
            "4. Слабые стороны подхода\n\n" +
            "СИНТЕЗ:\n" +
            "- Общее между подходами\n" +
            "- Конфликты между подходами\n" +
            "- Рекомендуемое решение\n" +
            "- Обоснование";

        return { systemPrompt, userPrompt: "Этический анализ" };
    }
};
