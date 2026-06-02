import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../config';

const genAI = new GoogleGenerativeAI(config.geminiApiKey);

export class GeminiService {
  async chat(message: string, conversationHistory: any[] = []) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

      const chat = model.startChat({
        history: conversationHistory.map((msg) => ({
          role: msg.role,
          parts: [{ text: msg.content }],
        })),
      });

      const result = await chat.sendMessage(message);
      const responseText = await result.response.text();

      return {
        success: true,
        response: responseText,
      };
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      return {
        success: false,
        error: error.message || 'Failed to get response from Gemini',
      };
    }
  }
}

export const geminiService = new GeminiService();
