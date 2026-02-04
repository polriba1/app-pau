# ILERFRED - Web Professional amb Chatbot IA

Lloc web modern i professional per a **ILERFRED - Industrial Lleidatana del Fred S.L.U.**, amb un assistent virtual intel·ligent integrat.

## Característiques

- **Disseny modern i responsive** - Interfície professional que funciona en tots els dispositius
- **Chatbot IA integrat** - Assistent virtual que respon preguntes sobre serveis, pressupostos i més
- **Formulari de contacte** - Sol·licitud de pressupostos integrada
- **SEO optimitzat** - Meta tags i estructura optimitzada per cercadors
- **Rendiment optimitzat** - Càrrega ràpida i animacions fluides

## Estructura del Projecte

```
ilerfred-chatbot/
├── server.js           # Servidor Express + API del chatbot
├── public/
│   ├── index.html      # Pàgina principal
│   ├── css/
│   │   └── styles.css  # Estils CSS moderns
│   └── js/
│       └── main.js     # JavaScript interactiu
├── package.json
├── vercel.json         # Configuració per Vercel
├── railway.json        # Configuració per Railway
├── Dockerfile          # Per desplegament amb Docker
└── .env.example        # Variables d'entorn
```

## Instal·lació Local

```bash
# Clonar el repositori
git clone <repo-url>
cd ilerfred-chatbot

# Instal·lar dependències
npm install

# Configurar variables d'entorn (opcional per IA avançada)
cp .env.example .env
# Editar .env i afegir OPENAI_API_KEY si es vol usar GPT

# Iniciar el servidor
npm start

# Obrir http://localhost:3000
```

## Desplegament al Núvol

### Opció 1: Vercel (Recomanat - Gratuït)

1. Instal·lar Vercel CLI: `npm i -g vercel`
2. Executar: `vercel`
3. Seguir les instruccions

O connectar el repositori GitHub a [vercel.com](https://vercel.com)

### Opció 2: Railway

1. Anar a [railway.app](https://railway.app)
2. Connectar repositori GitHub
3. Configurar variables d'entorn si cal
4. Desplegar automàticament

### Opció 3: Docker

```bash
docker build -t ilerfred-chatbot .
docker run -p 3000:3000 ilerfred-chatbot
```

### Opció 4: Render

1. Anar a [render.com](https://render.com)
2. New Web Service
3. Connectar repositori
4. Build Command: `npm install`
5. Start Command: `node server.js`

## Configuració del Chatbot IA

El chatbot funciona amb dues modalitats:

### Mode bàsic (sense API key)
Respostes pre-programades intel·ligents basades en paraules clau. Funciona sense cap configuració.

### Mode avançat (amb OpenAI)
Per activar respostes més intel·ligents amb GPT:

1. Obtenir API key a [platform.openai.com](https://platform.openai.com)
2. Afegir al fitxer `.env`:
   ```
   OPENAI_API_KEY=sk-xxxxxxxxxxxxxxx
   ```

## Valor Comercial

Aquesta solució inclou:

| Component | Valor Aproximat |
|-----------|----------------|
| Disseny web professional | 400€ |
| Chatbot IA integrat | 300€ |
| Formulari de pressupostos | 100€ |
| Configuració desplegament | 100€ |
| SEO bàsic | 100€ |
| **Total** | **1.000€** |

## API Endpoints

- `POST /api/chat` - Enviar missatge al chatbot
  ```json
  {
    "message": "Quins serveis oferiu?",
    "history": []
  }
  ```

- `POST /api/pressupost` - Enviar sol·licitud de pressupost
  ```json
  {
    "nom": "Joan",
    "empresa": "Fruites SL",
    "telefon": "600123456",
    "email": "joan@exemple.com",
    "tipus": "cambra",
    "descripcio": "Necessito una cambra frigorífica..."
  }
  ```

## Personalització

### Colors
Editar variables CSS a `public/css/styles.css`:
```css
:root {
    --primary: #0066cc;
    --secondary: #00b4d8;
    --accent: #00d4aa;
}
```

### Logo
Afegir logo a `public/images/` i actualitzar HTML

### Contingut
Editar textos a `public/index.html` i `server.js` (ILERFRED_KNOWLEDGE)

## Suport

Per qualsevol dubte o personalització addicional, contactar amb el desenvolupador.

---

Desenvolupat amb ❄️ per a ILERFRED
