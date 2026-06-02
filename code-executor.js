// Code Executor Module — Python execution, calculations, data analysis

const CodeExecutor = {
    // Simulated Python execution (in production, use Pyodide or backend)
    async execute(code, language = 'python', options = {}) {
        const {
            timeout = 30000,
            libraries = ['numpy', 'pandas', 'matplotlib', 'sympy'],
            sandbox = true
        } = options;
        
        const systemPrompt = `Выполни код.

ЯЗЫК: ${language}
БИБЛИОТЕКИ: ${libraries.join(', ')}
ТАЙМАУТ: ${timeout}мс
ПЕСОЧНИЦА: ${sandbox ? 'да' : 'нет'}

ТРЕБОВАНИЯ БЕЗОПАСНОСТИ:
- Нет доступа к файловой системе
- Нет сетевых запросов
- Нет системных вызовов
- Ограничение памяти
- Ограничение времени

ОЖИДАЕМЫЙ РЕЗУЛЬТАТ:
- stdout (вывод программы)
- stderr (ошибки)
- return value
- графики/визуализации (если есть)

ФОРМАТ ОТВЕТА:
\`\`\`
[ВЫВОД]
...
\`\`\`

${language === 'python' ? `
ПРИМЕРЫ ДОСТУПНЫХ ОПЕРАЦИЙ:
- Математические вычисления
- Анализ данных (pandas)
- Построение графиков
- Символьные вычисления (sympy)
- Обработка строк
- Работа со списками/словарями
` : ''}`;

        return { 
            systemPrompt, 
            userPrompt: `Выполни код:\n\`\`\`${language}\n${code}\n\`\`\``,
            codeExecution: { code, language, options }
        };
    },
    
    async calculate(expression) {
        const systemPrompt = `Выполни математические вычисления.

ВЫРАЖЕНИЕ: ${expression}

ПОДДЕРЖИВАЕМЫЕ ОПЕРАЦИИ:
- Арифметика: +, -, *, /, ^, %
- Функции: sin, cos, tan, log, exp, sqrt
- Константы: pi, e
- Факториал: n!
- Комбинаторика: C(n,k), P(n,k)
- Матрицы: сложение, умножение, определитель

ТРЕБОВАНИЯ:
- Показать шаги вычисления
- Точность: минимум 6 знаков
- Единицы измерения (если применимо)
- Альтернативные формы ответа`;

        return { systemPrompt, userPrompt: `Вычисли: ${expression}` };
    },
    
    async analyzeData(data, operations = ['describe', 'stats', 'visualize']) {
        const systemPrompt = `Проанализируй данные.

ДАННЫЕ: ${JSON.stringify(data).slice(0, 500)}...
ОПЕРАЦИИ: ${operations.join(', ')}

ВЫПОЛНИ:
1. ОПИСАТЕЛЬНАЯ СТАТИСТИКА:
   - Среднее, медиана, мода
   - Мин, макс, квартили
   - Стандартное отклонение

2. ВИЗУАЛИЗАЦИЯ (опиши):
   - Гистограмма распределения
   - Box plot
   - Scatter plot (если 2D)

3. ИНСАЙТЫ:
   - Паттерны
   - Выбросы
   - Корреляции
   - Аномалии

4. РЕКОМЕНДАЦИИ:
   - Что делать с данными дальше
   - Какие модели применить`;

        return { systemPrompt, userPrompt: `Анализ данных: ${JSON.stringify(data)}` };
    },
    
    async solveEquation(equation, variable = 'x') {
        const systemPrompt = `Реши уравнение.

УРАВНЕНИЕ: ${equation}
ПЕРЕМЕННАЯ: ${variable}

МЕТОДЫ:
- Алгебраические преобразования
- Графический метод
- Численные методы (если нужно)
- Символьное решение

ТРЕБОВАНИЯ:
1. Показать все шаги
2. Проверить решение подстановкой
3. Указать область определения
4. Все решения (если несколько)
5. Комплексные решения (если есть)

ФОРМАТ:
- Пошаговое решение
- Ответ: x = ...
- Проверка`;

        return { systemPrompt, userPrompt: `Реши уравнение: ${equation}` };
    },
    
    async plotFunction(functionStr, range = [-10, 10]) {
        const systemPrompt = `Построй график функции.

ФУНКЦИЯ: ${functionStr}
ДИАПАЗОН: [${range[0]}, ${range[1]}]

ОПИШИ ГРАФИК:
1. ОБЛАСТЬ ОПРЕДЕЛЕНИЯ
2. НУЛИ ФУНКЦИИ
3. ЭКСТРЕМУМЫ (макс/мин)
4. ТОЧКИ ПЕРЕГИБА
5. АСИМПТОТЫ
6. ПЕРИОДИЧНОСТЬ
7. ЧЁТНОСТЬ/НЕЧЁТНОСТЬ

ТАКЖЕ:
- Характер поведения
- Ключевые точки
- Сравнение с базовыми функциями

(В реальной реализации: сгенерировать SVG/Canvas)`;

        return { systemPrompt, userPrompt: `Построй график: ${functionStr}` };
    },
    
    async runStatisticalTest(data, test = 't-test') {
        const systemPrompt = `Выполни статистический тест.

ДАННЫЕ: ${JSON.stringify(data)}
ТЕСТ: ${test}

ТИПЫ ТЕСТОВ:
- t-test (сравнение средних)
- chi-square (категориальные)
- ANOVA (несколько групп)
- correlation (корреляция)
- regression (регрессия)
- normality (проверка нормальности)

ОТЧЁТ:
1. Нулевая гипотеза
2. Статистика теста
3. p-value
4. Степени свободы
5. Доверительный интервал
6. Вывод (отвергаем/не отвергаем H0)
7. Практическая значимость`;

        return { systemPrompt, userPrompt: `Статистический тест: ${test}` };
    },
    
    async optimizeFunction(functionStr, constraints = {}) {
        const systemPrompt = `Найди оптимум функции.

ФУНКЦИЯ: ${functionStr}
ОГРАНИЧЕНИЯ: ${JSON.stringify(constraints)}

МЕТОДЫ:
- Аналитический (производные)
- Градиентный спуск
- Метод множителей Лагранжа
- Численная оптимизация

НАЙДИ:
1. Критические точки
2. Тип экстремума (max/min/saddle)
3. Глобальный оптимум (если возможно)
4. Значение функции в оптимуме

ПРОВЕРКА:
- Вторая производная
- Граничные точки
- Поведение на бесконечности`;

        return { systemPrompt, userPrompt: `Оптимизируй: ${functionStr}` };
    },
    
    async simulate(system, parameters, steps = 100) {
        const systemPrompt = `Выполни симуляцию.

СИСТЕМА: ${system}
ПАРАМЕТРЫ: ${JSON.stringify(parameters)}
ШАГОВ: ${steps}

ТИПЫ СИМУЛЯЦИЙ:
- Монте-Карло
- Динамические системы
- Случайные процессы
- Физические модели
- Экономические модели

ОТЧЁТ:
1. Начальные условия
2. Описание модели
3. Результаты симуляции
4. Статистика результатов
5. Визуализация (описание)
6. Выводы и инсайты`;

        return { systemPrompt, userPrompt: `Симуляция: ${system}` };
    },
    
    async convertUnits(value, fromUnit, toUnit) {
        const systemPrompt = `Конвертируй единицы измерения.

ЗНАЧЕНИЕ: ${value} ${fromUnit}
ЦЕЛЬ: ${toUnit}

КАТЕГОРИИ:
- Длина (м, км, миля, фут, дюйм)
- Масса (кг, г, фунт, унция)
- Время (с, мин, ч, день, год)
- Температура (C, F, K)
- Объём (л, мл, галлон)
- Площадь, скорость, энергия, мощность

ТРЕБОВАНИЯ:
- Точный коэффициент конверсии
- Показать расчёт
- Округление (разумное)
- Альтернативные единицы (если полезно)`;

        return { systemPrompt, userPrompt: `Конвертируй ${value} ${fromUnit} в ${toUnit}` };
    },
    
    async generateChartData(type, data, options = {}) {
        const chartTypes = {
            bar: 'Столбчатая диаграмма',
            line: 'Линейный график',
            pie: 'Круговая диаграмма',
            scatter: 'Точечный график',
            histogram: 'Гистограмма',
            boxplot: 'Box plot',
            heatmap: 'Тепловая карта'
        };
        
        const systemPrompt = `Создай описание для графика.

ТИП: ${chartTypes[type] || type}
ДАННЫЕ: ${JSON.stringify(data)}
ОПЦИИ: ${JSON.stringify(options)}

ОПИШИ:
1. Заголовок
2. Оси (названия, единицы, масштаб)
3. Легенда (если нужно)
4. Цветовая схема
5. Аннотации (ключевые точки)
6. Размер и пропорции

(В реализации: сгенерировать код для Chart.js/D3.js/SVG)`;

        return { systemPrompt, userPrompt: 'Создай график' };
    }
};
