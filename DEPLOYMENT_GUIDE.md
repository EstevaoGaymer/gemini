# 🌐 Guia de Deployment para Produção

## Opção 1: Deploy Backend (Replit)

### 1. Criar conta no Replit
- Acesse [replit.com](https://replit.com)
- Clique em "Sign Up"
- Faça login com GitHub ou email

### 2. Criar Repl
- Clique em "Create" → "+ New Repl"
- Escolha "Node.js"
- Nome: `gemini-chat-backend`
- Clique em "Create Repl"

### 3. Upload do código
- Delete o `index.js` padrão
- Na aba "Files", clique em "Upload folder"
- Selecione a pasta `backend` inteira
- Clique em "Upload"

### 4. Configurar variáveis de ambiente
- Clique na guia "Secrets" (ícone de cadeado)
- Adicione todas as variáveis do `.env`:
  ```
  PORT=3000
  NODE_ENV=production
  GOOGLE_CLIENT_ID=seu_id
  GOOGLE_CLIENT_SECRET=seu_secret
  OAUTH_CALLBACK_URL=https://seu_repl.replit.dev/api/auth/callback
  GEMINI_API_KEY=sua_chave
  JWT_SECRET=chave_muito_secreta
  FRONTEND_URL=https://seu_dominio_frontend.com
  ```

### 5. Configurar comando de start
- Clique em ".replit" (arquivo de configuração)
- Altere para:
  ```
  run = "npm install && npm run build && npm start"
  ```

### 6. Clicar em "Run"
- Seu backend estará em: `https://seu_repl.replit.dev`

---

## Opção 2: Deploy Backend (Heroku)

### 1. Criar conta Heroku
- Acesse [heroku.com](https://www.heroku.com)
- Clique em "Sign up"

### 2. Instalar Heroku CLI
```bash
# Windows/Mac/Linux
npm install -g heroku

# Fazer login
heroku login
```

### 3. Deploy
```bash
cd backend

# Criar app no Heroku
heroku create seu-app-gemini-chat

# Adicionar variáveis de ambiente
heroku config:set GOOGLE_CLIENT_ID=seu_id
heroku config:set GOOGLE_CLIENT_SECRET=seu_secret
heroku config:set GEMINI_API_KEY=sua_chave
heroku config:set JWT_SECRET=chave_secreta
heroku config:set FRONTEND_URL=https://seu-frontend.com
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

Seu backend estará em: `https://seu-app-gemini-chat.herokuapp.com`

---

## Opção 3: Deploy Frontend (Vercel)

### 1. Criar conta Vercel
- Acesse [vercel.com](https://vercel.com)
- Clique em "Sign Up"
- Conecte sua conta GitHub

### 2. Deploy via Git
- Clique em "Add New..." → "Project"
- Selecione seu repositório
- Configure:
  - **Framework**: Vite
  - **Root Directory**: `frontend`
  - **Build Command**: `npm run build`
  - **Output Directory**: `dist`

### 3. Variáveis de Ambiente
- Na seção "Environment Variables", adicione:
  ```
  VITE_API_URL=https://seu-backend.herokuapp.com/api
  ```

### 4. Clique em "Deploy"
Seu frontend estará em: `https://seu-projeto.vercel.app`

---

## Opção 4: Deploy Frontend (Netlify)

### 1. Criar conta Netlify
- Acesse [netlify.com](https://www.netlify.com)
- Clique em "Sign Up"

### 2. Deploy via Drag & Drop
- Build localmente:
  ```bash
  cd frontend
  npm run build
  ```

- Arraste a pasta `dist` para o Netlify

### 3. Configurar Variáveis
- Site settings → Build & Deploy → Environment
- Adicione: `VITE_API_URL=https://seu-backend.com/api`

Seu frontend estará em: `https://seu-projeto.netlify.app`

---

## Atualizar Google OAuth URLs

Após fazer deploy, você precisa atualizar as URLs no Google Cloud Console:

1. Acesse [Google Cloud Console](https://console.cloud.google.com)
2. Vá para "APIs e Serviços" → "Credenciais"
3. Clique em seu OAuth 2.0 Client ID
4. Em "URIs de redirecionamento autorizados", adicione:
   ```
   https://seu-backend.herokuapp.com/api/auth/callback
   https://seu-frontend.vercel.app
   https://seu-frontend.vercel.app/chat
   ```
5. Clique em "Salvar"

---

## Monitoramento em Produção

### Logs Backend
- **Replit**: Veja em tempo real na console
- **Heroku**: `heroku logs --tail`

### Status Frontend
- **Vercel**: Painel de Analytics
- **Netlify**: Site overview

---

## Segurança em Produção

✅ Certifique-se de:
- [ ] HTTPS em ambas as URLs
- [ ] JWT_SECRET é uma string aleatória e forte
- [ ] Variáveis de ambiente nunca no código
- [ ] CORS configurado apenas para seu domínio
- [ ] Cookies seguros (HttpOnly, Secure, SameSite)

---

## Domínio Personalizado

### Vercel
- Vá para "Settings" → "Domains"
- Adicione seu domínio
- Siga as instruções de configuração DNS

### Netlify
- Vá para "Site settings" → "Domain management"
- Clique em "Add custom domain"
- Siga as instruções de DNS

---

**Pronto para produção!** 🎉
