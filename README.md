# 🎓 Frontend - Sistema de Gerenciamento de Cursos

## Sobre

Frontend Next.js para o sistema de gerenciamento de cursos da universidade com autenticação Auth0.

## ✨ Features

- ✅ Autenticação segura via Auth0
- ✅ Listagem de cursos em tempo real
- ✅ Cadastro de novos cursos (apenas ADMIN)
- ✅ Exclusão de cursos (apenas ADMIN)
- ✅ Interface responsiva e moderna
- ✅ Controle de acesso por papéis
- ✅ Validação de formulários
- ✅ Mensagens de sucesso/erro

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Variáveis de ambiente Auth0

### Instalação

```bash
npm install
```

### Configuração

1. Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_AUTH0_DOMAIN=seu-subdominio.auth0.com
NEXT_PUBLIC_AUTH0_CLIENT_ID=seu-client-id
NEXT_PUBLIC_AUTH0_REDIRECT_URI=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost
```

2. Substitua os valores pelos seus dados Auth0

### Desenvolvimento

```bash
npm run dev
```

Acesse http://localhost:3000

### Build para Produção

```bash
npm run build
npm start
```

## 📁 Estrutura de Diretórios

```
app/
├── api/
│   └── auth/[auth0]/
│       └── route.ts              # Handler Auth0
├── components/
│   ├── CourseForm.tsx            # Formulário de criar curso
│   └── CourseList.tsx            # Tabela de cursos
├── lib/
│   ├── api.ts                    # Cliente HTTP
│   └── hooks.ts                  # React hooks customizados
├── globals.css                   # Estilos globais
├── layout.tsx                    # Layout root
└── page.tsx                      # Página principal
```

## 🔐 Autenticação

### Fluxo Auth0

1. Usuário clica em "Fazer Login"
2. Redirecionado para Auth0
3. Faz login com email e senha
4. Retorna ao app com token JWT
5. Token é enviado em todas as requisições

### Papéis

- **ADMIN**: Pode criar, visualizar e deletar cursos
- **USER**: Pode apenas visualizar cursos

## 🎨 Componentes

### CourseForm

Formulário para criar novos cursos. Disponível apenas para ADMIN.

**Props:**
- `onSuccess`: Callback quando curso é criado com sucesso
- `onCancel?`: Callback para cancelar criação

### CourseList

Tabela com listagem de cursos.

**Props:**
- `courses`: Array de cursos
- `isAdmin`: Boolean indicando se é admin
- `isLoading?`: Boolean indicando carregamento
- `onDelete`: Callback quando curso é deletado

## 📡 API Client

### Métodos disponíveis

```typescript
// Listar todos os cursos
coursesAPI.list()

// Criar novo curso
coursesAPI.create({
  course_code: string
  course_name: string
  instructor_name: string
})

// Deletar curso
coursesAPI.delete(id: string)
```

## 🔧 Hooks Customizados

### useAuth

Hook para obter informações do usuário autenticado.

```typescript
const { user, isAdmin, getRoles } = useAuth();
```

## 🌐 Deploy

### Vercel

1. Push para GitHub
2. Conecte repositório no Vercel
3. Configure variáveis de ambiente
4. Faça deploy

### Outras Plataformas

Qualquer plataforma que suporte Next.js:
- ✅ Netlify
- ✅ AWS Amplify
- ✅ Azure
- ✅ Render
- ✅ Railway

## 🐛 Troubleshooting

### Erro: "CORS policy"

Verifique se `NEXT_PUBLIC_API_URL` está correto e o backend está rodando.

### Erro: "Invalid token"

Limpe os cookies do navegador e tente fazer login novamente.

### Erro: "Failed to fetch courses"

Verifique se:
1. Backend está rodando
2. `NEXT_PUBLIC_API_URL` está acessível
3. Você está autenticado

## 📝 Notas

- Todos os dados são em português
- Emojis são usados para melhor UX
- Interface é totalmente responsiva
- Sem dependências de UI libraries pesadas

## 📄 Licença

MIT
