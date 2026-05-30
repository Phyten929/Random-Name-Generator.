// Username Generator Logic
class UsernameGenerator {
    constructor() {
        this.adjectives = [
            'Shadow', 'Swift', 'Mystic', 'Dark', 'Silver', 'Golden', 'Thunder', 'Inferno',
            'Cosmic', 'Phoenix', 'Dragon', 'Phantom', 'Rogue', 'Venom', 'Storm', 'Titan',
            'Ultra', 'Cyber', 'Apex', 'Rebel', 'Ancient', 'Eternal', 'Void', 'Frost',
            'Plasma', 'Quantum', 'Sonic', 'Arctic', 'Blazing', 'Stellar', 'Radiant', 'Noble'
        ];

        this.nouns = [
            'Warrior', 'Knight', 'Hunter', 'Mage', 'Assassin', 'Ranger', 'Paladin', 'Warlock',
            'Shadow', 'Phoenix', 'Dragon', 'Wolf', 'Eagle', 'Tiger', 'Serpent', 'Lion',
            'Ninja', 'Samurai', 'Monk', 'Templar', 'Reaper', 'Spectre', 'Ghost', 'Demon',
            'Angel', 'Sage', 'Seeker', 'Wanderer', 'Rogue', 'Outlaw', 'Legend', 'Myth'
        ];

        this.prefixes = ['X', 'Z', 'V', 'K', 'N', 'T', 'J', 'Q'];
        this.history = JSON.parse(localStorage.getItem('usernameHistory')) || [];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadHistory();
        this.generateUsername();
    }

    setupEventListeners() {
        document.getElementById('generateBtn').addEventListener('click', () => this.generateUsername());
        document.getElementById('refreshBtn').addEventListener('click', () => this.generateUsername());
        document.getElementById('copyBtn').addEventListener('click', () => this.copyToClipboard());
        document.getElementById('clearHistoryBtn').addEventListener('click', () => this.clearHistory());
        document.getElementById('historyList').addEventListener('click', (e) => this.useFromHistory(e));
    }

    generateUsername() {
        const includeNumbers = document.getElementById('numbersCheck').checked;
        const includeSpecial = document.getElementById('specialCheck').checked;
        const length = parseInt(document.getElementById('lengthInput').value);

        let username = '';
        const method = Math.floor(Math.random() * 3);

        if (method === 0) {
            // Adjective + Noun + Optional suffix
            username = this.adjectives[Math.floor(Math.random() * this.adjectives.length)] +
                      this.nouns[Math.floor(Math.random() * this.nouns.length)];
        } else if (method === 1) {
            // Prefix + Noun
            username = this.prefixes[Math.floor(Math.random() * this.prefixes.length)] +
                      this.nouns[Math.floor(Math.random() * this.nouns.length)];
        } else {
            // Random characters with words
            username = this.adjectives[Math.floor(Math.random() * this.adjectives.length)].slice(0, 4) +
                      this.nouns[Math.floor(Math.random() * this.nouns.length)].slice(0, 4);
        }

        // Add numbers if enabled
        if (includeNumbers) {
            const numCount = Math.floor(Math.random() * 3) + 1;
            for (let i = 0; i < numCount; i++) {
                const randomNum = Math.floor(Math.random() * 10);
                const randomPos = Math.floor(Math.random() * username.length);
                username = username.slice(0, randomPos) + randomNum + username.slice(randomPos);
            }
        }

        // Add special characters if enabled
        if (includeSpecial) {
            const specials = ['_', '-', '!', '#', '$'];
            const randomSpecial = specials[Math.floor(Math.random() * specials.length)];
            username += randomSpecial;
        }

        // Trim to length
        username = username.slice(0, length);

        // Ensure minimum length
        while (username.length < 3) {
            username += Math.floor(Math.random() * 10);
        }

        document.getElementById('usernameInput').value = username;
        this.addToHistory(username);
    }

    addToHistory(username) {
        if (!this.history.includes(username)) {
            this.history.unshift(username);
            if (this.history.length > 10) {
                this.history.pop();
            }
            localStorage.setItem('usernameHistory', JSON.stringify(this.history));
            this.loadHistory();
        }
    }

    loadHistory() {
        const historyList = document.getElementById('historyList');
        historyList.innerHTML = '';
        this.history.forEach(username => {
            const li = document.createElement('li');
            li.textContent = username;
            historyList.appendChild(li);
        });
    }

    clearHistory() {
        if (confirm('Are you sure you want to clear all history?')) {
            this.history = [];
            localStorage.setItem('usernameHistory', JSON.stringify(this.history));
            this.loadHistory();
        }
    }

    useFromHistory(e) {
        if (e.target.tagName === 'LI') {
            document.getElementById('usernameInput').value = e.target.textContent;
        }
    }

    copyToClipboard() {
        const username = document.getElementById('usernameInput').value;
        if (username) {
            navigator.clipboard.writeText(username).then(() => {
                const btn = document.getElementById('copyBtn');
                const originalText = btn.textContent;
                btn.textContent = '✓ Copied!';
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2000);
            });
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    new UsernameGenerator();
});