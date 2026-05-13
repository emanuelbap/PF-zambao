# 🔐 Configuração Auth0 - LEIA PRIMEIRO

## ✅ O que foi feito:
- Cache do Next.js foi limpo
- `.env.local` foi criado com AUTH0_SECRET válido
- Agora precisa **SUBSTITUIR** os valores SUBSTITUA-AQUI pelos seus

## 🔧 Como Configurar Auth0:

### 1. Criar Conta Auth0 (se não tiver)
- Acesse: https://auth0.com
- Crie uma conta gratuita
- Crie um novo Tenant

### 2. Criar Aplicação Auth0
- Dashboard → Applications → Create Application
- Nome: "Sistema de Cursos"
- Tipo: **Regular Web Application**
- Clique em "Create"

### 3. Copiar Credenciais
Na aba "Settings" da aplicação, copie:
- **Domain** → Para `AUTH0_ISSUER_BASE_URL` e `NEXT_PUBLIC_AUTH0_DOMAIN`
- **Client ID** → Para `AUTH0_CLIENT_ID` e `NEXT_PUBLIC_AUTH0_CLIENT_ID`
- **Client Secret** → Para `AUTH0_CLIENT_SECRET`

### 4. Configurar URLs no Auth0
Ainda na aba Settings, procure:

**Allowed Callback URLs:**
```
http://localhost:3000/api/auth/callback
```

**Allowed Logout URLs:**
```
http://localhost:3000
```

**Allowed Web Origins:**
```
http://localhost:3000
```

Salve tudo.

### 5. Editar `.env.local`
Abra o arquivo `.env.local` e substitua:
```env
AUTH0_ISSUER_BASE_URL='https://seu-dominio.auth0.com'  # Copie o Domain
AUTH0_CLIENT_ID='seu_client_id_aqui'                     # Copie o Client ID
AUTH0_CLIENT_SECRET='seu_client_secret_aqui'             # Copie o Client Secret

NEXT_PUBLIC_AUTH0_DOMAIN=seu-dominio.auth0.com           # Mesmo que acima
NEXT_PUBLIC_AUTH0_CLIENT_ID=seu_client_id_aqui           # Mesmo que acima
```

### 6. Configurar Roles no Auth0
Acesse: User Management → Roles → Create Role

Crie 2 roles:
1. **admin**
2. **user**

### 7. Atribuir Roles aos Users
- Crie um usuário com a role "admin"
- Crie outro com a role "user"
- Use para testar

### 8. Criar Action para Custom Claim
Na seção Actions → Library:
1. New Action
2. Trigger: **Login/Post Login**
3. Nome: "Add Custom Roles Claim"

Cole este código:
```javascript
exports.onExecutePostLogin = async (event, api) => {
  const namespace = 'https://courses-api/roles';
  const roles = event.authorization?.roles || [];
  api.idToken.setCustomClaim(namespace, roles);
  api.accessToken.setCustomClaim(namespace, roles);
};
```

Salve e faça deploy.

Na aba "Flows", adicione essa action ao fluxo de "Login".

## 🚀 Depois de Configurado:

```bash
# Reiniciar o servidor (Ctrl+C e depois rodar novamente)
npm run dev

# Acessar
http://localhost:3000
```

Deve aparecer a tela de login!

## ⚠️ Erros Comuns:

**"Invalid Callback URL"** → Verifique se a URL está exata no Auth0

**"Token inválido"** → Verifique se o custom claim foi configurado corretamente

**Roles não aparecem** → Verifique se a Action foi deployada e atribuída ao Flow

## 📞 Suporte
Qualquer dúvida, verificar a documentação oficial: https://auth0.com/docs
