import { Router } from 'express';
import { geminiService } from '../services/gemini';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Middleware de autenticação para todas as rotas de chat
router.use(authMiddleware);

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

interface ChatRequest extends AuthRequest {
  body: {
    message: string;
    history?: ChatMessage[];
  };
}

// Endpoint para enviar mensagem e receber resposta do Gemini
router.post('/message', async (req: ChatRequest, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    // Chama o serviço Gemini
    const result = await geminiService.chat(message, history);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json({
      role: 'model',
      content: result.response,
    });
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process chat message' });
  }
});

export default router;
