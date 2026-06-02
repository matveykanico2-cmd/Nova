// Storage Utility — localStorage wrapper

const Storage = {
    prefix: 'nova_ai_',
    
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(this.prefix + key);
            return item ? JSON.parse(item) : defaultValue;
        } catch {
            return defaultValue;
        }
    },
    
    set(key, value) {
        try {
            localStorage.setItem(this.prefix + key, JSON.stringify(value));
        } catch (e) {
            console.error('Storage error:', e);
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(this.prefix + key);
        } catch (e) {
            console.error('Storage error:', e);
        }
    },
    
    clear() {
        try {
            Object.keys(localStorage)
                .filter(k => k.startsWith(this.prefix))
                .forEach(k => localStorage.removeItem(k));
        } catch (e) {
            console.error('Storage error:', e);
        }
    },
    
    // Chat history
    getChats() {
        return this.get('chats', []);
    },
    
    saveChat(chat) {
        const chats = this.getChats();
        const index = chats.findIndex(c => c.id === chat.id);
        if (index >= 0) {
            chats[index] = chat;
        } else {
            chats.unshift(chat);
        }
        // Limit to 50 chats
        if (chats.length > 50) chats.pop();
        this.set('chats', chats);
    },
    
    deleteChat(id) {
        const chats = this.getChats().filter(c => c.id !== id);
        this.set('chats', chats);
    },
    
    // Settings
    getSettings() {
        return this.get('settings', {
            theme: 'dark',
            language: 'ru',
            searchEnabled: false,
            codeExecutionEnabled: false,
            reasoningEnabled: true
        });
    },
    
    saveSettings(settings) {
        this.set('settings', settings);
    },
    
    // API Keys
    getApiKey(provider) {
        return this.get(`api_key_${provider}`, '');
    },
    
    setApiKey(provider, key) {
        this.set(`api_key_${provider}`, key);
    }
};
