import { Alert, Vibration } from 'react-native';

const TWILIO_ACCOUNT_SID = '';
const TWILIO_AUTH_TOKEN  = '';
const TWILIO_FROM_NUMBER = '';

function formatLocation(coords) {
  return `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`;
}

async function sendViaTwilio(to, body) {
  const credentials = btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`);
  const params = new URLSearchParams({ To: to, From: TWILIO_FROM_NUMBER, Body: body });

  const res = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    }
  );
  if (!res.ok) throw new Error(`Twilio ${res.status}`);
}

export const sosService = {
  async send({ incident, user }) {
    const twilioPronto = TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_FROM_NUMBER;
    const mapLink = formatLocation(incident.coords);

    Vibration.vibrate([0, 400, 150, 400, 150, 400]);

    await new Promise(r => setTimeout(r, 1200));

    if (twilioPronto) {

      const policeMsg =
        `[SAFECALL - EMERGENCIA]\n` +
        `Usuaria: ${user?.name || 'Anonima'}\n` +
        `Tipo: ${incident.type}\n` +
        `Localizacao: ${mapLink}\n` +
        `Hora: ${new Date(incident.timestamp).toLocaleString('pt-BR')}` +
        (incident.description ? `\nDesc: ${incident.description}` : '');

      try { await sendViaTwilio('+5511190', policeMsg); }
      catch (e) { console.log('SMS policia:', e.message); }

      for (const contact of (user?.emergencyContacts || [])) {
        try {
          await sendViaTwilio(
            contact.phone,
            `[SAFECALL] ${user?.name} acionou o SOS!\nLocalização: ${mapLink}\nTipo: ${incident.type}`
          );
        } catch (e) { console.log(`SMS ${contact.name}:`, e.message); }
      }

    } else {

      console.log('\n====== SOS SAFECALL (modo demo) ======');
      console.log(`Usuária: ${user?.name}`);
      console.log(`Tipo: ${incident.type}`);
      console.log(`Localização: ${mapLink}`);
      console.log(`Hora: ${new Date(incident.timestamp).toLocaleString('pt-BR')}`);
      console.log(`Contatos: ${user?.emergencyContacts?.map(c => c.name).join(', ') || 'nenhum'}`);
      console.log('=====================================\n');
    }
  },
};
