/* ============================================================
   THE GATSBY HIDEAWAY · lingua IT/EN
   Selettore lingua: un dizionario di traduzioni per i testi
   marcati con data-i18n="chiave". Il toggle salva la scelta.
   ============================================================ */
window.I18N = {
  /* chiave: { it: "testo italiano", en: "english text" } */
  'nav.home': { it:'Home', en:'Home' },
  'nav.carta': { it:'La Carta', en:'The Menu' },
  'nav.spettacoli': { it:'Spettacoli', en:'Shows' },
  'nav.orari': { it:'Orari', en:'Hours' },
  'nav.trovarci': { it:'Come trovarci', en:'Find us' },
  'nav.suona': { it:'Suona con noi', en:'Play with us' },
  'nav.contatti': { it:'Contatti', en:'Contacts' },
  'nav.diretta': { it:'Diretta', en:'Live' },
  'nav.ospiti': { it:'Gli Ospiti', en:'The Guests' },

  'hero.h1': { it:'Non è solo jazz: è il passato che suona moderno.', en:'Not just jazz: it\'s the past sounding modern.' },
  'hero.sub': { it:'Un viaggio nel tempo tra Finestre nel Tempo incastonate nelle pareti, ritmi Electro-Swing di giorno e Swing contemporaneo, Gypsy Jazz e Piano Bar dal vivo di sera. Due sale, un\'unica anima anni Venti.', en:'A journey back in time through Time Windows framed on our walls, upbeat Electro-Swing by day and modern Swing, Gypsy Jazz, and live Piano Bar by night. Two floors, one Roaring Twenties soul.' },

  'btn.carta': { it:'Scopri la carta', en:'See the menu' },
  'btn.spettacoli': { it:'Gli spettacoli del mese', en:'This month\'s shows' },

  'anime.titolo': { it:'Il passato, in tre momenti', en:'The past, in three moments' },
  'anime.finestre.t': { it:'Le Finestre nel Tempo', en:'The Time Windows' },
  'anime.finestre.p': { it:'Gli schermi diventano veri quadri d\'epoca incastonati nelle cornici Art Déco: portali visivi che trasmettono scene anni \'20, video musicali rétro-moderni e riprese dal vivo tra un piano e l\'altro.', en:'Across our rooms, screens turn into vintage Art Deco framed paintings: visual portals playing 1920s scenes, retro-modern music videos, and live feeds between floors.' },
  'anime.pomeriggio.t': { it:'Pomeriggio · Electro-Swing', en:'Afternoon · Electro-Swing' },
  'anime.pomeriggio.p': { it:'16:00–19:00, Piano Superiore. Ritmo, energia e stile per turisti e giovani dal gusto ricercato: l\'Electro-Swing porta il battito moderno dei club dentro gli ottoni e lo swing degli anni Venti.', en:'4–7pm, Upper Lounge. Rhythm, energy, and style for curious travelers and trendsetters: Electro-Swing brings modern club grooves into 1920s brass and swing.' },
  'anime.sera.t': { it:'Sera · Modern Swing & Gypsy Jazz', en:'Evening · Modern Swing & Gypsy Jazz' },
  'anime.sera.p': { it:'Dopo le 21:00, Piano Superiore. Mashup moderni in chiave swing, chitarre manouche stile Hot Club e musica viva da ascoltare e vivere fino a notte.', en:'After 9pm, Upper Lounge. Modern swing mashups, Hot Club gypsy jazz, and lively music into the night.' },
  'anime.vip.t': { it:'Weekend · Il Rifugio Segreto', en:'Weekend · The Secret Hideout' },
  'anime.vip.p': { it:'Dalle 20:30, Sala VIP. Un salotto esclusivo in pietra viva con dress code, video d\'epoca selezionati, pianoforte a coda e jazz acustico per chi cerca riservatezza e cena d\'autore.', en:'From 8:30pm, VIP Room. An exclusive stone-walled lounge with dress code, curated vintage visuals, grand piano, and acoustic jazz for guests seeking privacy and fine dining.' },

  'orari.titolo': { it:'Quando ci trovi', en:'Opening hours' },
  'orari.sub': { it:'Orari della casa', en:'Our hours' },
  'orari.lun': { it:'Lunedì', en:'Monday' },
  'orari.mar': { it:'Martedì', en:'Tuesday' },
  'orari.mer': { it:'Mercoledì', en:'Wednesday' },
  'orari.gio': { it:'Giovedì', en:'Thursday' },
  'orari.ven': { it:'Venerdì', en:'Friday' },
  'orari.sab': { it:'Sabato', en:'Saturday' },
  'orari.dom': { it:'Domenica', en:'Sunday' },
  'orari.chiuso': { it:'Chiuso', en:'Closed' },

  'diretta.titolo': { it:'Diretta dalla sala', en:'Live from the lounge' },
  'ospiti.titolo': { it:'Gli ospiti del Gatsby', en:'The Gatsby guests' },
  'social.titolo': { it:'Restiamo in contatto', en:'Stay in touch' },
  'contatti.titolo': { it:'Contatti', en:'Contacts' },
};

(function(){
  function lang() {
    try { return localStorage.getItem('gh-lang') || 'it'; } catch(e){ return 'it'; }
  }
  function setLang(l) {
    try { localStorage.setItem('gh-lang', l); } catch(e){}
    apply(l);
    /* aggiorna i selettori */
    [].forEach.call(document.querySelectorAll('.lang-switch button'), function(b){
      b.classList.toggle('on', b.getAttribute('data-lang') === l);
    });
  }
  function apply(l) {
    var D = window.I18N || {};
    [].forEach.call(document.querySelectorAll('[data-i18n]'), function(el){
      var k = el.getAttribute('data-i18n');
      if (!D[k] || !D[k][l]) return;
      /* se l'elemento contiene solo testo, sostituisci; altrimenti
         sostituisci solo il primo nodo di testo (per lasciare <small>) */
      if (el.children.length === 0) {
        el.textContent = D[k][l];
      } else {
        var tn = el.childNodes[0];
        if (tn && tn.nodeType === 3) tn.nodeValue = D[k][l] + ' ';
        else { var t = document.createTextNode(D[k][l] + ' '); el.insertBefore(t, el.firstChild); }
      }
    });
    document.documentElement.lang = l;
  }
  /* costruisce i selettori lingua */
  function buildSwitches() {
    [].forEach.call(document.querySelectorAll('.lang-switch'), function(sw){
      var l = lang();
      sw.innerHTML = '<button data-lang="it"'+(l==='it'?' class="on"':'')+'>IT</button><button data-lang="en"'+(l==='en'?' class="on"':'')+'>EN</button>';
      sw.addEventListener('click', function(e){
        var b = e.target.closest('button');
        if (b) setLang(b.getAttribute('data-lang'));
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ apply(lang()); buildSwitches(); });
  else { apply(lang()); buildSwitches(); }
})();
