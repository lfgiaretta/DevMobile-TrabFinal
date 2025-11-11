#!/bin/bash
# Script para instalar e rodar o projeto em desenvolvimento
# Execute: bash install-and-run.sh

echo "🚀 Iniciando instalação do projeto React Native CRUD..."
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado!"
    echo "Baixe em: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js encontrado: $(node --version)"
echo ""

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não está instalado!"
    exit 1
fi

echo "✅ npm encontrado: $(npm --version)"
echo ""

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências"
    exit 1
fi

echo "✅ Dependências instaladas com sucesso!"
echo ""

# Iniciar o servidor Expo
echo "🎬 Iniciando servidor Expo..."
echo ""
echo "Opções disponíveis:"
echo "  • Pressione 'i' para abrir no iOS"
echo "  • Pressione 'a' para abrir no Android"
echo "  • Pressione 'w' para abrir na Web"
echo "  • Escaneie o QR code com Expo Go"
echo ""

npm start
