/**
 * API Service - Comunicação com o Backend
 */

const API_BASE_URL = localStorage.getItem('apiUrl') || 'http://localhost:5000/api';

class APIClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include',
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.logout();
          throw new Error('Não autorizado. Por favor, faça login novamente.');
        }
        const error = await response.json().catch(() => ({ error: 'Erro desconhecido' }));
        throw new Error(error.error || `Erro HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // ===== AUTENTICAÇÃO =====

  async getLoginUrl() {
    const response = await this.request('/auth/login');
    return response.authUrl;
  }

  async getUserInfo() {
    return await this.request('/auth/me');
  }

  async logout() {
    try {
      await this.request('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    }
    this.removeToken();
    window.location.href = '/';
  }

  // ===== CHAT =====

  async sendMessage(message, history = []) {
    return await this.request('/chat/message', {
      method: 'POST',
      body: JSON.stringify({
        message,
        history,
      }),
    });
  }

  // ===== TOKEN MANAGEMENT =====

  setToken(token) {
    localStorage.setItem('authToken', token);
  }

  getToken() {
    return localStorage.getItem('authToken');
  }

  removeToken() {
    localStorage.removeItem('authToken');
  }

  hasToken() {
    return !!this.getToken();
  }

  // ===== URL PARAMS =====

  getTokenFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('token');
  }

  getErrorFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('error');
  }

  clearUrlParams() {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}

// Criar instância global
const api = new APIClient();
