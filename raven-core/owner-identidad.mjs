// Verify private WhatsApp identity against the locally configured OWNER number.
const PN = /^\d{7,15}@s\.whatsapp\.net$/;
const LID = /^\d+@lid$/;

export function identidadOwner({numero, chat, usuario, propio = '', fromMe = false, grupo = false}) {
  if (!/^\d{7,15}$/.test(numero) || grupo) return null;
  const esperado = numero + '@s.whatsapp.net';
  if (!PN.test(chat) && !LID.test(chat)) return null;
  if (usuario !== esperado || (PN.test(chat) && chat !== esperado)) return null;
  // A message sent by the bot account to another person is not from that person.
  // Allow fromMe only in the configured administrator's self-chat.
  if (fromMe && propio !== esperado) return null;
  return {chat, usuario};
}

