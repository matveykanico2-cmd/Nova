// Formatter Utility — Text and code formatting

const Formatter = {
    // Format code blocks with syntax highlighting simulation
    formatCode(code, language = '') {
        const escaped = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        return `<pre><code class="language-${language}">${escaped}</code></pre>`;
    },
    
    // Format inline code
    formatInlineCode(code) {
        return `<code>${code}</code>`;
    },
    
    // Format bold text
    formatBold(text) {
        return `<strong>${text}</strong>`;
    },
    
    // Format lists
    formatList(items, ordered = false) {
        const tag = ordered ? 'ol' : 'ul';
        return `<${tag}>${items.map(i => `<li>${i}</li>`).join('')}</${tag}>`;
    },
    
    // Format tables
    formatTable(headers, rows) {
        let html = '<table><thead><tr>';
        headers.forEach(h => html += `<th>${h}</th>`);
        html += '</tr></thead><tbody>';
        rows.forEach(row => {
            html += '<tr>';
            row.forEach(cell => html += `<td>${cell}</td>`);
            html += '</tr>';
        });
        html += '</tbody></table>';
        return html;
    },
    
    // Parse markdown-like syntax
    parseMarkdown(text) {
        // Code blocks
        text = text.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
            return this.formatCode(code, lang || '');
        });
        
        // Inline code
        text = text.replace(/`([^`]+)`/g, (_, code) => {
            return this.formatInlineCode(code);
        });
        
        // Bold
        text = text.replace(/\*\*([^*]+)\*\*/g, (_, bold) => {
            return this.formatBold(bold);
        });
        
        // Lists
        text = text.replace(/^[\-\*]\s+(.+)$/gm, '<li>$1</li>');
        text = text.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
        
        // Line breaks
        text = text.replace(/\n/g, '<br>');
        
        return text;
    },
    
    // Format JSON
    formatJSON(obj) {
        try {
            return JSON.stringify(obj, null, 2);
        } catch {
            return String(obj);
        }
    },
    
    // Truncate text
    truncate(text, maxLength = 100) {
        if (text.length <= maxLength) return text;
        return text.slice(0, maxLength) + '...';
    },
    
    // Format timestamp
    formatTime(date) {
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        
        if (minutes < 1) return 'Только что';
        if (minutes < 60) return `${minutes} мин назад`;
        if (hours < 24) return `${hours} ч назад`;
        if (days < 7) return `${days} дн назад`;
        
        return date.toLocaleDateString('ru-RU');
    },
    
    // Group chats by time
    groupChatsByTime(chats) {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const yesterday = new Date(today - 86400000);
        
        const groups = {
            today: [],
            yesterday: [],
            previous: []
        };
        
        chats.forEach(chat => {
            const chatDate = new Date(chat.timestamp);
            if (chatDate >= today) {
                groups.today.push(chat);
            } else if (chatDate >= yesterday) {
                groups.yesterday.push(chat);
            } else {
                groups.previous.push(chat);
            }
        });
        
        return groups;
    }
};
