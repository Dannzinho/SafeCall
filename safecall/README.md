# 🛡️ SafeCall — App de Segurança para Mulheres

Aplicativo mobile desenvolvido com React Native + Expo para ajudar mulheres a denunciarem situações de violência e assédio de forma rápida, discreta e segura.

---

## 📱 Funcionalidades

### Modo Real (SafeCall)
- ✅ **Botão SOS** com envio de localização GPS para a polícia
- ✅ **4 tipos de denúncia**: doméstica, rua, transporte, risco iminente
- ✅ **Chat com IA** (Claude API) para apoio emocional e orientações
- ✅ **Histórico** de chamados anteriores
- ✅ **Contatos de emergência** — recebem SMS automático ao acionar SOS
- ✅ **Perfil** da usuária com dados e contatos cadastrados

### Modo Camuflagem (SafeEats 🍕)
- ✅ Interface idêntica a um app de delivery (iFood/99Food)
- ✅ Restaurantes, cardápio, carrinho e checkout falsos
- ✅ Ao tocar **"Finalizar Pedido"**, o SOS é enviado silenciosamente
- ✅ Acesso ao modo real: **segure o logo por 3 segundos** → PIN `1234`

---

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go no celular (iOS ou Android)

### Instalação

```bash
# 1. Clone o projeto
git clone <url-do-repo>
cd safecall

# 2. Instale as dependências
npm install

# 3. Inicie o projeto
npx expo start

# 4. Escaneie o QR Code com o app Expo Go
```

---

## ⚙️ Configuração das APIs

### 1. Twilio (envio de SMS para polícia)
1. Crie uma conta em https://twilio.com
2. Obtenha: Account SID, Auth Token e um número Twilio
3. Edite `src/services/sosService.js`:
```js
const TWILIO_ACCOUNT_SID = 'ACxxxxxxxxxxxxxxxx';
const TWILIO_AUTH_TOKEN  = 'xxxxxxxxxxxxxxxx';
const TWILIO_FROM_NUMBER = '+1XXXXXXXXXX';
```

### 2. Claude / Anthropic API (chat de IA)
1. Acesse https://console.anthropic.com
2. Gere uma API Key
3. Edite `src/services/aiService.js`:
```js
const ANTHROPIC_API_KEY = 'sk-ant-xxxxxxxx';
```

### 3. Localização (automático via Expo)
- Já integrado com `expo-location`
- O app solicita permissão ao usuário na primeira vez

---

## 🗂️ Estrutura do Projeto

```
safecall/
├── App.jsx                          # Entry point
├── app.json                         # Config Expo
├── src/
│   ├── context/
│   │   ├── AuthContext.jsx          # Autenticação do usuário
│   │   ├── SOSContext.jsx           # Lógica de emergência + GPS
│   │   └── AppModeContext.jsx       # Alternância real/camuflagem
│   ├── navigation/
│   │   ├── RootNavigator.jsx        # Roteador raiz
│   │   ├── DisguiseNavigator.jsx    # Stack do SafeEats
│   │   ├── RealNavigator.jsx        # Tabs do SafeCall
│   │   └── AuthNavigator.jsx        # Login/Cadastro
│   ├── screens/
│   │   ├── disguise/
│   │   │   ├── DeliveryHomeScreen.jsx
│   │   │   ├── RestaurantScreen.jsx
│   │   │   ├── CartScreen.jsx
│   │   │   ├── CheckoutScreen.jsx   # ← GATILHO DO SOS
│   │   │   └── OrderConfirmedScreen.jsx
│   │   └── real/
│   │       ├── LoginScreen.jsx
│   │       ├── RegisterScreen.jsx
│   │       ├── PinEntryScreen.jsx   # ← PIN secreto
│   │       ├── HomeScreen.jsx       # ← Botão SOS principal
│   │       ├── SOSScreen.jsx        # ← Formulário de denúncia
│   │       ├── SOSSentScreen.jsx    # ← Confirmação do SOS
│   │       ├── ChatIAScreen.jsx     # ← Chat com IA
│   │       ├── HistoryScreen.jsx
│   │       └── ProfileScreen.jsx
│   ├── services/
│   │   ├── sosService.js            # SMS via Twilio
│   │   ├── aiService.js             # Claude/OpenAI API
│   │   └── locationService.js       # GPS + endereço
│   ├── components/
│   │   └── UI.jsx                   # Componentes reutilizáveis
│   └── utils/
│       └── constants.js             # Cores, tipos de SOS, etc.
```

---

## 🧠 Integração com IA (Critério Inovador)

| Funcionalidade | Como funciona |
|---|---|
| **Análise de risco** | IA classifica nível: baixo/médio/alto com base na descrição |
| **Chat de apoio** | Claude responde com orientações contextuais de segurança |
| **Localização contextual** | GPS é enviado junto ao contexto da conversa |
| **Fallback inteligente** | Se a API falhar, exibe mensagem de segurança padrão |

---

## 📊 Métricas de Avaliação (3,0 pts)

| # | Critério | Implementação |
|---|---|---|
| 1 | Funcionalidade | SOS funcional com GPS, SMS e histórico |
| 2 | Tecnologias | React Native + Expo + boas práticas |
| 3 | Integração | Axios + Twilio + Claude API |
| 4 | Criatividade (IA) | Chat de apoio + análise de risco contextual |
| 5 | UX/UI | Dois modos visuais, fluxo de 1 toque |
| 6 | Organização | Arquitetura por features, contextos separados |

---

## 🔐 Segurança e Privacidade

- Dados do usuário armazenados localmente com `AsyncStorage`
- PIN de acesso impede abertura acidental do modo real
- Modo camuflagem protege a usuária de agressores curiosos
- Localização capturada apenas no momento do SOS

---

## 📞 Números de emergência (Brasil)

| Serviço | Número |
|---|---|
| Polícia Militar | 190 |
| Central da Mulher | 180 |
| SAMU | 192 |
| Bombeiros | 193 |

---

**SafeCall — Porque cada segundo importa. 🛡️**
