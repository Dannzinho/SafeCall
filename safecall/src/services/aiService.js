import axios from 'axios';

const ANTHROPIC_API_KEY = '';

const SYSTEM_PROMPT = `Você é a assistente de apoio do SafeCall, um app de segurança para mulheres em situação de violência ou assédio.

REGRAS:
- Responda SEMPRE em português brasileiro
- Seja acolhedora, empática e direta
- Mensagens curtas (máx 3 linhas) — a usuária pode estar sob pressão
- Se houver risco de vida, sempre indique o botão SOS ou ligue 190
- Você pode responder sobre segurança, orientações de emergência, apoio emocional e dúvidas gerais
- Responda a QUALQUER pergunta que a usuária fizer, não apenas emergências`;

function smartResponse(message) {
  const m = message.toLowerCase().trim();

  if (/^(oi|olá|ola|hey|e aí|e ai|bom dia|boa tarde|boa noite|tudo bem|tudo bom)/.test(m))
    return 'Olá! 💙 Estou aqui com você. Como posso ajudar?';

  if (/socorro|me ajuda|ajuda|perigo|ele (vai|quer) me matar|tô com medo|to com medo|medo dele|batendo|me bate|me agrediu|me machucou/.test(m))
    return '🚨 ACIONE O BOTÃO SOS AGORA! Vou notificar a polícia com sua localização imediatamente. Tente ir para um local com outras pessoas.';

  if (/(como|onde) (faço|fazer|mando|envio|aciono|faço) (o sos|uma denuncia|denúncia|chamado|pedido de ajuda)/.test(m) || /botão sos|botao sos/.test(m))
    return 'Vá até a aba "SOS" no menu inferior e escolha o tipo de ocorrência. Sua localização será enviada automaticamente para a polícia! 🛡️';

  if (/(estou|tô|to|sinto|sinto-me) (com medo|assustada|com medo|nervosa|em pânico|ansiosa|apavorada)/.test(m) || /medo/.test(m))
    return 'Entendo como você se sente. Respira fundo. Você está sendo muito corajosa. Tente ir para um local com outras pessoas ao redor. 💙';

  if (/(minha|meu) (localização|local|endereço|posição)|onde estou/.test(m))
    return 'Sua localização é capturada automaticamente pelo GPS do celular quando você aciona o SOS. A polícia saberá exatamente onde você está. 📍';

  if (/(chamar|ligar|acionar|contatar).*(polícia|policia|190)|190|delegacia/.test(m))
    return 'Você pode ligar direto para o 190 (Polícia Militar) ou usar o botão SOS no app — ele aciona a polícia automaticamente com sua localização. 🚔';

  if (/180|central da mulher|disque (denúncia|denuncia)/.test(m))
    return 'O número 180 é a Central de Atendimento à Mulher, disponível 24h. Você pode ligar de qualquer telefone, inclusive público, gratuitamente. 📞';

  if (/(violência|violencia) doméstica|doméstica|meu (marido|namorado|companheiro|parceiro|ex)|(marido|namorado|ex) (me bate|me agride|me ameaça|me ameaca)/.test(m))
    return 'Violência doméstica é crime. Use o botão SOS para acionar a Delegacia da Mulher mais próxima. Você não está sozinha. 💙';

  if (/assédio|assedio|me tocou|me apalpou|tá me seguindo|ta me seguindo|homem (estranho|suspeito)/.test(m))
    return 'Assédio é crime. Tente se mover para um local mais movimentado. Use o SOS para acionar a PM da região. Se estiver no transporte, avise o motorista. 🚌';

  if (/(o que|oque) (faço|fazer|devo fazer)|como (escapar|fugir|sair|me proteger|me defender)/.test(m))
    return 'Se estiver em perigo: 1) Vá para local com pessoas. 2) Acione o SOS no app. 3) Ligue para um familiar. 4) Se necessário, ligue 190 diretamente. 🛡️';

  if (/(contatos|contato) (de emergência|emergencia|do app)|adicionar contato/.test(m))
    return 'Você pode cadastrar contatos de emergência na aba "Perfil" → "Contatos de emergência". Eles serão avisados automaticamente quando você acionar o SOS. 👥';

  if (/histórico|historico|chamados anteriores|minhas denúncias|minhas denuncia/.test(m))
    return 'Você pode ver todos os chamados anteriores na aba "Histórico" no menu inferior. 📋';

  if (/(obrigad|valeu|muito obrigad|obg|vlw|thanks)/.test(m))
    return 'De nada! Estou sempre aqui quando precisar. Cuide-se! 💙';

  if (/(tchau|até|xau|bye|até logo|até mais|adeus)/.test(m))
    return 'Até logo! Lembre-se: estou sempre aqui se precisar. Cuide-se muito! 💙🛡️';

  if (/(como usa|como funciona|o que é|pra que serve|tutorial|instruções|instrucoes)/.test(m))
    return 'O SafeCall tem dois modos: o delivery (camuflagem) e o modo real (🛡️). No modo real, use o SOS para acionar a polícia, o Chat para apoio e o Histórico para ver seus chamados.';

  if (/(modo|app) (camuflagem|delivery|pizza|disfarce|safeeats)/.test(m))
    return 'O modo SafeEats parece um app de delivery. Para ativar o SOS por ele, basta colocar uma pizza no carrinho e tocar em "Finalizar Pedido". Ninguém perceberá! 🍕';

  if (/(quem é você|quem és|o que você é|você é uma ia|você é um robô|robo|robô|inteligência artificial)/.test(m))
    return 'Sou a assistente de IA do SafeCall. Estou aqui para oferecer apoio emocional e orientações de segurança. Posso acionar a polícia com um toque! 🛡️';

  const generics = [
    'Entendi. Estou aqui com você. Pode me contar mais sobre o que está acontecendo?',
    'Estou te ouvindo. Se precisar de ajuda imediata, o botão SOS está sempre disponível. 🛡️',
    'Pode falar comigo. Estou aqui para ajudar no que precisar. 💙',
    'Entendo. Se em algum momento sentir que está em perigo, use o botão SOS imediatamente.',
  ];
  return generics[Math.floor(Math.random() * generics.length)];
}

export const aiService = {
  async sendMessage(messages, userLocation = null) {

    if (!ANTHROPIC_API_KEY) {
      await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
      const lastUserMsg = messages.filter(m => m.role === 'user').slice(-1)[0];
      return smartResponse(lastUserMsg?.content || '');
    }

    const locationCtx = userLocation
      ? `\n\n[CONTEXTO DO SISTEMA: Usuária localizada em lat=${userLocation.latitude.toFixed(4)}, lon=${userLocation.longitude.toFixed(4)}]`
      : '';

    try {
      const response = await axios.post(
        'https://api.anthropic.com/v1/messages',
        {
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: SYSTEM_PROMPT + locationCtx,
          messages,
        },
        {
          headers: {
            'x-api-key': ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01',
            'Content-Type': 'application/json',
          },
          timeout: 12000,
        }
      );
      return response.data.content[0].text;
    } catch (err) {
      console.log('IA API error:', err.message);
      const lastUserMsg = messages.filter(m => m.role === 'user').slice(-1)[0];
      return smartResponse(lastUserMsg?.content || '');
    }
  },

  async analyzeRisk(description) {
    const keywords = {
      alto: ['bater', 'agredir', 'faca', 'arma', 'matar', 'estrangular', 'socorro', 'mata'],
      medio: ['ameaça', 'perseguir', 'assédio', 'tocar', 'gritar', 'xingar', 'seguindo'],
    };
    const text = (description || '').toLowerCase();
    if (keywords.alto.some(k => text.includes(k))) return { nivel: 'alto', prioridade: 5 };
    if (keywords.medio.some(k => text.includes(k))) return { nivel: 'medio', prioridade: 3 };
    return { nivel: 'baixo', prioridade: 1 };
  },
};
