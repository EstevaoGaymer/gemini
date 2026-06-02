# Gemini Chat Backend

Backend profissional em Node.js + TypeScript + Express para integração com Google Gemini.

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Configuração

Copie `.env.example` para `.env` e preencha as variáveis:

```bash
cp .env.example .env
```

Edite `.env` com suas credenciais do Google e chave API do Gemini.

## API

### Auth
- `GET /api/auth/login` - Inicia autenticação
- `GET /api/auth/callback` - Callback Google OAuth
- `GET /api/auth/me` - Dados do usuário
- `POST /api/auth/logout` - Logout

### Chat
- `POST /api/chat/message` - Envia mensagem ao Gemini

## Estrutura

```
src/
├── config.ts          # Configurações
├── index.ts           # Servidor
├── middleware/
│   └── auth.ts        # JWT middleware
├── routes/
│   ├── auth.ts        # Rotas de autenticação
│   └── chat.ts        # Rotas de chat
└── services/
    ├── auth.ts        # Serviço de autenticação
    └── gemini.ts      # Serviço Gemini
```
