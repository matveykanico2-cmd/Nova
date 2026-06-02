// Integrations Module — API connections, external services, automation

const Integrations = {
    providers: {
        notion: { name: 'Notion', type: 'productivity' },
        slack: { name: 'Slack', type: 'communication' },
        github: { name: 'GitHub', type: 'development' },
        google: { name: 'Google', type: 'productivity' },
        openai: { name: 'OpenAI', type: 'ai' },
        anthropic: { name: 'Anthropic', type: 'ai' },
        stripe: { name: 'Stripe', type: 'payments' },
        twilio: { name: 'Twilio', type: 'communication' },
        airtable: { name: 'Airtable', type: 'database' },
        zapier: { name: 'Zapier', type: 'automation' }
    },
    
    async connect(service, credentials) {
        const systemPrompt = `Подключение к сервису.

СЕРВИС: ${this.providers[service]?.name || service}
ТИП: ${this.providers[service]?.type || 'external'}

ТРЕБОВАНИЯ БЕЗОПАСНОСТИ:
- Не хранить токены в логах
- Использовать secure storage
- Минимальные необходимые права
- Refresh токенов
- Обработка ошибок авторизации

ШАГИ:
1. Валидация credentials
2. OAuth flow (если применимо)
3. Тестовый запрос
4. Сохранение сессии
5. Настройка webhook (если нужно)`;

        return { 
            systemPrompt, 
            userPrompt: `Подключиться к ${service}`,
            integration: { service, credentials }
        };
    },
    
    async notionAction(action, params) {
        const actions = {
            createPage: 'Создать страницу',
            updatePage: 'Обновить страницу',
            queryDatabase: 'Запрос к базе',
            createDatabase: 'Создать базу',
            getBlock: 'Получить блок',
            appendBlock: 'Добавить контент'
        };
        
        const systemPrompt = `Действие в Notion.

ДЕЙСТВИЕ: ${actions[action] || action}
ПАРАМЕТРЫ: ${JSON.stringify(params)}

ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ:
- Создание заметок из чата
- Синхронизация задач
- Ведение базы знаний
- Трекинг проектов

ФОРМАТ: Notion API blocks`;

        return { systemPrompt, userPrompt: `Notion: ${action}`, integration: { service: 'notion', action, params } };
    },
    
    async slackAction(action, params) {
        const actions = {
            sendMessage: 'Отправить сообщение',
            getChannel: 'Информация о канале',
            listChannels: 'Список каналов',
            uploadFile: 'Загрузить файл',
            scheduleMessage: 'Запланировать сообщение'
        };
        
        const systemPrompt = `Действие в Slack.

ДЕЙСТВИЕ: ${actions[action] || action}
ПАРАМЕТРЫ: ${JSON.stringify(params)}

ПРИМЕРЫ:
- Уведомления из системы
- Summary в канал
- Бот для команды
- Интеграция с CI/CD

ФОРМАТ: Slack Block Kit`;

        return { systemPrompt, userPrompt: `Slack: ${action}`, integration: { service: 'slack', action, params } };
    },
    
    async githubAction(action, params) {
        const actions = {
            createRepo: 'Создать репозиторий',
            createIssue: 'Создать issue',
            createPR: 'Создать pull request',
            getRepo: 'Информация о репо',
            listRepos: 'Список репозиториев',
            getFile: 'Получить файл',
            updateFile: 'Обновить файл'
        };
        
        const systemPrompt = `Действие в GitHub.

ДЕЙСТВИЕ: ${actions[action] || action}
ПАРАМЕТРЫ: ${JSON.stringify(params)}

ПРИМЕРЫ:
- Автоматическое создание issue
- Code review ассистент
- Генерация документации
- CI/CD интеграции

ФОРМАТ: GitHub API v3`;

        return { systemPrompt, userPrompt: `GitHub: ${action}`, integration: { service: 'github', action, params } };
    },
    
    async googleAction(service, action, params) {
        const services = {
            drive: 'Google Drive',
            docs: 'Google Docs',
            sheets: 'Google Sheets',
            calendar: 'Google Calendar',
            gmail: 'Gmail',
            contacts: 'Google Contacts'
        };
        
        const systemPrompt = `Действие в Google ${services[service] || service}.

СЕРВИС: ${services[service] || service}
ДЕЙСТВИЕ: ${action}
ПАРАМЕТРЫ: ${JSON.stringify(params)}

ПРИМЕРЫ:
- Создание документов
- Анализ таблиц
- Планирование встреч
- Управление почтой

ФОРМАТ: Google API`;

        return { 
            systemPrompt, 
            userPrompt: `Google ${service}: ${action}`, 
            integration: { service: `google-${service}`, action, params } 
        };
    },
    
    async createWebhook(url, events, secret) {
        const systemPrompt = `Настройка webhook.

URL: ${url}
СОБЫТИЯ: ${events.join(', ')}
СЕКРЕТ: [скрыт]

ТРЕБОВАНИЯ:
- HMAC подпись
- Retry логика
- Timeout обработка
- Логирование
- Безопасность (HTTPS, secret validation)

ПРИМЕРЫ СОБЫТИЙ:
- message.created
- user.updated
- task.completed
- payment.received`;

        return { systemPrompt, userPrompt: 'Создай webhook', webhook: { url, events, secret } };
    },
    
    async apiRequest(method, url, headers, body) {
        const systemPrompt = `HTTP запрос к API.

МЕТОД: ${method}
URL: ${url}
HEADERS: ${JSON.stringify(headers)}
BODY: ${JSON.stringify(body)}

ТРЕБОВАНИЯ:
- Обработка ошибок
- Retry с exponential backoff
- Rate limiting
- Timeout
- Логирование
- Парсинг ответа

ФОРМАТ ОТВЕТА:
- Status code
- Headers
- Body (parsed)
- Error (если есть)`;

        return { systemPrompt, userPrompt: `${method} ${url}`, apiRequest: { method, url, headers, body } };
    },
    
    async createAutomation(trigger, actions) {
        const systemPrompt = `Создай автоматизацию.

ТРИГГЕР: ${JSON.stringify(trigger)}
ДЕЙСТВИЯ:
${actions.map((a, i) => `${i + 1}. ${JSON.stringify(a)}`).join('\n')}

ПРИМЕРЫ:
- При новом email → создать задачу
- При коммите → запустить тесты
- При продаже → отправить уведомление
- По расписанию → сделать бэкап

ТРЕБОВАНИЯ:
- Обработка ошибок
- Логирование
- Idempotency
- Monitoring`;

        return { systemPrompt, userPrompt: 'Автоматизация', automation: { trigger, actions } };
    },
    
    async syncData(source, destination, mapping) {
        const systemPrompt = `Синхронизация данных.

ИСТОЧНИК: ${JSON.stringify(source)}
НАЗНАЧЕНИЕ: ${JSON.stringify(destination)}
МАППИНГ: ${JSON.stringify(mapping)}

ТРЕБОВАНИЯ:
- Конфликт resolution
- Incremental sync
- Validation
- Rollback при ошибках
- Логирование изменений

СТРАТЕГИИ:
- Push (source → dest)
- Pull (dest ← source)
- Bidirectional (оба направления)`;

        return { systemPrompt, userPrompt: 'Синхронизация', sync: { source, destination, mapping } };
    },
    
    async customGPT(config) {
        const systemPrompt = `Создай Custom GPT.

КОНФИГУРАЦИЯ:
${JSON.stringify(config, null, 2)}

КОМПОНЕНТЫ:
1. ИНСТРУКЦИИ: Поведение, стиль, роль
2. ЗНАНИЯ: Загруженные файлы, база знаний
3. ВОЗМОЖНОСТИ:
   - Web browsing
   - Code interpreter
   - Image generation
   - Custom actions
4. STARTERS: Предложенные вопросы

ФОРМАТ: JSON конфигурация для GPT Builder`;

        return { systemPrompt, userPrompt: 'Создай Custom GPT', customGPT: config };
    }
};
