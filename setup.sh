#!/bin/bash

# 🚀 SCRIPT DE INICIALIZAÇÃO - COPIE E COLE NO TERMINAL

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎓 Sistema de Cursos - Frontend Setup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Ir para diretório
echo "📁 Entrando no diretório PF-zambao..."
cd /home/emanuel/Documentos/social-post-api/social-post-api/PF-zambao

# Instalar dependências
echo ""
echo "📥 Instalando dependências (npm install)..."
echo "   (Isso vai levar ~2 minutos)"
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências!"
    exit 1
fi

echo ""
echo "✅ Dependências instaladas com sucesso!"

# Verificar se .env.local existe
echo ""
if [ ! -f ".env.local" ]; then
    echo "⚙️  Criando arquivo .env.local..."
    cp .env.example .env.local
    echo "📝 Abra .env.local e preencha com seus valores Auth0:"
    echo "   - NEXT_PUBLIC_AUTH0_DOMAIN"
    echo "   - NEXT_PUBLIC_AUTH0_CLIENT_ID"
    echo ""
    echo "📄 Abrindo .env.local para editar..."
    nano .env.local
else
    echo "✅ .env.local já existe"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🚀 Iniciando desenvolvimento..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Frontend estará em: http://localhost:3000"
echo ""
echo "Pressione CTRL+C para parar o servidor"
echo ""

npm run dev
