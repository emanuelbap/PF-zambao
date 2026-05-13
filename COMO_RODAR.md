# 🚀 Por favor guarde isso aqui!

Este é o arquivo de configuração para iniciar o frontend Next.js. 
Siga os passos abaixo para colocar ele funcionar e testá-lo.

---

## ⚡ 3 Passos para Rodar Localmente

### 1️⃣ Instalar dependências

```bash
npm install
```

### 2️⃣ Configurar ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
cp .env.example .env.local
```

Edite `.env.local` e preencha com seus dados Auth0:

```env
NEXT_PUBLIC_AUTH0_DOMAIN=seu-subdominio.auth0.com
NEXT_PUBLIC_AUTH0_CLIENT_ID=seu-client-id
NEXT_PUBLIC_AUTH0_REDIRECT_URI=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost
```

**⚠️ Importante:** Certifique-se de que:
- `AUTH0_DOMAIN` = Seu domínio Auth0 (ex: `seunome.auth0.com`)
- `AUTH0_CLIENT_ID` = Copie do dashboard Auth0
- `API_URL` = URL onde o backend está rodando

### 3️⃣ Rodar desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## ✅ Checklist antes de usar

Antes de rodar, certifique-se que:

- [ ] Node.js 18+ está instalado
- [ ] Auth0 está configurado com:
  - [ ] Aplicação criada em Auth0
  - [ ] 2 papéis criados: `admin` e `user`
  - [ ] 2 usuários de teste criados
  - [ ] URLs de callback atualizadas
- [ ] Backend está rodando em `http://localhost` (ou URL correta)
- [ ] `.env.local` foi criado com valores corretos

---

## 🧪 Teste o Sistema

1. Abra http://localhost:3000
2. Clique em "Fazer Login com Auth0"
3. Use credenciais de admin@test.com
4. Você deve ser capaz de:
   - ✅ Ver todos os cursos
   - ✅ Criar novo curso
   - ✅ Deletar curso
5. Faça logout e teste com user@test.com
6. Como USER você deve:
   - ✅ Ver todos os cursos
   - ❌ NÃO conseguir criar ou deletar

---

## 📦 Estrutura de Arquivos

```
├── app/
│   ├── api/auth/[auth0]/route.ts    ← Auth0
│   ├── components/
│   │   ├── CourseForm.tsx           ← Formulário
│   │   └── CourseList.tsx           ← Tabela
│   ├── lib/
│   │   ├── api.ts                   ← Cliente HTTP
│   │   └── hooks.ts                 ← Auth Hook
│   ├── globals.css                 ← Estilos Tailwind
│   ├── layout.tsx                  ← Layout
│   └── page.tsx                    ← Página Principal
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
├── .env.example                    ← Copie para .env.local
└── .gitignore
```

---

## 🔐 Segurança

- ✅ Tokens JWT validados
- ✅ Variáveis sensíveis em `.env.local`
- ✅ `.env.local` não é commitado (em `.gitignore`)
- ✅ Papéis verificados no servidor

---

## 🚀 Para Produção (Vercel)

```bash
# Build
npm run build

# Testar build localmente
npm start

# Push para GitHub
git add .
git commit -m "Production ready frontend"
git push origin main

# Em https://vercel.com :
# 1. Clique "Add New Project"
# 2. Selecione seu repositório
# 3. Configure variáveis de ambiente
# 4. Clique Deploy
```

---

## 🆘 Problemas Comuns

| Erro | Solução |
|------|---------|
| "Cannot GET /" | Aguarde o build completar (npm run dev) |
| "CORS Error" | Verifique `NEXT_PUBLIC_API_URL` |
| "Login não funciona" | Verifique Auth0 credentials em `.env.local` |
| "Não consegue criar cursos" | Você é User? Só Admin pode criar |

---

## 📞 Ajuda

Se algo não funcionar:

1. Verifique todos os valores em `.env.local`
2. Verifique se backend está rodando
3. Abra Developer Tools (F12) e veja Console/Network
4. Tente limpar cookies do navegador

---

**Está tudo pronto! Bora rodar! 🚀**
