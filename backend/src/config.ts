import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Google OAuth
  googleClientId: process.env.GOOGLE_CLIENT_ID || '',
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
  oauthCallbackUrl: process.env.OAUTH_CALLBACK_URL || 'http://localhost:5000/api/auth/callback',
  
  // Gemini API
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  
  // JWT
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  
  // Frontend
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  
  // Security
  isProduction: process.env.NODE_ENV === 'production',
};

// Validações
if (!config.googleClientId || !config.googleClientSecret) {
  console.warn('⚠️ Google OAuth credentials not configured');
}

if (!config.geminiApiKey) {
  console.warn('⚠️ Gemini API Key not configured');
}
