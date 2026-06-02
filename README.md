# Gemini Chat - Acesso Seguro ao Gemini via Google OAuth

Uma aplicação web profissional e completa que permite acessar o Gemini do Google através de um site personalizado com autenticação segura via Google OAuth. Perfeito para usuários cuja empresa bloqueia o acesso direto ao Gemini.

## 🎯 Características

- ✅ **Autenticação Google OAuth 2.0** - Login seguro com sua conta Google
- ✅ **Integração Gemini Pro** - Acesso completo ao modelo Gemini do Google
- ✅ **Interface Responsiva** - Design profissional que funciona em desktop e mobile
- ✅ **Chat em Tempo Real** - Conversas instantâneas com o Gemini
- ✅ **Histórico de Conversas** - Mantenha contexto durante a conversa
- ✅ **Seguro** - Autenticação JWT com cookies seguros
- ✅ **Pronto para Deploy** - Configuração para produção

## 🏗️ Stack Tecnológico

**Frontend:**
- HTML semântico
- CSS moderno com variáveis
- JavaScript vanilla (sem frameworks!)

**Backend:**
- Node.js + Express
- TypeScript
- Autenticação Google OAuth 2.0
- Gemini API

## 📁 Estrutura do Projeto

```
chat/
├── backend/                 # Servidor Node.js + Express
│   ├── src/
│   │   ├── index.ts        # Entrada principal
│   │   ├── config.ts       # Configurações
│   │   ├── middleware/     # Middlewares
│   │   ├── routes/         # Rotas (Auth, Chat)
│   │   └── services/       # Serviços (Auth, Gemini)
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/               # Frontend HTML/CSS/JS
│   ├── index.html          # HTML principal
│   ├── css/
│   │   └── styles.css      # Estilos
│   ├── js/
│   │   ├── api.js          # Cliente API
│   │   └── app.js          # Lógica aplicação
│   ├── server.js           # Servidor Node.js
│   └── package.json
│
├── .github/                # Configurações GitHub
└── README.md               # Este arquivo
```

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn
- Conta Google ativa
- Chave API do Gemini

### 1. Configurar Google OAuth

1. Acesse [Google Cloud Console](https://console.cloud.google.com)
2. Crie um novo projeto
3. Vá para "APIs e Serviços" → "Credenciais"
4. Clique em "Criar Credenciais" → "ID do cliente OAuth 2.0"
5. Escolha "Aplicação Web"
6. Adicione como URIs de redirecionamento autorizados:
   - `http://localhost:5000/api/auth/callback` (desenvolvimento)
   - `http://localhost:3000` (frontend)

7. Copie o **Client ID** e **Client Secret**

### 2. Obter Chave API do Gemini

1. No Google Cloud Console, vá para "APIs e Serviços" → "Ativar APIs"
2. Procure por "Generative Language API" e ative-a
3. Vá para "Credenciais" e crie uma chave de API

### 3. Configurar Variáveis de Ambiente

**Backend** - Crie `backend/.env`:

```env
PORT=5000
NODE_ENV=development
GOOGLE_CLIENT_ID=seu_client_id_aqui.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=seu_client_secret_aqui
OAUTH_CALLBACK_URL=http://localhost:5000/api/auth/callback
GEMINI_API_KEY=sua_chave_api_gemini_aqui
JWT_SECRET=sua_chave_jwt_secretaaqui
FRONTEND_URL=http://localhost:3000
```

### 4. Instalar Dependências

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 5. Executar em Desenvolvimento

**Terminal 1 - Backend**:
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm run dev
```

Acesse `http://localhost:3000` no navegador!

## 📦 Deploy para Produção

### Backend (Replit, Heroku, Railway, etc.)

1. Build do TypeScript:
```bash
npm run build
```

2. Inicie com:
```bash
npm start
```

### Frontend (Estático)

1. Copiar arquivos HTML/CSS/JS para seu servidor web
2. Configurar rewrite para `index.html` em caso de 404
3. Ou usar Node.js como servidor

```bash
npm install
npm start
```

### Variáveis de Ambiente em Produção

Atualize no seu serviço de hosting:

```env
FRONTEND_URL=https://seu-dominio.com
GOOGLE_CLIENT_ID=seu_id_producao
GOOGLE_CLIENT_SECRET=seu_secret_producao
GEMINI_API_KEY=sua_chave_producao
JWT_SECRET=chave_secreta_forte_producao
NODE_ENV=production
```

## 🔐 Segurança

- **JWT com Expiração** - Tokens expiram em 30 dias
- **Cookies Seguros** - HttpOnly, Secure (em HTTPS)
- **CORS Configurado** - Apenas frontend autorizado
- **Credenciais Protegidas** - OAuth flow seguro
- **Variáveis de Ambiente** - Credenciais nunca no código

## 🛠️ Frontend: Sem React!

O frontend é **100% JavaScript vanilla**:
- ✅ Sem node_modules pesados
- ✅ Build instantâneo
- ✅ Bundle < 50KB
- ✅ Rápido e responsivo
- ✅ Fácil de customizar

Arquivos principais:
- `index.html` - Estrutura HTML
- `css/styles.css` - Estilos responsivos
- `js/api.js` - Cliente API
- `js/app.js` - Lógica da aplicação

## 📝 API Endpoints

### Autenticação

- `GET /api/auth/login` - Inicia fluxo de login
- `GET /api/auth/callback` - Callback do Google OAuth
- `GET /api/auth/me` - Obtém dados do usuário autenticado
- `POST /api/auth/logout` - Logout

### Chat

- `POST /api/chat/message` - Envia mensagem ao Gemini
  ```json
  {
    "message": "Olá Gemini!",
    "history": [
      { "role": "user", "content": "..." },
      { "role": "model", "content": "..." }
    ]
  }
  ```

## 🐛 Troubleshooting

### "Invalid Client ID"
- Verifique se o Client ID está correto
- Confirme que a URL de redirecionamento está autorizada

### "API Key not valid"
- Verifique se a Generative Language API está ativada
- Confirme que a chave API está correta

### CORS Errors
- Verifique se `FRONTEND_URL` está configurado corretamente no backend
- Confirme que o frontend está rodando na porta 3000

### Login não funciona
- Confirme que `OAUTH_CALLBACK_URL` corresponde à URL no Google Cloud Console
- Verifique o console do navegador para mais detalhes

## 📚 Documentação Completa

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Guia passo a passo
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Referência rápida
- [ARCHITECTURE.md](ARCHITECTURE.md) - Arquitetura e fluxos
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - Deploy em produção
- [FAQ.md](FAQ.md) - Perguntas frequentes
- [ROADMAP.md](ROADMAP.md) - Futuras melhorias

## 💡 Ideias para Melhorias

- [ ] Salvar histórico de conversas em banco de dados
- [ ] Suportar múltiplos modelos do Gemini
- [ ] Temas claro/escuro
- [ ] Exportar conversas
- [ ] Compartilhar conversas via URL
- [ ] Sistema de feedback
- [ ] Analytics

## 📄 Licença

Este projeto é fornecido como está para uso pessoal e educacional.

## ✨ Autor

Desenvolvido como solução profissional para acesso seguro ao Gemini em ambientes restritos.

---

**Pronto para começar? Execute os passos em "Início Rápido" acima!** 🚀
