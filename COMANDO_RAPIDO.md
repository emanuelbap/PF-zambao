# 🏃 RÁPIDO: Copie e Cole para Começar!

## Copie TUDO isso abaixo e execute no terminal:

```bash
# Entrar no diretório
cd /home/emanuel/Documentos/social-post-api/social-post-api/PF-zambao

# Instalar dependências (vai levar ~2 minutos)
npm install

# Criar arquivo .env.local
cp .env.example .env.local

# Abrir arquivo para editar
nano .env.local
```

Depois de abrir o arquivo:

1. Substitua `seu-subdominio.auth0.com` pelo seu domínio Auth0
2. Substitua `seu-client-id` pelo seu Client ID Auth0
3. Pressione CTRL+X, depois Y, depois Enter para salvar

Depois execute:

```bash
# Rodar desenvolvimento
npm run dev
```

Acesse: **http://localhost:3000**

---

## ✨ Pronto! Você verá:

```
📚 Sistema de Cursos
   Bem-vindo!
   
   [🔐 Fazer Login com Auth0] ← Clique aqui
```

---

## 🎯 Se já tem Auth0 configurado:

```bash
cd /home/emanuel/Documentos/social-post-api/social-post-api/PF-zambao
npm install
npm run dev
```

Aí só configure `.env.local` com seus valores.

---

## 📖 Leia isto primeiro:

- `RESUMO_CRIADO.md` ← O que foi feito
- `COMO_RODAR.md` ← Instruções completas
- `README.md` ← Documentação técnica

---

## 🚀 Pronto ... agora é só rodar!

**Comando único (copie e cole):**

```bash
cd /home/emanuel/Documentos/social-post-api/social-post-api/PF-zambao && npm install && npm run dev
```

Vai instalar e rodar! 🎉

---

## ⚠️ IMPORTANTE:

Antes de rodar `npm run dev`, você DEVE:
1. ✅ Ter Auth0 configurado (domínio + client ID)
2. ✅ Ter backend rodando (`docker-compose up`)
3. ✅ Ter `.env.local` preenchido corretamente

Sem isso o frontend vai dar erro.

---

**Boa sorte na prova! 💪**
