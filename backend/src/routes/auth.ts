import { Router } from 'express';
import { authService } from '../services/auth';
import { config } from '../config';
import { AuthRequest } from '../middleware/auth';

const router = Router();

// Inicia o fluxo de autenticação Google
router.get('/login', (req, res) => {
  const authUrl = authService.getAuthUrl();
  res.json({ authUrl });
});

// Callback do Google OAuth
router.get('/callback', async (req, res) => {
  try {
    const { code } = req.query;

    if (!code) {
      return res.status(400).json({ error: 'No authorization code provided' });
    }

    // Troca o código por um token
    const tokens = await authService.exchangeCodeForToken(code as string);

    // Obtém as informações do usuário
    const user = await authService.getUserInfo(tokens.access_token!);

    // Gera um JWT
    const jwt = authService.generateJWT(user);

    // Define o cookie com o token
    res.cookie('accessToken', jwt, {
      httpOnly: true,
      secure: config.isProduction,
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 dias
    });

    // Redireciona para o frontend
    res.redirect(`${config.frontendUrl}?token=${jwt}`);
  } catch (error) {
    console.error('Auth callback error:', error);
    res.redirect(`${config.frontendUrl}?error=auth_failed`);
  }
});

// Valida o token e retorna dados do usuário
router.get('/me', (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    res.json(req.user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get user info' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('accessToken');
  res.json({ message: 'Logged out successfully' });
});

export default router;
