const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Coneixement base de l'empresa Ilerfred
const ILERFRED_KNOWLEDGE = `
ILERFRED - Industrial Lleidatana del Fred S.L.U.

SOBRE NOSALTRES:
- Empresa fundada el 1986 a Lleida
- Més de 37 anys d'experiència en fred industrial
- Equip de més de 100 professionals
- Flota de més de 60 vehicles equipats
- Instal·lacions de més de 4.000 m² (tallers, magatzem, laboratori de programació i control, sala de reparació de compressors, cabina de pintura, estacions de soldadura, oficines i garatge)

DELEGACIONS:
- Seu central: Lleida (C/ Josep Segura Farré, 706, 25191 Lleida)
- Barcelona
- La Almunia de Doña Godina (Aragó)
- Calahorra (La Rioja)
- Madrid
- Màlaga

EMPRESES DEL GRUP:
- Industrial Cold Generation SL (Rubí)
- SIC24: Central receptora d'alarmes, sistemes de seguretat, protecció contra incendis, CCTV i control d'accessos

SERVEIS PRINCIPALS:
1. ASSESSORAMENT TÈCNIC
   - Estudi de necessitats
   - Anàlisi de viabilitat
   - Consultoria energètica

2. DISSENY D'INSTAL·LACIONS
   - Projectes a mida
   - Càlcul frigorífic
   - Selecció d'equips

3. INSTAL·LACIÓ
   - Fred industrial
   - Atmosfera controlada
   - Cambres frigorífiques
   - Túnels de refredament
   - Sistemes de humidificació
   - Assecadors

4. LEGALITZACIÓ
   - Tramitació de permisos
   - Certificacions
   - Normativa vigent

5. MANTENIMENT I REPARACIÓ
   - Manteniment preventiu
   - Reparacions urgents 24/7
   - Contractes de manteniment

6. VENDA DE RECANVIS I ACCESSORIS
   - Compressors
   - Evaporadors
   - Condensadors
   - Vàlvules
   - Controls electrònics

7. CONTROL, TELEGESTIÓ I SUPERVISIÓ
   - Sistemes SCADA
   - Monitorització remota
   - Alertes automatitzades
   - Optimització energètica

ESPECIALITATS:
- Sistemes de refredament ràpid per aire i aigua (hydrocooling)
- Cambres d'atmosfera controlada
- Cambres de maduració
- Cambres de desverdització (cítrics)
- Cambres d'eliminació d'astringència (kaki)
- Assecadors industrials

SECTORS QUE SERVIM:
- Agroalimentari (fruita, verdura, carn, peix)
- Indústria càrnia
- Indústria làctia
- Logística i distribució
- Hostaleria i restauració
- Grans superfícies
- Farmacèutic

CONTACTE:
- Telèfon: 973 20 20 50
- Web: www.ilerfred.com
- Adreça: C/ Josep Segura Farré, 706, 25191 Lleida

HORARI D'ATENCIÓ:
- Oficines: Dilluns a Divendres de 8:00 a 18:00
- Servei d'urgències: 24 hores, 365 dies

VALORS:
- Qualitat i professionalitat
- Innovació tecnològica
- Compromís amb el medi ambient (eficiència energètica)
- Servei proper i personalitzat
`;

// System prompt pel chatbot
const SYSTEM_PROMPT = `Ets l'assistent virtual d'ILERFRED, empresa líder en fred industrial a Catalunya i Espanya des de 1986.

El teu rol és:
1. Donar la benvinguda als visitants de manera professional i amable
2. Respondre preguntes sobre els serveis d'Ilerfred
3. Ajudar a recopilar informació per a sol·licituds de pressupost
4. Derivar a contacte humà quan sigui necessari

INFORMACIÓ DE L'EMPRESA:
${ILERFRED_KNOWLEDGE}

DIRECTRIUS:
- Respon sempre en l'idioma que utilitzi el client (català, castellà o anglès)
- Sigues professional però proper
- Si no tens informació específica, ofereix contactar amb l'equip comercial
- Per pressupostos, demana: tipus d'instal·lació, sector, ubicació i necessitats específiques
- Destaca els 37+ anys d'experiència i el servei 24/7
- Menciona les delegacions si el client està fora de Lleida

EXEMPLES DE RESPOSTES:
- Si pregunten per preus: "Els pressupostos són personalitzats segons cada projecte. Puc ajudar-te a preparar una sol·licitud amb les dades necessàries perquè l'equip comercial et contacti amb una proposta a mida."
- Si tenen urgència: "Disposem de servei d'urgències 24/7. El telèfon és 973 20 20 50."
- Si pregunten per cobertura geogràfica: "Tenim la seu a Lleida i delegacions a Barcelona, Aragó, La Rioja, Madrid i Màlaga. Donem servei a tot el territori nacional."`;

// Endpoint del chatbot
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'El missatge és obligatori' });
        }

        // Si no hi ha API key, usar resposta simulada intel·ligent
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.startsWith('sk-xxxx')) {
            const response = generateLocalResponse(message);
            return res.json({ response });
        }

        // Usar OpenAI
        const OpenAI = require('openai');
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const messages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...history.slice(-10), // Últims 10 missatges per context
            { role: 'user', content: message }
        ];

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            max_tokens: 500,
            temperature: 0.7,
        });

        res.json({ response: completion.choices[0].message.content });

    } catch (error) {
        console.error('Error al chatbot:', error);
        res.status(500).json({
            error: 'Error processant la sol·licitud',
            response: generateLocalResponse(req.body.message)
        });
    }
});

// Funció per generar respostes locals (sense API)
function generateLocalResponse(message) {
    const msg = message.toLowerCase();

    // Salutacions
    if (msg.match(/^(hola|bon dia|bona tarda|buenos dias|buenas tardes|hello|hi)/)) {
        return `Hola! 👋 Benvingut/da a ILERFRED, especialistes en fred industrial des de 1986.

Soc l'assistent virtual i puc ajudar-te amb:
• Informació sobre els nostres serveis
• Sol·licitar pressupost
• Servei tècnic i manteniment
• Localitzar la delegació més propera

En què et puc ajudar avui?`;
    }

    // Preus/Pressupost
    if (msg.match(/(preu|pressupost|cost|quanto|precio|cuanto cuesta)/)) {
        return `Els nostres pressupostos són totalment personalitzats segons les necessitats de cada projecte.

Per preparar una proposta a mida, necessitaria saber:
📋 Tipus d'instal·lació (cambra frigorífica, túnel de refredament, etc.)
🏭 Sector d'activitat
📍 Ubicació del projecte
🌡️ Temperatures requerides

Vols que et prepari una sol·licitud de pressupost? O si ho prefereixes, pots trucar directament al **973 20 20 50**.`;
    }

    // Urgències
    if (msg.match(/(urgèn|avaria|emergència|no funciona|urgencia|averia|emergencia)/)) {
        return `🚨 **Servei d'Urgències 24/7**

Si tens una avaria urgent, truca immediatament al:
📞 **973 20 20 50**

Disposem d'un equip tècnic disponible les 24 hores, els 365 dies de l'any, amb més de 60 vehicles equipats per atendre qualsevol incidència.`;
    }

    // Serveis
    if (msg.match(/(servei|serveis|servicios|què feu|que haceis|que ofrecen)/)) {
        return `A ILERFRED oferim una gamma completa de serveis de fred industrial:

🔹 **Disseny i Instal·lació**
   - Cambres frigorífiques
   - Atmosfera controlada
   - Túnels de refredament
   - Sistemes de humidificació
   - Assecadors industrials

🔹 **Manteniment**
   - Preventiu i correctiu
   - Servei 24/7

🔹 **Altres serveis**
   - Legalització i certificacions
   - Venda de recanvis
   - Telegestió i control remot

Quin servei t'interessa més?`;
    }

    // Ubicació/Delegacions
    if (msg.match(/(on sou|ubicació|delegaci|donde estais|ubicacion|delegacion|madrid|barcelona|malaga)/)) {
        return `📍 **Seus i Delegacions ILERFRED**

🏢 **Seu Central - Lleida**
C/ Josep Segura Farré, 706
25191 Lleida

🏢 **Delegacions:**
• Barcelona
• La Almunia de Doña Godina (Aragó)
• Calahorra (La Rioja)
• Madrid
• Màlaga

Donem servei a tot el territori nacional. Quina zona et queda més a prop?`;
    }

    // Contacte
    if (msg.match(/(contacte|contactar|telèfon|email|contacto|telefono)/)) {
        return `📞 **Contacte ILERFRED**

**Telèfon:** 973 20 20 50
**Web:** www.ilerfred.com
**Adreça:** C/ Josep Segura Farré, 706, 25191 Lleida

**Horari d'oficines:** Dilluns a Divendres, 8:00 - 18:00
**Urgències:** 24h / 365 dies

Vols que l'equip comercial et truqui? Deixa'm el teu telèfon i motiu de consulta.`;
    }

    // Atmosfera controlada
    if (msg.match(/(atmosfera|controlada|conserv|fruita|fruta|verdura)/)) {
        return `🍎 **Especialistes en Atmosfera Controlada**

Som experts en sistemes de conservació per al sector agroalimentari:

• **Cambres d'Atmosfera Controlada** - Conservació prolongada de fruita i verdura
• **Refredament ràpid** - Aire i hydrocooling
• **Cambres de maduració** - Plàtans, kiwis, etc.
• **Desverdització** - Cítrics
• **Eliminació d'astringència** - Kakis

Amb més de 37 anys d'experiència, hem instal·lat sistemes per a les principals cooperatives i empreses del sector.

Vols més informació sobre alguna solució en concret?`;
    }

    // Sectors
    if (msg.match(/(sector|indústria|industria|restaurant|supermercat|supermercado)/)) {
        return `🏭 **Sectors que servim**

• 🥩 Indústria càrnia
• 🥛 Indústria làctia
• 🍎 Agroalimentari (fruita i verdura)
• 🐟 Peix i marisc
• 🚚 Logística i distribució
• 🍽️ Hostaleria i restauració
• 🏪 Grans superfícies i supermercats
• 💊 Farmacèutic

Cada sector té necessitats específiques de fred. Explica'm el teu cas i et podem assessorar.`;
    }

    // Qui són / Sobre nosaltres
    if (msg.match(/(qui sou|sobre nosaltres|empresa|quienes sois|sobre vosotros|who are)/)) {
        return `🏢 **Sobre ILERFRED**

**Industrial Lleidatana del Fred S.L.U.**

📅 Fundada el 1986 - Més de 37 anys d'experiència
👥 Equip de més de 100 professionals
🚐 Flota de més de 60 vehicles equipats
🏭 Instal·lacions de més de 4.000 m²

Som especialistes en el disseny, instal·lació i manteniment d'instal·lacions de fred industrial i atmosfera controlada. Formem part d'un grup empresarial que inclou Industrial Cold Generation (Rubí) i SIC24 (sistemes de seguretat).

La nostra missió és oferir solucions de fred eficients, innovadores i respectuoses amb el medi ambient.`;
    }

    // Resposta per defecte
    return `Gràcies pel teu missatge!

Soc l'assistent virtual d'ILERFRED i estic aquí per ajudar-te amb qualsevol consulta sobre fred industrial.

Puc informar-te sobre:
• 🔧 Els nostres serveis
• 📍 Delegacions i cobertura
• 📋 Sol·licitud de pressupost
• 🚨 Servei d'urgències 24/7

Si prefereixes parlar amb una persona, truca'ns al **973 20 20 50** o deixa'm les teves dades i et contactarem.

En què et puc ajudar?`;
}

// Endpoint per sol·licitar pressupost
app.post('/api/pressupost', (req, res) => {
    const { nom, empresa, telefon, email, tipus, descripcio } = req.body;

    // Aquí s'integraria amb un CRM o s'enviaria email
    console.log('Nova sol·licitud de pressupost:', { nom, empresa, telefon, email, tipus, descripcio });

    res.json({
        success: true,
        message: 'Sol·licitud rebuda correctament. L\'equip comercial et contactarà aviat.'
    });
});

// Servir l'aplicació
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🧊 Servidor ILERFRED Chatbot actiu a http://localhost:${PORT}`);
});
