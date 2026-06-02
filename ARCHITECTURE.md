# 🔐 Arquitetura e Segurança

## Fluxo de Autenticação

```
┌─────────────┐                    ┌────────────────┐
│   Browser   │                    │ Google OAuth   │
└──────┬──────┘                    └────────────────┘
       │
       │ 1. Clica "Login Google"
       ├──────────────────────────────────────────────→
       │
       │ 2. Redireciona para Google
       │←──────────────────────────────────────────────┤
       │
       │ 3. Usuário faz login/autoriza
       │ (Abre console.cloud.google.com)
       │
       │ 4. Google redireciona com código
       │
       │ 5. Backend troca código por access_token
       │
       │ 6. Backend obtém dados do usuário
       │
       │ 7. Backend gera JWT e seta cookie
       │
       │ 8. Redireciona para /chat
       │
       └─────────────────────────→ Chat pronto!
```

## Fluxo de Chat

```
┌─────────────────────┐
│  React Frontend     │
└──────────┬──────────┘
           │
           │ POST /api/chat/message
           │ { message: "...", history: [...] }
           │
      ┌────▼─────────────────────┐
      │  Express Backend         │
      │ 1. Valida JWT            │
      │ 2. Prepara contexto      │
      │ 3. Envia para Gemini API │
      └────┬─────────────────────┘
           │
           │ HTTP para google.com
           │
      ┌────▼──────────────────────┐
      │ Google Generative AI API  │
      │ Processa com Gemini Pro   │
      └────┬──────────────────────┘
           │
           │ Resposta de IA
           │
      ┌────▼─────────────────────┐
      │  Express Backend         │
      │ Retorna resposta         │
      └────┬─────────────────────┘
           │
           │ Resposta JSON
           │
┌──────────▼──────────┐
│  React Frontend     │
│  Exibe mensagem IA  │
└─────────────────────┘
```

## Segurança Implementada

### 🔒 Autenticação
- ✅ Google OAuth 2.0 (padrão da indústria)
- ✅ JWT tokens com expiração de 30 dias
- ✅ Refresh tokens não implementado (utilizar localStorage com cuidado)
- ✅ CSRF proteção via SameSite cookies

### 🛡️ Comunicação
- ✅ HTTPS em produção
- ✅ CORS configurado por domínio
- ✅ Cookies HttpOnly (não acessíveis via JS)
- ✅ Cookies Secure (apenas em HTTPS)

### 🔑 Variáveis Sensíveis
- ✅ Google credentials em variáveis de ambiente
- ✅ API keys nunca expostos no frontend
- ✅ JWT_SECRET forte (32+ caracteres)
- ✅ Nenhuma credencial no git (.gitignore)

### 📡 API
- ✅ Autenticação em todas as rotas /chat
- ✅ Validação de entrada
- ✅ Error handling sem expor detalhes sensíveis
- ✅ Rate limiting pode ser adicionado

### 🖥️ Frontend
- ✅ Tokens armazenados em localStorage
- ✅ Nenhuma informação sensível em componentes
- ✅ XSS proteção via React (escape automático)
- ✅ Redirecionamento automático se desautenticado

## Melhorias de Segurança Recomendadas

1. **Rate Limiting**
   ```typescript
   // Adicionar express-rate-limit
   import rateLimit from 'express-rate-limit';
   ```

2. **HTTPS Enforcing**
   ```typescript
   app.use((req, res, next) => {
     if (process.env.NODE_ENV === 'production' && !req.secure) {
       return res.redirect('https://' + req.get('host') + req.url);
     }
     next();
   });
   ```

3. **Helmet.js**
   ```typescript
   import helmet from 'helmet';
   app.use(helmet());
   ```

4. **Content Security Policy**
   ```typescript
   app.use((req, res, next) => {
     res.setHeader('X-Content-Type-Options', 'nosniff');
     res.setHeader('X-Frame-Options', 'DENY');
     next();
   });
   ```

5. **Banco de Dados com Sessões**
   - Armazenar histórico de conversas
   - Auditoria de accesso
   - Recuperação de contexto

## Conformidade

- ✅ Suporta GDPR (dados podem ser deletados)
- ✅ Privacy-first (histórico em localStorage)
- ✅ OAuth 2.0 compliant
- ✅ Google Terms of Service compliant

## Testes de Segurança

Recomendações:

1. Testar JWT expirado
2. Testar requisições sem autenticação
3. Testar CORS com origem inválida
4. Testar injeção de SQL/NoSQL (n/a com API simples)
5. Testar XSS no chat
6. Testar manipulação de cookies

---

**Segurança é um processo contínuo!**
