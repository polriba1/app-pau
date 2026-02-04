#!/bin/bash

echo "🧊 ILERFRED - Script de Desplegament"
echo "===================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo "Opcions de desplegament:"
echo ""
echo "1) Vercel (recomanat)"
echo "2) Railway"
echo "3) Render"
echo "4) Docker local"
echo ""
read -p "Selecciona una opció (1-4): " option

case $option in
    1)
        echo ""
        echo -e "${BLUE}Desplegant a Vercel...${NC}"
        echo ""
        if ! command -v vercel &> /dev/null; then
            echo "Instal·lant Vercel CLI..."
            npm install -g vercel
        fi
        vercel --prod
        ;;
    2)
        echo ""
        echo -e "${BLUE}Per desplegar a Railway:${NC}"
        echo "1. Ves a https://railway.app"
        echo "2. Connecta el teu repositori GitHub"
        echo "3. El desplegament serà automàtic!"
        echo ""
        ;;
    3)
        echo ""
        echo -e "${BLUE}Per desplegar a Render:${NC}"
        echo "1. Ves a https://render.com"
        echo "2. New Web Service"
        echo "3. Connecta el repositori"
        echo "4. Build Command: npm install"
        echo "5. Start Command: node server.js"
        echo ""
        ;;
    4)
        echo ""
        echo -e "${BLUE}Construint imatge Docker...${NC}"
        docker build -t ilerfred-chatbot .
        echo ""
        echo -e "${GREEN}Imatge creada! Executa amb:${NC}"
        echo "docker run -p 3000:3000 ilerfred-chatbot"
        echo ""
        echo "Obre http://localhost:3000"
        ;;
    *)
        echo "Opció no vàlida"
        ;;
esac
