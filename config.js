/* ============================================================
   THE GATSBY HIDEAWAY - config del sito
   L'UNICO file da modificare per contatti, social e dirette.
   ------------------------------------------------------------
   email: scrivere qui la casella vera (viene usata in tutti
   i link "mailto" e nei moduli).
   social: scrivere gli indirizzi completi dei profili.
   Se un campo resta vuoto, il pulsante corrispondente sparisce.
   diretta: l'URL della live YouTube; se vuoto, il riquadro
   "Diretta" mostra solo il link al canale.
   ============================================================ */
window.GATSBY = {
  email: 'thegatsbyhideaway@gmail.com',
  telefono: '+39 352 004 9389',       /* per il tasto Chiama */
  whatsapp: '393520049389',           /* es. 393451234567 (senza +) */
  instagram: 'https://www.instagram.com/thegatsbyhideaway',   /* profilo Instagram */
  tiktok: 'https://www.tiktok.com/@thegatsbyhideaway',        /* profilo TikTok */
  facebook: 'https://www.facebook.com/thegatsbyhideaway',     /* pagina Facebook */
  youtube: 'https://www.youtube.com/@thegatsbyhideaway',      /* canale YouTube */
  diretta: '',                               /* URL live YouTube (evento/diretta) */
  ga4: ''                                    /* Google Analytics 4, es. G-XXXXXXX */
};

(function () {
  function pronto() {
    var G = window.GATSBY || {};

    /* email cliccabili */
    [].forEach.call(document.querySelectorAll('[data-email]'), function (a) {
      if (G.email) a.href = 'mailto:' + G.email;
      else a.style.display = 'none';
    });

    /* telefono (tasto Chiama) */
    [].forEach.call(document.querySelectorAll('[data-tel]'), function (a) {
      if (G.telefono) a.href = 'tel:' + String(G.telefono).replace(/\s+/g, '');
      else a.style.display = 'none';
    });

    /* WhatsApp */
    var num = String(G.whatsapp || '').replace(/\D/g, '');
    [].forEach.call(document.querySelectorAll('[data-wa]'), function (a) {
      if (!num) { a.style.display = 'none'; return; }
      var t = a.getAttribute('data-wa-testo') || '';
      a.href = 'https://wa.me/' + num + (t ? '?text=' + encodeURIComponent(t) : '');
    });

    /* social: nascondi se non configurati */
    var social = {
      instagram: '.social .ig',
      tiktok: '.social .tt',
      facebook: '.social .fb',
      youtube: '.social .yt'
    };
    Object.keys(social).forEach(function (k) {
      if (G[k]) {
        var el = document.querySelector(social[k]);
        if (el) el.href = G[k];
      } else {
        var e2 = document.querySelector(social[k]);
        if (e2) e2.style.display = 'none';
      }
    });

    /* diretta YouTube */
    var dir = document.getElementById('diretta-frame');
    if (dir && G.diretta) {
      dir.src = G.diretta;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pronto);
  else pronto();
})();
