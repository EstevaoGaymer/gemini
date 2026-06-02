import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export interface AuthLoginResponse {
  authUrl: string;
}

export interface UserInfo {
  id: string;
  email: string;
  name: string;
  picture: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export class AuthService {
  async getLoginUrl(): Promise<string> {
    const response = await api.get<AuthLoginResponse>('/auth/login');
    return response.data.authUrl;
  }

  async getUserInfo(): Promise<UserInfo> {
    const response = await api.get<UserInfo>('/auth/me');
    return response.data;
  }

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  }

  getTokenFromUrl(): string | null {
    const params = new URLSearchParams(window.location.search);
    return params.get('token');
  }

  setToken(token: string): void {
    localStorage.setItem('authToken', token);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  removeToken(): void {
    localStorage.removeItem('authToken');
  }
}

export class ChatService {
  async sendMessage(message: string, history: ChatMessage[]): Promise<ChatMessage> {
    const token = new AuthService().getToken();
    const response = await api.post<ChatMessage>('/chat/message', {
      message,
      history,
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  }
}

export const authService = new AuthService();
export const chatService = new ChatService();
