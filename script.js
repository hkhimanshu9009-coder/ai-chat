const chatHistoryList = document.getElementById('chat-history-list');
const chatMessages = document.getElementById('chat-messages');
const chatContainer = document.getElementById('chat-container');
const welcomeScreen = document.getElementById('welcome-screen');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const sidebar = document.getElementById('sidebar');
const sidebarClose = document.getElementById('sidebar-close');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const desktopSidebarToggle = document.getElementById('desktop-sidebar-toggle');
const newChatBtn = document.getElementById('new-chat-btn');
const typingIndicator = document.getElementById('typing-indicator');
const themeToggle = document.getElementById('theme-toggle');

let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
let currentChatId = null;
let isDarkMode = localStorage.getItem('theme') !== 'light';

// Initialize
function init() {
    // Set initial theme
    if (!isDarkMode) {
        document.body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="ph ph-sun"></i>';
    }

    renderHistory();

    // Auto-resize textarea
    userInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        sendBtn.disabled = this.value.trim() === '';
    });

    // Enter key to send
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });

    sendBtn.addEventListener('click', handleSend);
    newChatBtn.addEventListener('click', startNewChat);

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Desktop sidebar toggle
    desktopSidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    // Mobile Sidebar
    mobileMenuBtn.addEventListener('click', () => sidebar.classList.add('open'));
    sidebarClose.addEventListener('click', () => sidebar.classList.remove('open'));

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');

    // Update icon
    if (isDarkMode) {
        themeToggle.innerHTML = '<i class="ph ph-moon"></i>';
    } else {
        themeToggle.innerHTML = '<i class="ph ph-sun"></i>';
    }
}

function renderHistory() {
    chatHistoryList.innerHTML = '';
    chatHistory.forEach(chat => {
        const li = document.createElement('li');
        li.className = 'history-item';

        const textSpan = document.createElement('span');
        textSpan.className = 'history-item-text';
        textSpan.textContent = chat.title;
        textSpan.onclick = () => loadChat(chat.id);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-chat-btn';
        deleteBtn.innerHTML = '<i class="ph ph-trash"></i>';
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            deleteChat(chat.id);
        };

        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        chatHistoryList.appendChild(li);
    });
}

function deleteChat(id) {
    if (confirm('Delete this chat?')) {
        chatHistory = chatHistory.filter(c => c.id !== id);
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        renderHistory();

        // If current chat was deleted, start new
        if (currentChatId === id) {
            startNewChat();
        }
    }
}

function startNewChat() {
    currentChatId = null;
    chatMessages.innerHTML = '';
    welcomeScreen.style.display = 'flex';
    chatContainer.classList.add('hidden');
    userInput.value = '';
    userInput.style.height = 'auto';
    if (window.innerWidth <= 768) sidebar.classList.remove('open');
}

function loadChat(id) {
    const chat = chatHistory.find(c => c.id === id);
    if (!chat) return;

    currentChatId = id;
    welcomeScreen.style.display = 'none';
    chatContainer.classList.remove('hidden');
    chatMessages.innerHTML = '';

    chat.messages.forEach(msg => appendMessage(msg.role, msg.content, false));
    if (window.innerWidth <= 768) sidebar.classList.remove('open');
}

function appendMessage(role, content, save = true) {
    const div = document.createElement('div');
    div.className = `message ${role}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    if (role === 'ai') {
        // Parse Markdown
        contentDiv.innerHTML = marked.parse(content);
    } else {
        contentDiv.textContent = content;
    }

    div.appendChild(contentDiv);
    chatMessages.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    if (save && currentChatId) {
        const chat = chatHistory.find(c => c.id === currentChatId);
        chat.messages.push({ role, content });
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }
}

async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    // UI Updates
    userInput.value = '';
    userInput.style.height = 'auto';
    sendBtn.disabled = true;
    welcomeScreen.style.display = 'none';
    chatContainer.classList.remove('hidden');

    // Create new chat if needed
    if (!currentChatId) {
        currentChatId = Date.now();
        const newChat = {
            id: currentChatId,
            title: text.substring(0, 30) + (text.length > 30 ? '...' : ''),
            messages: []
        };
        chatHistory.unshift(newChat);
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        renderHistory();
    }

    appendMessage('user', text);

    // Show Typing Indicator
    typingIndicator.classList.remove('hidden');
    chatContainer.appendChild(typingIndicator);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    try {
        const response = await callGeminiAPI(text);
        typingIndicator.classList.add('hidden');
        appendMessage('ai', response);
    } catch (error) {
        typingIndicator.classList.add('hidden');
        appendMessage('ai', "Sorry, something went wrong. Please check your API key.");
        console.error(error);
    }
}

async function callGeminiAPI(userMessage) {
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: userMessage })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to get response');
        }

        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error("API Error:", error);
        return "Sorry, I encountered an error. Please try again later.";
    }
}

// Helper for suggestion cards
window.setInput = (text) => {
    userInput.value = text;
    userInput.focus();
    sendBtn.disabled = false;
    handleSend();
};

init();
