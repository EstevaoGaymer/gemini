# 🚀 Guia de Setup Passo a Passo

## Parte 1: Configuração do Google Cloud

### 1.1 Criar Projeto no Google Cloud Console

1. Acesse [Google Cloud Console](https://console.cloud.google.com)
2. Clique em "Selecionar um projeto" → "NOVO PROJETO"
3. Digite o nome: `Gemini Chat`
4. Clique em "Criar"
5. Aguarde a criação (pode levar alguns segundos)

### 1.2 Ativar APIs Necessárias

1. No console, vá para "APIs e Serviços" → "Biblioteca"
2. Procure por "Google+ API" e clique em "Ativar"
3. Procure por "Generative Language API" e clique em "Ativar"

### 1.3 Criar Credenciais OAuth 2.0

1. Vá para "APIs e Serviços" → "Credenciais"
2. Clique em "Criar credenciais" → "ID do cliente OAuth"
3. Se solicitado, configure a "Tela de consentimento OAuth":
   - Escolha "Externo"
   - Preencha o nome do aplicativo: `Gemini Chat`
   - Adicione seu email
   - Clique em "Salvar e continuar" nas próximas telas
   - Na seção "Escopos", pule (não precisa de escopos adicionais)
   - Clique em "Salvar e continuar" e depois "Voltar ao painel"

4. Novamente em "Credenciais", clique em "Criar credenciais" → "ID do cliente OAuth"
5. Escolha "Aplicação Web"
6. Nome: `Gemini Chat Web`
7. Em "URIs de redirecionamento autorizados", adicione:
   ```
   http://localhost:5000/api/auth/callback
   http://localhost:3000
   http://localhost:3000/chat
   ```
8. Clique em "Criar"
9. **SALVE o Client ID e Client Secret** em um arquivo seguro

### 1.4 Criar Chave de API para Gemini

1. Em "Credenciais", clique em "Criar credenciais" → "Chave de API"
2. **SALVE a chave de API** em um arquivo seguro

---

## Parte 2: Setup Local

### 2.1 Clonar/Baixar Projeto

```bash
# Se você clonou o repositório
cd chat

# Se você baixou os arquivos, navegue até a pasta
```

### 2.2 Configurar Backend

1. Entre na pasta backend:
   ```bash
   cd backend
   ```

2. Crie arquivo `.env` baseado em `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Abra `.env` e preencha com seus valores:
   ```env
   PORT=5000
   NODE_ENV=development
   GOOGLE_CLIENT_ID=seu_client_id_aqui.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=seu_client_secret_aqui
   OAUTH_CALLBACK_URL=http://localhost:5000/api/auth/callback
   GEMINI_API_KEY=sua_chave_api_gemini_aqui
   JWT_SECRET=sua_chave_jwt_secreta_muito_longa_e_aleatoria
   FRONTEND_URL=http://localhost:3000
   ```

4. Instale dependências:
   ```bash
   npm install
   ```

5. Teste o server:
   ```bash
   npm run dev
   ```
   
   Você deve ver:
   ```
   ✅ Server running on http://localhost:5000
   Environment: development
   ```

### 2.3 Configurar Frontend

1. Em outra aba do terminal, entre na pasta frontend:
   ```bash
   cd frontend
   ```

2. Crie arquivo `.env.local` baseado em `.env.local.example`:
   ```bash
   cp .env.local.example .env.local
   ```

3. Abra `.env.local` (geralmente não precisa alterar):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Instale dependências:
   ```bash
   npm install
   ```

5. Inicie a aplicação:
   ```bash
   npm run dev
   ```
   
   Você deve ver algo como:
   ```
   > Frontend está rodando em http://localhost:3000
   ```

---

## Parte 3: Testar Aplicação

1. Abra navegador em `http://localhost:3000`
2. Clique em "Conectar com Google"
3. Faça login com sua conta Google
4. Você será redirecionado para a página de chat
5. Digite uma mensagem e clique em "Enviar"

---

## 🎉 Pronto!

Sua aplicação Gemini Chat está rodando!

### Comandos Úteis

**Backend:**
```bash
cd backend
npm run dev      # Modo desenvolvimento (com hot reload)
npm run build    # Build para produção
npm run watch    # TypeScript watch
npm start        # Iniciar versão compilada
```

**Frontend:**
```bash
cd frontend
npm run dev      # Modo desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build
```

---

## 🚨 Troubleshooting

### Erro: "Invalid Client ID"
- Verifique se você copiou corretamente o Client ID
- Confirme que a URL está em `http://localhost:` (não `https`)
- Verifique se as URLs estão autorizadas no Google Cloud

### Erro: "API Key not valid"
- Verifique se a chave de API está correta
- Confirme que a Generative Language API está ativada

### Porta 3000 ou 5000 em uso
Se a porta está ocupada:
- Backend: altere `PORT` em `.env`
- Frontend: execute `npm run dev -- --port 3001`

### CORS Error
Se você vê erro de CORS:
- Backend: confirme que `FRONTEND_URL=http://localhost:3000` em `.env`
- Frontend: confirme que `VITE_API_URL=http://localhost:5000/api` em `.env.local`

---

## 📚 Documentação

- [Google OAuth Docs](https://developers.google.com/identity/protocols/oauth2)
- [Gemini API Docs](https://ai.google.dev)
- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)

## 💡 Próximos Passos

1. ✅ Aplicação rodando localmente
2. 📱 Testar em diferentes navegadores
3. 🔧 Customizar aparência (veja `frontend/tailwind.config.js`)
4. 🌐 Fazer deploy em produção
5. 💾 Adicionar banco de dados para histórico

---

**Sucesso! 🎊**
