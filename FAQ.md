# ❓ Perguntas Frequentes (FAQ)

## Autenticação e Google OAuth

**P: O que fazer se o login não funciona?**
R: Verifique:
1. Client ID e Client Secret corretos em `.env`
2. URLs de redirecionamento autorizadas no Google Cloud Console
3. Generative Language API ativada
4. Ports 3000 e 5000 abertas

**P: Posso usar múltiplas contas Google?**
R: Sim! O usuário faz logout e pode fazer login com outra conta.

**P: Onde os dados do usuário são armazenados?**
R: Apenas em memória durante a sessão. No localStorage há apenas o JWT. Sem banco de dados, nenhum histórico é mantido.

**P: Como resetar a autenticação?**
R: Limpe o localStorage no navegador:
```javascript
localStorage.removeItem('authToken');
// Recarregue a página
```

## Gemini e Chat

**P: Por que preciso fazer login no Google?**
R: A chave API do Gemini está protegida no backend. O login verifica que é um usuário autorizado.

**P: Tenho limite de requisições ao Gemini?**
R: Sim, depende do seu plano do Google. Veja no console do Google Cloud.

**P: Posso usar outro modelo do Gemini?**
R: Sim! Edite `backend/src/services/gemini.ts`:
```typescript
const model = genAI.getGenerativeModel({ 
  model: 'gemini-1.5-pro' // mude aqui
});
```

**P: As mensagens são salvas?**
R: Não por padrão. Ficam apenas na memória do navegador até você recarregar.

**P: Como adicionar histórico permanente?**
R: Você precisa adicionar um banco de dados:
1. Instale: `npm install mongodb` (ou PostgreSQL)
2. Crie um schema para armazenar mensagens
3. Salve após cada requisição

**P: Posso usar a API do Gemini sem backend?**
R: Não recomendado - sua chave API seria exposta no frontend. O backend protege as credenciais.

## Desenvolvimento

**P: Como adicionar um novo componente?**
R: Crie em `frontend/src/components/MeuComponente.tsx`:
```typescript
import React from 'react';

interface Props {
  titulo: string;
}

export const MeuComponente: React.FC<Props> = ({ titulo }) => {
  return <div>{titulo}</div>;
};
```

**P: Como chamar a API do backend?**
R: Use o serviço em `frontend/src/services/api.ts`:
```typescript
import { authService } from '../services/api';
const user = await authService.getUserInfo();
```

**P: Como adicionar um novo endpoint?**
R: 
1. Crie a rota em `backend/src/routes/nova-rota.ts`
2. Importe em `backend/src/index.ts`
3. Use: `app.use('/api/nova-rota', novaRotaRouter);`

**P: Posso usar CSS em vez de Tailwind?**
R: Sim! Edite `frontend/src/index.css` ou adicione seus próprios estilos.

**P: Como fazer debug?**
R: 
- Backend: `npm run dev` mostra logs
- Frontend: F12 → Console/Network
- Teste endpoints com `curl` ou Postman

**P: Onde está o banco de dados?**
R: Não há banco de dados no projeto. Será preciso adicionar se quiser persistência.

## Deployment e Produção

**P: Qual é o melhor serviço de hosting?**
R:
- **Backend**: Replit (fácil), Heroku (popular), Railway (moderno)
- **Frontend**: Vercel (recomendado), Netlify, AWS Amplify

**P: Preciso de um domínio?**
R: Não para testes. Mas sim para produção. Recomendo usar Vercel/Netlify com domínio customizado.

**P: Como funciona em HTTPS?**
R: A maioria dos serviços de hosting fornecem HTTPS gratuitamente. Ative na configuração.

**P: Posso rodar localmente com HTTPS?**
R: Sim, mas complexo. Use localhost com HTTP para desenvolvimento.

**P: Como manter as variáveis de ambiente seguras?**
R:
- Nunca faça commit do `.env`
- Use Secrets/Environment Variables no hosting
- Nunca compartilhe credenciais

**P: Posso fazer deploy sem usar GitHub?**
R: Sim! Replit e Netlify aceitam upload direto.

## Troubleshooting

**P: "Port already in use"**
R: Outra aplicação está usando a porta. Opções:
- Feche a outra aplicação
- Altere PORT em `backend/.env`
- Use `lsof -i :5000` (Mac/Linux) para ver qual app usa

**P: "CORS error"**
R: O backend recusou a requisição. Verifique:
- `FRONTEND_URL` em `backend/.env` corresponde sua URL
- Navegador mostra URL exata em erro

**P: "Cannot find module"**
R: Dependência não instalada. Execute:
```bash
npm install
```

**P: "ReferenceError: localStorage is not defined"**
R: localStorage não disponível (talvez SSR). Verifique se está em um componente do navegador.

**P: Minhas credenciais foram expostas. O que fazer?**
R:
1. Regenere no Google Cloud Console imediatamente
2. Revogue as antigas
3. Atualize em todas as instâncias

## Performance

**P: Posso otimizar o carregamento?**
R: Sim!
- Frontend: `npm run build` cria bundle otimizado
- Ative gzip no servidor
- Use CDN para assets estáticos

**P: Como monitorar performance?**
R:
- Frontend: Lighthouse (DevTools F12)
- Backend: Application Performance Monitoring (APM)

## Segurança Adicional

**P: Devo adicionar mais camadas de segurança?**
R: Recomendações para produção:
- Adicione rate limiting
- Implemente CAPTCHA
- Logs de auditoria
- Backup automático

**P: Como proteger contra ataques?**
R: O projeto já inclui:
- CSRF proteção (SameSite cookies)
- XSS proteção (React escapa)
- CORS configurado
- JWT com expiração

Adicione para produção:
- WAF (Web Application Firewall)
- DDoS protection
- Rate limiting

## Customização

**P: Como mudar as cores?**
R: Edite `frontend/tailwind.config.js`:
```javascript
theme: {
  colors: {
    primary: '#sua-cor',
    // ...
  }
}
```

**P: Como adicionar um novo idioma?**
R: Crie um arquivo de traduções e use i18n:
```bash
npm install i18next react-i18next
```

**P: Como adicionar autenticação social (GitHub, Discord)?**
R: Use Passport.js ou Auth0 como alternativa ao Google OAuth.

---

**Ainda tem dúvidas?**
1. Verifique os guias: `SETUP_GUIDE.md`, `ARCHITECTURE.md`
2. Veja a documentação oficial dos serviços
3. Pesquise no Stack Overflow
4. Abra uma issue no GitHub (se em repositório)
