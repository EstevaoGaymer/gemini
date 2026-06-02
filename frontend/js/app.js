/**
 * Gemini Chat - Aplicação Principal
 */

class GeminiChat {
  constructor() {
    this.currentUser = null;
    this.messageHistory = [];
    this.isLoading = false;

    this.initElements();
    this.attachEventListeners();
    this.init();
  }

  initElements() {
    // Pages
    this.loginPage = document.getElementById('login-page');
    this.loadingPage = document.getElementById('loading-page');
    this.chatPage = document.getElementById('chat-page');

    // Login
    this.loginBtn = document.getElementById('login-btn');

    // Chat
    this.messageInput = document.getElementById('message-input');
    this.sendBtn = document.getElementById('send-btn');
    this.logoutBtn = document.getElementById('logout-btn');
    this.messagesContainer = document.getElementById('messages-container');
    this.chatMessages = document.querySelector('.chat-messages');

    // User
    this.userName = document.getElementById('user-name');
    this.userEmail = document.getElementById('user-email');
    this.userAvatar = document.getElementById('user-avatar');
    this.welcomeName = document.getElementById('welcome-name');
  }

  attachEventListeners() {
    this.loginBtn.addEventListener('click', () => this.handleLogin());
    this.sendBtn.addEventListener('click', () => this.handleSendMessage());
    this.logoutBtn.addEventListener('click', () => this.handleLogout());
    this.messageInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
    this.messageInput.addEventListener('input', () => this.autoResizeTextarea());
  }

  async init() {
    try {
      this.showPage('loading');

      // Verificar token na URL
      const tokenFromUrl = api.getTokenFromUrl();
      if (tokenFromUrl) {
        api.setToken(tokenFromUrl);
        api.clearUrlParams();
      }

      // Verificar erro na URL
      if (api.getErrorFromUrl()) {
        throw new Error('Erro durante autenticação. Por favor, tente novamente.');
      }

      // Se tem token, carregar dados do usuário
      if (api.hasToken()) {
        await this.loadUserInfo();
        this.showPage('chat');
      } else {
        this.showPage('login');
      }
    } catch (error) {
      console.error('Init error:', error);
      this.showPage('login');
    }
  }

  async handleLogin() {
    try {
      this.loginBtn.disabled = true;
      const loginUrl = await api.getLoginUrl();
      window.location.href = loginUrl;
    } catch (error) {
      console.error('Login error:', error);
      alert('Erro ao iniciar login: ' + error.message);
      this.loginBtn.disabled = false;
    }
  }

  async loadUserInfo() {
    try {
      const user = await api.getUserInfo();
      this.currentUser = user;
      this.updateUserUI(user);
    } catch (error) {
      console.error('Error loading user info:', error);
      api.removeToken();
      throw error;
    }
  }

  updateUserUI(user) {
    this.userName.textContent = user.name;
    this.userEmail.textContent = user.email;
    this.userAvatar.src = user.picture;
    this.userAvatar.alt = user.name;
    this.welcomeName.textContent = `Bem-vindo, ${user.name.split(' ')[0]}!`;
  }

  handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.handleSendMessage();
    }
  }

  autoResizeTextarea() {
    this.messageInput.style.height = 'auto';
    const newHeight = Math.min(this.messageInput.scrollHeight, 150);
    this.messageInput.style.height = newHeight + 'px';
  }

  async handleSendMessage() {
    const message = this.messageInput.value.trim();

    if (!message || this.isLoading) {
      return;
    }

    try {
      this.isLoading = true;
      this.messageInput.value = '';
      this.messageInput.style.height = 'auto';
      this.sendBtn.disabled = true;

      // Limpar mensagem vazia
      this.clearEmptyState();

      // Adicionar mensagem do usuário
      this.addMessage('user', message);

      // Enviar para Gemini
      const response = await api.sendMessage(message, this.messageHistory);

      // Adicionar resposta do assistente
      this.addMessage('assistant', response.content);

      // Atualizar histórico
      this.messageHistory.push({ role: 'user', content: message });
      this.messageHistory.push({ role: 'model', content: response.content });
    } catch (error) {
      console.error('Send message error:', error);
      this.addMessage('assistant', `Erro: ${error.message}`, true);
    } finally {
      this.isLoading = false;
      this.sendBtn.disabled = false;
      this.messageInput.focus();
      this.scrollToBottom();
    }
  }

  addMessage(role, content, isError = false) {
    // Remover estado vazio se existir
    const emptyState = this.messagesContainer.querySelector('.chat-empty');
    if (emptyState) {
      emptyState.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}${isError ? ' error' : ''}`;
    messageDiv.innerHTML = `<div class="message-content">${this.escapeHtml(content)}</div>`;

    this.messagesContainer.appendChild(messageDiv);
    this.scrollToBottom();
  }

  showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant';
    typingDiv.innerHTML = `
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    `;
    typingDiv.id = 'typing-indicator';
    this.messagesContainer.appendChild(typingDiv);
    this.scrollToBottom();
  }

  removeTypingIndicator() {
    const typing = document.getElementById('typing-indicator');
    if (typing) {
      typing.remove();
    }
  }

  clearEmptyState() {
    const emptyState = this.messagesContainer.querySelector('.chat-empty');
    if (emptyState) {
      emptyState.remove();
    }
  }

  scrollToBottom() {
    setTimeout(() => {
      this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }, 0);
  }

  async handleLogout() {
    if (confirm('Tem certeza que deseja sair?')) {
      try {
        await api.logout();
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
  }

  showPage(pageName) {
    this.loginPage.classList.add('hidden');
    this.loadingPage.classList.add('hidden');
    this.chatPage.classList.add('hidden');

    switch (pageName) {
      case 'login':
        this.loginPage.classList.remove('hidden');
        break;
      case 'loading':
        this.loadingPage.classList.remove('hidden');
        break;
      case 'chat':
        this.chatPage.classList.remove('hidden');
        this.messageInput.focus();
        break;
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.geminChat = new GeminiChat();
  });
} else {
  window.geminChat = new GeminiChat();
}
