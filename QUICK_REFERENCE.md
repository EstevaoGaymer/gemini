# 📖 Referência Rápida

## Instalação Rápida

```bash
# Windows (duplo clique)
setup.bat

# Mac/Linux
bash setup.sh
```

## Desenvolvimento

```bash
# Terminal 1: Backend
cd backend
npm run dev
# ✅ Escuta em http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm run dev
# ✅ Abre http://localhost:3000
```

## Estrutura de Pastas

```
backend/
├── src/
│   ├── index.ts           # Servidor
│   ├── config.ts          # Configurações
│   ├── middleware/auth.ts # JWT validation
│   ├── routes/
│   │   ├── auth.ts        # Login/logout
│   │   └── chat.ts        # Mensagens
│   └── services/
│       ├── auth.ts        # OAuth logic
│       └── gemini.ts      # Gemini API

frontend/
├── src/
│   ├── App.tsx            # Roteamento
│   ├── context/           # Context API
│   │   └── AuthContext.tsx
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   └── ChatPage.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Message.tsx
│   │   └── ChatInput.tsx
│   └── services/
│       └── api.ts         # Chamadas HTTP
├── index.html
├── main.tsx
└── App.tsx
```

## Variáveis de Ambiente

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
GOOGLE_CLIENT_ID=...apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=...
OAUTH_CALLBACK_URL=http://localhost:5000/api/auth/callback
GEMINI_API_KEY=...
JWT_SECRET=chave-super-secreta-aleatoria
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:5000/api
```

## Endpoints Principais

| Método | Endpoint | Autenticação | Descrição |
|--------|----------|--------------|-----------|
| GET | /api/auth/login | ❌ | Inicia OAuth |
| GET | /api/auth/callback | ❌ | Callback do Google |
| GET | /api/auth/me | ✅ JWT | Dados do usuário |
| POST | /api/auth/logout | ✅ JWT | Faz logout |
| POST | /api/chat/message | ✅ JWT | Envia ao Gemini |

## TypeScript Types Principais

```typescript
// User autenticado
interface User {
  id: string;
  email: string;
  name: string;
  picture: string;
}

// Mensagem do chat
interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

// Requisição com usuário
interface AuthRequest extends Request {
  user?: User;
}
```

## Componentes React Principais

```
<App>
  <AuthProvider>
    <Router>
      <LoginPage>        (sem autenticação)
      <ChatPage>         (autenticado)
        <Header/>
        <Message/>       (cada mensagem)
        <ChatInput/>
```

## Deploy Rápido

```bash
# Backend: Replit/Heroku
cd backend
npm run build
npm start

# Frontend: Vercel/Netlify
cd frontend
npm run build
# Fazer upload da pasta dist/
```

## Debugging

### Ver logs do backend
```bash
cd backend
npm run dev
```

### Ver logs do frontend
- Browser DevTools (F12)
- Console.log em qualquer componente
- Network tab para ver requisições

### Testar API manualmente
```bash
# Testar endpoint
curl http://localhost:5000/health

# Com token
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/auth/me
```

## Comandos Úteis

### Backend
```bash
npm run dev      # Desenvolvimento
npm run build    # Compilar TypeScript
npm run watch    # Watch mode
npm start        # Executar compilado
```

### Frontend
```bash
npm run dev      # Desenvolvimento
npm run build    # Build otimizado
npm run preview  # Preview do build
```

## Adicionar Dependências

### Backend
```bash
cd backend
npm install <package>
npm install -D <dev-package>
```

### Frontend
```bash
cd frontend
npm install <package>
npm install -D <dev-package>
```

## Limpar Cache

```bash
# Backend
cd backend
rm -rf node_modules dist
npm install

# Frontend
cd frontend
rm -rf node_modules .next dist
npm install
```

## Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| Porta em uso | Altere PORT em .env ou use outra porta |
| CORS Error | Verifique FRONTEND_URL e VITE_API_URL |
| Login não funciona | Confirme Google credentials em .env |
| Mensagens não enviam | Verifique GEMINI_API_KEY |
| Estilos não carregam | `npm run dev` reinicia o Vite |
| Módulo não encontrado | `npm install` novamente |

## URLs Importantes

- 🔗 [Google Cloud Console](https://console.cloud.google.com)
- 🔗 [Gemini API Docs](https://ai.google.dev)
- 🔗 [React Docs](https://react.dev)
- 🔗 [Express Docs](https://expressjs.com)
- 🔗 [Vite Docs](https://vitejs.dev)
- 🔗 [Tailwind CSS](https://tailwindcss.com)

---

**Precisando de mais ajuda? Veja os guias completos!**
