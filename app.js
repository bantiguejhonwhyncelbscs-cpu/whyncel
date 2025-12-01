class Chatbox {
    constructor() {
        this.chatBox = document.querySelector('.chatbox-wrapper');
        this.toggleButton = document.querySelector('#chatbox-toggle');
        this.closeButton = document.querySelector('#chatbox-close-btn');
        this.sendButton = document.querySelector('#send-button');
        this.inputField = this.chatBox.querySelector('input');
        this.isOpen = false;

        this.botAvatar = "/static/images/bot.jpg"; // bot image only
    }

    init() {
        this.toggleButton.addEventListener('click', () => this.openChat());
        this.closeButton.addEventListener('click', () => this.closeChat());
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.inputField.addEventListener('keyup', e => {
            if (e.key === "Enter") this.sendMessage();
        });
    }

    openChat() {
        this.isOpen = true;
        this.chatBox.classList.add('show');
        this.toggleButton.classList.add('hide');
        this.closeButton.style.display = "flex";
    }

    closeChat() {
        this.isOpen = false;
        this.chatBox.classList.remove('show');
        this.toggleButton.classList.remove('hide');
        this.closeButton.style.display = "none";
    }

    sendMessage() {
        const text = this.inputField.value.trim();
        if (!text) return;

        this.addUserMessage(text);
        this.inputField.value = '';
        this.showBotTyping();

        fetch('http://localhost:5055/get', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ message: text })
        })
        .then(res => res.json())
        .then(data => {
            setTimeout(() => {
                this.removeTyping();
                this.addBotMessage(data.reply);
            }, 1000);
        })
        .catch(err => {
            console.error(err);
            this.removeTyping();
            this.addBotMessage("Server error. Please try again.");
        });
    }

    addUserMessage(text) {
        const box = this.chatBox.querySelector('.chatbox-messages');
        box.innerHTML += `
            <div class="message user anime-pop">
                <div class="bubble">${text}</div>
            </div>
        `;
        box.scrollTop = box.scrollHeight;
    }

    addBotMessage(text) {
        const box = this.chatBox.querySelector('.chatbox-messages');
        box.innerHTML += `
            <div class="message bot anime-pop">
                <img src="${this.botAvatar}" class="bot-avatar" alt="Bot">
                <div class="bubble">${text}</div>
            </div>
        `;
        box.scrollTop = box.scrollHeight;
    }

    showBotTyping() {
        const box = this.chatBox.querySelector('.chatbox-messages');
        box.innerHTML += `
            <div class="message bot" id="typingBubble">
                <img src="${this.botAvatar}" class="bot-avatar" alt="Bot">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        box.scrollTop = box.scrollHeight;
    }

    removeTyping() {
        const t = document.getElementById("typingBubble");
        if (t) t.remove();
    }
}

const chat = new Chatbox();
chat.init();
