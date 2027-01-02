/* ============================================================
   SCONTO-SOCIAL — invia il codice sconto via email
   POST /.netlify/functions/sconto-codice
   body: { nome, email, telefono, codice }

   Genera/invia un codice sconto 10% e lo manda al cliente via
   email, oltre a notificare il locale della registrazione.

   Variabili d'ambiente (Netlify > Site settings > Environment):
     GMAIL_USER          Gmail che invia (es. thegatsbyhideaway@gmail.com)
     GMAIL_APP_PASSWORD  password per le app (16 lettere)
     MAIL_TO             dove arriva la copia (default = GMAIL_USER)
     MAIL_FROM           es. "The Gatsby Hideaway <...>"
   ============================================================ */
const nodemailer = require('nodemailer');

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

async function invia(to, subject, html, text) {
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    const t = nodemailer.createTransport({
      host: 'smtp.gmail.com', port: 465, secure: true,
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    });
    await t.sendMail({
      from: process.env.MAIL_FROM || ('The Gatsby Hideaway <' + process.env.GMAIL_USER + '>'),
      to, subject, html, text,
    });
    return true;
  }
  return false;
}

exports.handler = async (event) => {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: cors, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: cors, body: 'Metodo non ammesso' };

  let d;
  try { d = JSON.parse(event.body || '{}'); } catch (e) {
    return { statusCode: 400, headers: cors, body: JSON.stringify({ ok: false, errore: 'Richiesta non valida' }) };
  }

  const nome = String(d.nome || '').trim().slice(0, 120);
  const email = String(d.email || '').trim().slice(0, 160);
  const telefono = String(d.telefono || '').trim().slice(0, 40);
  const codice = String(d.codice || '').trim().toUpperCase();
  const privacyStato = d.privacy_stato === 'true' || d.privacy_stato === true;
  const liberatoriaStato = d.liberatoria_stato === 'true' || d.liberatoria_stato === true;
  const marketingStato = d.marketing_stato === 'true' || d.marketing_stato === true;
  const inviatoIl = String(d.inviato_il || new Date().toISOString()).slice(0, 40);

  if (!nome || !email) {
    return { statusCode: 400, headers: cors, body: JSON.stringify({ ok: false, errore: 'Servono nome ed email' }) };
  }

  const htmlCliente =
    '<div style="font-family:Arial,sans-serif;color:#1c1c1c;max-width:560px">' +
    '<h2 style="color:#8c6a2b;margin:0 0 6px">The Gatsby Hideaway</h2>' +
    '<p style="margin:0 0 16px;color:#555">Speakeasy Lounge &middot; Verona</p>' +
    '<p>Ciao ' + esc(nome) + ',</p>' +
    '<p>grazie per averci seguito e per aver pubblicato la tua storia con il tag <b>@thegatsbyhideaway</b>!</p>' +
    '<p style="margin:20px 0">Il tuo codice sconto &egrave;:</p>' +
    '<p style="font-size:32px;letter-spacing:.2em;color:#8c6a2b;margin:10px 0 20px"><b>' + esc(codice) + '</b></p>' +
    '<p>Mostralo alla cassa per ottenere il <b>10% di sconto</b>.</p>' +
    '<p style="color:#777;font-size:12px">Valido solo il giorno della pubblicazione, una sola volta. Puoi ripetere l\'operazione tutti i giorni.</p>' +
    '</div>';
  const textCliente = 'The Gatsby Hideaway\nIl tuo codice sconto 10% è: ' + codice +
    '\nMostralo alla cassa. Valido solo oggi, una sola volta. Puoi ripeterlo tutti i giorni.';

  let inviata = false;
  try { inviata = await invia(email, 'Il tuo codice sconto 10% · The Gatsby Hideaway', htmlCliente, textCliente); }
  catch (e) { /* log? */ }

  // copia al locale
  const loc = process.env.MAIL_TO || process.env.GMAIL_USER;
  if (loc) {
    try {
      await invia(loc, 'Nuova registrazione sconto social',
        '<p><b>Nome:</b> ' + esc(nome) + '</p><p><b>Email:</b> ' + esc(email) + '</p><p><b>Telefono:</b> ' + esc(telefono || '-') + '</p><p><b>Codice:</b> ' + esc(codice) + '</p>' +
        '<p><b>Consenso privacy (obbligatorio):</b> ' + (privacyStato ? 'SÌ' : 'NO') + '</p>' +
        '<p><b>Liberatoria foto/video (facoltativa):</b> ' + (liberatoriaStato ? 'SÌ' : 'NO') + '</p>' +
        '<p><b>Marketing (facoltativo):</b> ' + (marketingStato ? 'SÌ' : 'NO') + '</p>' +
        '<p><b>Inviato il:</b> ' + esc(inviatoIl) + '</p>',
        'Nome: ' + nome + '\nEmail: ' + email + '\nTelefono: ' + (telefono || '-') + '\nCodice: ' + codice +
        '\nConsenso privacy: ' + (privacyStato ? 'SI' : 'NO') +
        '\nLiberatoria foto/video: ' + (liberatoriaStato ? 'SI' : 'NO') +
        '\nMarketing: ' + (marketingStato ? 'SI' : 'NO') +
        '\nInviato il: ' + inviatoIl);
    } catch (e) {}
  }

  return {
    statusCode: 200, headers: cors,
    body: JSON.stringify({ ok: inviata, codice: inviata ? undefined : codice, demo: !inviata })
  };
};
