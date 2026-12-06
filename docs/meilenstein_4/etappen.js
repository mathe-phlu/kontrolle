/* ZUSAMMENGELEGT beim Bauen - nicht von Hand aendern.
   1. themen/meilenstein_4/etappen_m4.js
   2. themen/meilenstein_4/anbauten.js */

/* ───────── Meilenstein 4 · Rechnen in zwei Formen ─────────

   NEU (Rike, 2026-12-06). Spezifikation: themen/meilenstein_4/thema.md.

     Etappe 1  Rechnen: Tabelle wie Rikes Whiteboard - Ergebniskarte,
               weitere Loesungen ja/nein, «Was ist zu tun?»; Pruefen je
               Zelle, Tipp zum Aufdecken je Zeile.
     Etappe 2  Sortieren: Vierfeldertafel «z in … / w in …».
     Etappe 3  e^z und Log: EINE Ebene, z und w darin (Rike,
               2026-12-06: «so wie wir es immer hatten»). Zuschauen:
               z antippen, x wird zu e^x, y wird auf den Einheitskreis
               gewickelt, w liegt auf dem Strahl; die Rechnung daneben.
               Ueben: drei Sets e^z, drei Sets Log.
     Etappe 4  Wo liegt w? Zu jeder Rechnung das Ergebnis in der Ebene
               antippen, bei Wurzeln und Log alle Loesungen im Bild.

   GRUPPE (Rike, 2026-12-06: «wir brauchen auch noch die gefuehrte
   Version», «wie Meilenstein 3»): gemeinsames Brett, «Weiter» nimmt
   alle mit, Leitungsseite; dazu «Ich uebe allein». OHNE Aufnahme
   («es reicht ohne Aufnahme») - aufnahme.html wird beim Bau entfernt.
   Jede Etappe traegt sich trotzdem mit Pruefen und Tipps selbst.

   UEBERNOMMEN aus meilenstein_3/etappen_m3.js und anbauten.js
   (kopiert, nicht verlinkt - Meilenstein 3 ist draussen). */
const M4 = D.m4 || {};
/* «Ich uebe allein» (wie Meilenstein 3): ein eigener Speicherplatz, damit
   Allein-Ueben und Gruppe sich nicht gegenseitig den Tisch umlegen. */
const M3_ALLEIN_HIER = !new URLSearchParams(location.search).get('raum')
  && new URLSearchParams(location.search).get('allein') === '1';
try {
  ['getItem', 'setItem', 'removeItem'].forEach(k => {
    if (Object.prototype.hasOwnProperty.call(localStorage, k)) Storage.prototype.removeItem.call(localStorage, k);
  });
} catch(_) {}
if (M3_ALLEIN_HIER){
  try {
    const umleiten = k => k === _SPEICHER ? k + ':allein' : k;
    const P = Storage.prototype;
    const g = P.getItem, st = P.setItem, rm = P.removeItem;
    P.getItem = function(k){ return g.call(this, umleiten(k)); };
    P.setItem = function(k, v){ return st.call(this, umleiten(k), v); };
    P.removeItem = function(k){ return rm.call(this, umleiten(k)); };
  } catch(_) {}
}
const M4_SEITE = 0.845;              // Hoehe : Breite der Karten
const M4_KW = 104;                   // Kartenbreite in den Plaetzen

const STIL = `
.buehne.m4{align-items:stretch}
.buehne.m4 > .haelfte{flex:1 1 0;display:flex;flex-direction:column;overflow:hidden}
.buehne.m4 > .haelfte > .marke{position:static;flex:0 0 auto}
.buehne.m4 > .haelfte > .blatt{flex:1 1 auto;min-height:0;min-width:0;overflow:hidden}
.buehne.m4 > .haelfte.rechts{flex:1.9 1 0}
.buehne.m4.bau > .haelfte.rechts{flex:0.75 1 0}
.buehne.m4 > .haelfte:first-child > .blatt.tisch{background:#8a6a45 url(eiche.jpg) center/cover;
  border-radius:0;box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}
.buehne.m4 #feld{position:static;display:block;box-sizing:border-box;padding:2px 6px 8px;overflow:auto}
.buehne.m4 .paar > .k{width:var(--m4karte)}
.buehne.m4 .k{border-radius:0;background:transparent;box-shadow:none}
.buehne.m4 .k img{border-radius:0;
  filter:drop-shadow(0 1px 1.5px rgba(60,40,10,.22)) drop-shadow(0 4px 9px rgba(60,40,10,.22))}
.buehne.m4 .blatt[data-ort^="tisch"] > .k{width:var(--m4vorrat, var(--kb))}
.buehne.m4 .paar{position:relative;left:auto;top:auto;background:rgba(255,255,255,.55);
  border-radius:0;border:1px dashed rgba(0,0,0,.18);box-sizing:border-box}
.buehne.m4 .paar.ok{border:2px solid #3B8A4E;background:#E3F1E5}
.buehne.m4 .paar.nein{border:2px solid #B5452F;background:#F8E1DA}

.m4start{font-size:13.5px;color:var(--tinte);background:#F1EAF5;padding:5px 10px;margin:0 0 6px;
  border-left:4px solid var(--aktion)}
.m4tab{border-collapse:collapse;width:100%;font-size:13px}
.m4tab th{font-weight:600;font-size:12px;color:var(--matt);text-align:left;padding:3px 5px;
  border-bottom:1px solid rgba(0,0,0,.14);position:sticky;top:0;background:var(--karte,#fffefb);z-index:3}
.m4tab td{padding:4px 5px;border-bottom:1px solid rgba(0,0,0,.07);vertical-align:middle}
.m4tab td.rech img{width:92px;display:block;
  filter:drop-shadow(0 1px 1.5px rgba(60,40,10,.18))}
.m4ja{display:flex;gap:3px}
.m4ja button, .m4wahl button{font:inherit;font-size:12.5px;padding:3px 9px;border-radius:2px;cursor:pointer;
  border:1.4px solid var(--linie);background:#fff;color:var(--tinte)}
.m4ja button.an, .m4wahl button.an{border-color:var(--aktion);color:#fff;background:var(--aktion)}
.m4tab select{font:inherit;font-size:12px;max-width:220px;display:block;margin:2px 0;padding:2px;
  border:1px solid rgba(0,0,0,.25);border-radius:0;background:#fff}
.m4zeichen{display:inline-block;min-width:16px;font-weight:700;margin-left:3px}
.m4zeichen.ok{color:#3B8A4E}.m4zeichen.nein{color:#B5452F}
.m4tipp{font-size:12px;color:var(--tinte);background:#FFF8EC;border:1px solid rgba(0,0,0,.08);
  padding:3px 6px;margin-top:3px;max-width:260px}
.m4knopf{font:inherit;font-size:12.5px;padding:3px 12px;border-radius:2px;cursor:pointer;
  border:1.4px solid var(--aktion);background:#fff;color:var(--aktion)}
.m4knopf.voll{background:var(--aktion);color:#fff}
.m4knopf.leise{border-color:transparent;text-decoration:underline;color:var(--matt);padding:3px 4px}
.m4fuss{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0 4px}
.m4meldung{font-size:13.5px;color:var(--tinte)}
.m4meldung.ok{color:#2F6E3E;font-weight:600}

.m4tafel{display:grid;grid-template-columns:auto 1fr 1fr;gap:6px}
.m4tafel .kopf{font-size:13px;font-weight:600;color:var(--matt);padding:4px;align-self:end;text-align:center}
.m4tafel .zeile{font-size:13px;font-weight:600;color:var(--matt);writing-mode:vertical-rl;transform:rotate(180deg);
  text-align:center;padding:4px 2px}
.m4zone{background:#F1EAF5;border:1px solid rgba(0,0,0,.07);padding:6px;min-height:120px}
.m4zone.diag{background:#EAE2F1}
.m4gitter{display:grid;gap:4px;justify-content:start}
.m4gitter.feld{position:static;padding:0;border:none;background:none;height:auto;min-height:0}

.m4bau{display:flex;flex-direction:column;gap:6px;padding:4px 6px}
.m4bau svg{background:#fff;border:1px solid rgba(0,0,0,.08);width:100%;height:auto;touch-action:none}
.m4regler{display:grid;grid-template-columns:auto 1fr 4.2em;gap:4px 10px;align-items:center;font-size:13px}
.m4regler input[type=range]{width:100%}
.m4regler .w{font-variant-numeric:tabular-nums;text-align:right}
.m4ablesen{font-size:13px;color:var(--tinte);line-height:1.6;font-variant-numeric:tabular-nums}
.m4schritte{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px}
.m4schritte button{font:inherit;font-size:12.5px;padding:3px 10px;border-radius:2px;cursor:pointer;
  border:1.4px solid var(--linie);background:#fff;color:var(--tinte)}
.m4schritte button.an{border-color:var(--aktion);color:var(--aktion);font-weight:600}
.m4schritte button.fertig::after{content:' ✓';color:#3B8A4E}
.m4frage{font-size:14px;line-height:1.55;color:var(--tinte)}
.m4frage h4{margin:0 0 4px;font-size:15px}
.m4wahl{display:flex;flex-direction:column;gap:4px;margin:8px 0;align-items:flex-start}
.m4wahl button{text-align:left}
.m4rechnung{background:#fff;border:1px solid rgba(0,0,0,.1);padding:8px 12px;font-size:15px;line-height:1.9;margin:8px 0}
.m4rz.leise{opacity:.28}
.m4still{font-size:12.5px;color:var(--matt)}
.m4uzeile{padding:7px 0;border-bottom:1px solid rgba(0,0,0,.08)}
.m4uauf{margin-bottom:4px}
.m4uein{line-height:2.1}
.m4ueb input{font:inherit;font-size:13px;width:4.5em;padding:2px 4px;border:1px solid rgba(0,0,0,.25);border-radius:0}
.m4teile button{font-size:13.5px}
.m4rliste button.fertig::after{content:' ✓';color:#3B8A4E}
.m4zus{max-width:760px;margin:0 auto;padding:10px 16px;font-size:14.5px;line-height:1.6;color:var(--tinte)}
.m4zus textarea{width:100%;min-height:90px;font:inherit;font-size:14px;padding:6px;box-sizing:border-box;
  border:1px solid rgba(0,0,0,.25);border-radius:0}
.m4auf{background:#F1EAF5;border-left:4px solid var(--aktion);padding:8px 12px;margin-top:10px}
.m4auf table{border-collapse:collapse;margin:6px 0;font-size:13.5px}
.m4auf td, .m4auf th{border:1px solid rgba(0,0,0,.15);padding:4px 8px;text-align:left}

.m3leitstreifen{flex-basis:100%;display:flex;gap:10px;align-items:center;flex-wrap:wrap;
  background:#2b2622;color:#fff;font-size:12.5px;padding:5px 10px;margin-top:4px}
.m3leitstreifen .leitmarke{font-weight:700;letter-spacing:.03em}
.m3privatband{flex-basis:100%;display:flex;gap:10px;align-items:center;flex-wrap:wrap;
  margin-top:6px;padding:6px 10px;border-radius:0;background:#FFF1C9;
  border:1px solid #E0B44A;font-size:13.5px;color:var(--tinte)}
.m3privatband .knopf{font-size:12.5px;padding:3px 12px}
body.m3privat .auftrag .knopf.weiter{display:none}
.m3zeile{flex-basis:100%;display:flex;gap:8px;flex-wrap:wrap;align-items:stretch}
.m3zeile:empty{display:none}
.m3zeile > *{margin:0 !important;flex:0 1 auto !important}
.m3wie{display:inline-block;padding:1px 9px;font-size:12px;font-weight:600;
  border:1.4px solid var(--matt);color:var(--matt);white-space:nowrap}
.m3wie.alleinarbeit{border-color:#2b2622;color:#fff;background:#2b2622}
.auftrag{flex-wrap:wrap;align-items:center;row-gap:6px}
.auftrag .titel{flex:0 0 auto}
.auftrag .text{flex:1 1 320px}
.auftrag .knopf.weiter{font-size:12.5px;padding:3px 12px;white-space:nowrap;flex:0 0 auto;margin-left:10px}
.start .pate{display:flex;align-items:center;gap:14px;margin-bottom:18px}
.start .gruppengitter{display:grid;grid-template-columns:repeat(5,1fr);
  gap:8px;max-width:340px;margin:16px 0 6px}
.start .gruppengitter button{font:inherit;font-size:16px;padding:10px 0;
  border:1px solid var(--linie);background:var(--karte);border-radius:10px;
  cursor:pointer;color:var(--tinte)}
.start .gruppengitter button:hover{border-color:var(--akzent);color:var(--akzent)}
.start .andere{font:inherit;font-size:13.5px;background:none;border:none;
  color:var(--matt);text-decoration:underline;cursor:pointer;padding:0}
.start .anderefeld{display:flex;gap:8px;align-items:center;margin-top:10px}
.start .anderefeld[hidden]{display:none}
.start .anderefeld input{font:inherit;font-size:15px;width:5.5em;padding:7px 9px;
  border:1px solid var(--linie);border-radius:8px;background:var(--karte)}
`;

function stilSetzen(){
  if (document.getElementById('m4stil')) return;
  const t = document.createElement('style');
  t.id = 'm4stil'; t.textContent = STIL;
  document.head.appendChild(t);
}
stilSetzen();

/* Die Startzahl, einmal fuer alle Etappen. */
const M4_START_HTML = `Startzahl: <i>z</i> = √2 + √2&#8239;<i>i</i> = 2·cis(45°) = 2<i>e</i><sup><i>i</i>π/4</sup>`;

function m4Auftrag(i){
  const a = D.etappen[i];
  return {rang: a.rang, titel: a.name, text: a.auftrag};
}

/* Buehne mit zwei Haelften - wie Meilenstein 3. `tisch`: linke Haelfte
   ist ein Kartentisch (Eiche) oder ein gewoehnliches Blatt. */
function m4Buehne(auftrag, links, rechtsName, leiste){
  const b = document.getElementById('buehne');
  window._nachAblegen = null;
  b.innerHTML = `
    <div class="auftrag"><span class="rang">${auftrag.rang}</span>
      <span class="titel">${auftrag.titel}</span>
      <span class="text">${auftrag.text}</span></div>
    <div class="buehne m4">
      <div class="haelfte" id="hal${links.id}">
        <div class="marke">${links.name}</div>
        <div class="blatt ${links.tisch ? 'tisch' : ''}" id="feld${links.id}" ${links.tisch ? `data-ort="tisch${links.id}"` : ''}></div>
      </div>
      <div class="haelfte rechts">
        <div class="marke">${rechtsName}</div>
        <div class="blatt" id="feld"></div>
      </div>
    </div>
    <div class="leiste">${leiste || ''}</div>`;
  _griffeSetzen(b, _teilungSchluessel(auftrag));
  _leisteChrome(b);
}

function m4Platz(ort, breite, hoehe){
  const p = document.createElement('div');
  p.className = 'paar';
  p.dataset.ort = ort;
  p.dataset.fasst = '1';
  p.style.width = breite + 'px';
  p.style.height = hoehe + 'px';
  return p;
}

function m4zufall(saat){
  let x = (saat * 7919) % 233280;
  return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
}

/* Der Tisch links: feste Plaetze ohne Ueberlappen (wie Meilenstein 3). */
function m4Tisch(tisch, ids, saat){
  const HEIM = {};
  const z = m4zufall(saat);
  ids.slice().sort().map(id => [z(), id]).sort((a, b) => a[0] - b[0])
    .forEach(([, id], i) => { HEIM[id] = i; });
  let SP = 3, W = 80;
  function breite(){
    const luft = 6, B = tisch.clientWidth - 16, H = tisch.clientHeight - 12;
    let beste = 0;
    for (let c = 1; c <= 6; c++){
      const r = Math.ceil(ids.length / c);
      const w = Math.min((B - (c - 1) * luft) / c, (H / r - luft) / M4_SEITE);
      if (w > beste){ beste = w; SP = c; }
    }
    W = Math.max(60, Math.floor(Math.min(150, beste)));
    tisch.style.setProperty('--m4vorrat', W + 'px');
    return W;
  }
  function ordnen(){
    const luft = 6, h = W * M4_SEITE;
    const da = [...tisch.querySelectorAll(':scope > .k')]
      .sort((a, b) => (HEIM[a.dataset.id] || 0) - (HEIM[b.dataset.id] || 0));
    da.forEach((el, i) => {
      el._rot = 0;
      el._x = 8 + (i % SP) * (W + luft);
      el._y = 6 + Math.floor(i / SP) * (h + luft);
      pos(el);
      const s = stand.karten[el.dataset.id];
      if (s && s.ort === tisch.dataset.ort){ s.x = el._x; s.y = el._y; s.rot = 0; }
    });
  }
  return {breite, ordnen};
}

/* Karten auf ihre Orte; was keinen Ort findet, liegt auf dem Tisch. */
function m4Verteilen(els, tisch){
  Object.values(els).forEach(el => {
    const s = stand.karten[el.dataset.id];
    const ziel = s && s.ort && !s.ort.startsWith('tisch')
      && document.querySelector(`.buehne [data-ort="${CSS.escape(s.ort)}"]`);
    if (ziel){ ziel.prepend(el); el._x = 4; el._y = 4; el._rot = 0; pos(el); }
    else {
      tisch.appendChild(el);
      stand.karten[el.dataset.id] = {ort: tisch.dataset.ort, x: 0, y: 0, rot: 0};
    }
  });
}

function m4Bald(fn){
  let erledigt = false;
  const los1 = () => { if (!erledigt){ erledigt = true; fn(); } };
  requestAnimationFrame(los1);
  setTimeout(los1, 60);
}

/* Wo liegt Karte `id` gerade? Den Ort aus dem Stand. */
function m4Ort(id){ const s = stand.karten[id]; return s && s.ort || ''; }
const _m4uhr = {};
function m4T(k, w){
  if (w === undefined) return stand.texte[k] || '';
  const v = String(w);
  if ((stand.texte[k] || '') === v) return;           // nichts Neues: nichts melden
  stand.texte[k] = v; sichern();
  /* Gruppe: aufs Brett, wie m3Wert in Meilenstein 3. Geschickt wird der
     Wert vom Aufruf, nicht stand.texte beim Ablauf der Uhr. */
  clearTimeout(_m4uhr[k]);
  _m4uhr[k] = setTimeout(() => {
    if (window.GEMEINSAM && GEMEINSAM.wert) GEMEINSAM.wert(k, v);
  }, 250);
}
/* Ein Wert kommt vom Brett: die Etappe zeichnet ihren beweglichen Teil neu. */
window._m3wert = name => { if (window._m4auffrischen) window._m4auffrischen(name); };
window.KASPER_GEMEINSAM_NORM = s => s.ort && s.ort.startsWith('tisch') ? {ort: s.ort, x: 0, y: 0, rot: 0} : s;

/* ══════════════════ Etappe 1 · Rechnen ══════════════════ */
function etappeRechnen(i){
  m4Buehne(m4Auftrag(i), {id: 'E', name: 'Ergebniskarten', tisch: true},
           'Rechnung · Ergebnis · weitere Lösungen? · Was ist zu tun?');
  const feld = document.getElementById('feld');
  const tisch = document.getElementById('feldE');
  const R = M4.rechnungen;
  window._zustaendig = id => M4.ergebnisse.includes(id);

  const els = {};
  M4.ergebnisse.forEach(id => { els[id] = karte(id); });
  const T = m4Tisch(tisch, M4.ergebnisse, 4);

  const optionen = M4.tun.map(g => `<optgroup label="${g.gruppe}">${
    g.wahl.map(w => `<option value="${w.id}">${w.text}</option>`).join('')}</optgroup>`).join('');

  function zeichnen(){
    const kw = M4_KW, kh = Math.round(kw * M4_SEITE);
    Object.values(els).forEach(el => { if (el.parentElement) el.remove(); });
    feld.style.setProperty('--m4karte', kw + 'px');
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>
      <table class="m4tab"><thead><tr><th>Rechnung</th><th>Ergebnis</th>
      <th>Weitere Lösungen?</th><th>Was ist zu tun?</th><th></th></tr></thead><tbody></tbody></table>
      <div class="m4fuss"><button class="m4knopf voll" id="m4pruefen1">Prüfen</button>
      <span class="m4meldung" id="m4meldung1"></span></div>`;
    const tb = feld.querySelector('tbody');
    R.forEach(r => {
      const tr = document.createElement('tr');
      tr.dataset.r = r.id;
      tr.innerHTML = `<td class="rech"><img src="karten/${r.id}.svg" alt="${r.name}"></td>
        <td class="erg"></td>
        <td><div class="m4ja"><button data-w="ja">ja</button><button data-w="nein">nein</button></div>
          <span class="m4zeichen" data-z="w"></span></td>
        <td><select data-t="0"><option value="">— wählen —</option>${optionen}</select>
            <select data-t="1"><option value="">— wählen —</option>${optionen}</select>
            <span class="m4zeichen" data-z="t"></span></td>
        <td><button class="m4knopf leise" data-tipp>Tipp</button><div class="m4tippbox"></div></td>`;
      const p = m4Platz('e1-' + r.id, kw + 6, kh + 6);
      const zelle = tr.querySelector('.erg');
      zelle.appendChild(p);
      const z = document.createElement('span');
      z.className = 'm4zeichen'; z.dataset.z = 'e';
      zelle.appendChild(z);
      tr.querySelectorAll('.m4ja button').forEach(bt => {
        bt.onclick = () => { m4T('m4w:' + r.id, bt.dataset.w); m4T('m4p1', ''); zeilen(); };
      });
      tr.querySelectorAll('select').forEach(s => {
        s.value = m4T('m4t:' + r.id + ':' + s.dataset.t);
        s.onchange = () => { m4T('m4t:' + r.id + ':' + s.dataset.t, s.value); m4T('m4p1', ''); zeilen(); };
      });
      tr.querySelector('[data-tipp]').onclick = () => {
        const n = Math.min(2, Number(m4T('m4tipp:' + r.id) || 0) + 1);
        m4T('m4tipp:' + r.id, String(n)); zeilen();
      };
      tb.appendChild(tr);
    });
    feld.querySelector('#m4pruefen1').onclick = () => { m4T('m4p1', '1'); zeilen(); };
    T.breite();
    m4Verteilen(els, tisch);
    T.ordnen();
    zeilen();
  }

  function urteil(r){
    const k = [...Object.keys(stand.karten)].find(id => m4Ort(id) === 'e1-' + r.id);
    const e = k ? M4.richtig[k] === r.id : null;
    const wv = m4T('m4w:' + r.id);
    const w = wv ? (wv === 'ja') === r.weitere : null;
    const a = m4T('m4t:' + r.id + ':0'), b = m4T('m4t:' + r.id + ':1');
    const t = (a && b) ? r.tun.some(([x, y]) => (a === x && b === y) || (a === y && b === x)) : null;
    return {e, w, t};
  }

  function zeilen(){
    const geprueft = m4T('m4p1') === '1';
    let alle = true, offen = 0;
    R.forEach(r => {
      const tr = feld.querySelector(`tr[data-r="${r.id}"]`);
      if (!tr) return;
      const wv = m4T('m4w:' + r.id);
      tr.querySelectorAll('.m4ja button').forEach(bt => bt.classList.toggle('an', bt.dataset.w === wv));
      const u = urteil(r);
      [['e', u.e], ['w', u.w], ['t', u.t]].forEach(([n, v]) => {
        const z = tr.querySelector(`[data-z="${n}"]`);
        z.className = 'm4zeichen' + (geprueft && v !== null ? (v ? ' ok' : ' nein') : '');
        z.textContent = geprueft && v !== null ? (v ? '✓' : '✗') : '';
        if (v !== true) alle = false;
        if (v === null) offen++;
      });
      const p = tr.querySelector('.paar');
      p.classList.toggle('ok', geprueft && u.e === true);
      p.classList.toggle('nein', geprueft && u.e === false);
      const n = Number(m4T('m4tipp:' + r.id) || 0);
      tr.querySelector('.m4tippbox').innerHTML = r.tipp.slice(0, n)
        .map((t, j) => `<div class="m4tipp">${j ? '<b>Rechenweg:</b> ' : ''}${t}</div>`).join('');
      tr.querySelector('[data-tipp]').textContent = n === 0 ? 'Tipp' : n === 1 ? 'Rechenweg' : '';
    });
    const m = feld.querySelector('#m4meldung1');
    m.className = 'm4meldung' + (geprueft && alle ? ' ok' : '');
    m.textContent = !geprueft ? '' : alle
      ? 'Alles richtig. Die beiden übrigen Karten passen zu keiner Rechnung — welcher Fehler steckt jeweils darin?'
      : offen ? `Noch ${offen} Felder leer. ✗ heisst: noch einmal überlegen.`
              : '✗ heisst: noch einmal überlegen. Ein Tipp hilft weiter.';
  }

  window._nachAblegen = () => { T.ordnen(); m4T('m4p1', ''); zeilen(); };
  window._m3neu = () => { m4Verteilen(els, tisch); T.ordnen(); zeilen(); };
  window._m4auffrischen = () => {
    feld.querySelectorAll('tr[data-r] select').forEach(s => {
      if (document.activeElement !== s) s.value = m4T('m4t:' + s.closest('tr').dataset.r + ':' + s.dataset.t);
    });
    zeilen();
  };
  m4Bald(zeichnen);
  const neu = () => { T.breite(); T.ordnen(); };
  window.addEventListener('resize', neu);
  window._m4weg = () => window.removeEventListener('resize', neu);
}

/* ══════════════════ Etappe 2 · Sortieren ══════════════════ */
function etappeSortieren(i){
  m4Buehne(m4Auftrag(i), {id: 'R', name: 'Die Rechnungen', tisch: true},
           'In welcher Form z? In welcher Form w?');
  const feld = document.getElementById('feld');
  const tisch = document.getElementById('feldR');
  const R = M4.rechnungen;
  const ids = R.map(r => r.id);
  window._zustaendig = id => ids.includes(id);
  const els = {};
  ids.forEach(id => { els[id] = karte(id); });
  const T = m4Tisch(tisch, ids, 7);
  const PLAETZE = 8, SP = 4;

  function zeichnen(){
    Object.values(els).forEach(el => { if (el.parentElement) el.remove(); });
    const B = feld.clientWidth - 40 - 2 * 6 - 2 * 14;
    const kw = Math.max(60, Math.min(M4_KW, Math.floor(B / 2 / SP - 8)));
    const kh = Math.round(kw * M4_SEITE);
    feld.style.setProperty('--m4karte', kw + 'px');
    const zone = f => `<div class="m4zone ${f.id === 'nn' || f.id === 'pp' ? 'diag' : ''}">
      <div class="m4gitter feld" data-ort="e2-${f.id}" style="grid-template-columns:repeat(${SP}, ${kw + 6}px)"></div></div>`;
    const F = Object.fromEntries(M4.felder.map(f => [f.id, f]));
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>
      <div class="m4tafel">
        <div></div><div class="kopf">w in Normalform</div><div class="kopf">w in Polarform</div>
        <div class="zeile">z in Normalform</div>${zone(F.nn)}${zone(F.np)}
        <div class="zeile">z in Polarform</div>${zone(F.pn)}${zone(F.pp)}
      </div>
      <div class="m4fuss"><button class="m4knopf voll" id="m4pruefen2">Prüfen</button>
      <span class="m4meldung" id="m4meldung2"></span></div>`;
    feld.querySelectorAll('.m4gitter').forEach(g => {
      for (let k = 0; k < PLAETZE; k++)
        g.appendChild(m4Platz(g.dataset.ort + '/' + k, kw + 6, kh + 6));
    });
    feld.querySelector('#m4pruefen2').onclick = () => { m4T('m4p2', '1'); marken(); };
    T.breite();
    m4Verteilen(els, tisch);
    T.ordnen();
    marken();
  }

  function marken(){
    const geprueft = m4T('m4p2') === '1';
    let richtig = 0, gelegt = 0;
    R.forEach(r => {
      const ort = m4Ort(r.id);
      const el = els[r.id];
      const p = el.parentElement && el.parentElement.classList.contains('paar') ? el.parentElement : null;
      if (!ort.startsWith('e2-')) return;
      gelegt++;
      const fid = ort.slice(3).split('/')[0];
      const ok = r.feld.includes(fid);
      if (ok) richtig++;
      if (p){ p.classList.toggle('ok', geprueft && ok); p.classList.toggle('nein', geprueft && !ok); }
    });
    feld.querySelectorAll('.paar').forEach(p => { if (!p.querySelector('.k')) p.classList.remove('ok', 'nein'); });
    const m = feld.querySelector('#m4meldung2');
    const alle = richtig === R.length;
    m.className = 'm4meldung' + (geprueft && alle ? ' ok' : '');
    m.textContent = !geprueft ? '' : alle
      ? 'Alles richtig. Vier Rechnungen hätten auch ins andere dunkle Feld gepasst — welche, und warum? Und: Welche Rechnungen wechseln die Form?'
      : gelegt < R.length ? `Noch ${R.length - gelegt} Karten auf dem Tisch. Rot heisst: noch einmal überlegen.`
                         : 'Rot heisst: noch einmal überlegen. Schauen Sie in Etappe 1, in welcher Form Sie gerechnet haben.';
  }

  window._nachAblegen = () => { T.ordnen(); m4T('m4p2', ''); marken(); };
  window._m3neu = () => { m4Verteilen(els, tisch); T.ordnen(); marken(); };
  window._m4auffrischen = () => marken();
  m4Bald(zeichnen);
  const neu = () => zeichnen();
  window.addEventListener('resize', neu);
  window._m4weg = () => window.removeEventListener('resize', neu);
}

/* ══════════════════ Eine Ebene fuer Etappe 3 und 4 ══════════════════
   GEAENDERT (Rike, 2026-12-06): «dass wir die z- und w-Ebene
   übereinander legen, so wie wir es immer hatten. Also nicht zwei
   verschiedene Ebenen.» Eine Gaussche Ebene, z und w darin. */
const M4NS = 'http://www.w3.org/2000/svg';
const M4F = {teal: '#1D7F62', rot: '#C2562F', lila: '#7A5AA6', tinte: '#2d2924', matt: '#6c6357'};
const m4f = (n, d = 2) => (Math.abs(n) < 0.5 * Math.pow(10, -d) ? 0 : n).toFixed(d).replace('.', ',').replace('-', '−');
const m4kz = (a, b) => `${m4f(a)} ${b < 0 ? '−' : '+'} ${m4f(Math.abs(b))}<i>i</i>`;
const m4grad = y => ((y * 180 / Math.PI) % 360 + 360) % 360;
function m4Zahl(t){ const v = parseFloat(String(t).replace(',', '.').replace('−', '-')); return isFinite(v) ? v : null; }

function m4Ebene(svg, G){
  /* G = Fenster (Einheiten bis zum Rand). Liefert Zeichenhelfer. */
  const N = 520, s = (N / 2 - 14) / G, o = N / 2;
  svg.setAttribute('viewBox', `0 0 ${N} ${N}`);
  const P = (x, y) => [o + x * s, o - y * s];
  const el = (t, a, p) => { const e = document.createElementNS(M4NS, t); for (const k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; };
  const txt = (x, y, t, a) => { const e = el('text', Object.assign({x, y, 'font-size': 14, fill: M4F.matt}, a || {})); e.textContent = t; return e; };
  function grund(){
    svg.innerHTML = '';
    for (let k = -Math.floor(G); k <= G; k++){
      if (!k) continue;
      el('line', {x1: P(k, 0)[0], y1: 0, x2: P(k, 0)[0], y2: N, stroke: '#eee6da'});
      el('line', {x1: 0, y1: P(0, k)[1], x2: N, y2: P(0, k)[1], stroke: '#eee6da'});
      if (k % (G > 6 ? 2 : 1) === 0){
        txt(P(k, 0)[0], o + 16, String(k).replace('-', '−'), {'text-anchor': 'middle', 'font-size': 12});
        txt(o - 6, P(0, k)[1] + 4, String(k).replace('-', '−') + 'i', {'text-anchor': 'end', 'font-size': 12});
      }
    }
    el('line', {x1: 0, y1: o, x2: N, y2: o, stroke: '#9c948a'});
    el('line', {x1: o, y1: 0, x2: o, y2: N, stroke: '#9c948a'});
    el('circle', {cx: o, cy: o, r: s, fill: 'none', stroke: '#9c948a', 'stroke-dasharray': '4 4'});
  }
  function punkt(x, y, farbe, r, name){
    const [a, b] = P(x, y);
    el('circle', {cx: a, cy: b, r: r || 5, fill: farbe});
    if (name) txt(a + 8, b - 8, name, {fill: farbe, 'font-weight': 600});
  }
  function strecke(x1, y1, x2, y2, farbe, breite, strich){
    const [a, b] = P(x1, y1), [c, d] = P(x2, y2);
    el('line', {x1: a, y1: b, x2: c, y2: d, stroke: farbe, 'stroke-width': breite || 2, 'stroke-linecap': 'round',
                'stroke-dasharray': strich || ''});
  }
  function kreis(r, farbe, strich){ el('circle', {cx: o, cy: o, r: r * s, fill: 'none', stroke: farbe, 'stroke-width': 2, 'stroke-dasharray': strich || ''}); }
  function zug(pts, farbe, breite){
    el('polyline', {points: pts.map(([x, y]) => P(x, y).map(v => v.toFixed(1)).join(',')).join(' '),
                    fill: 'none', stroke: farbe, 'stroke-width': breite || 3, 'stroke-linecap': 'round'});
  }
  function wo(e){
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    return [(q.x - o) / s, (o - q.y) / s];
  }
  return {grund, punkt, strecke, kreis, zug, txt, P, wo, el};
}

/* ══════════════════ Etappe 3 · e^z und Log ══════════════════
   Rike, 2026-12-06: «einen beliebigen Punkt einzeichnen ... der Punkt z,
   die x- und der y-Wert markiert, und nebendran die Rechnung. Man rechnet
   e hoch x, das ist die Länge, und e hoch iy, das ist der Winkel, cis y.
   ... ich will wirklich sehen, wie das x zu e hoch x wird und wie das y
   genommen und auf dem Einheitskreis abgelegt wird.» Dazu: «ein
   beliebiges Set auswählen und jeweils e hoch z ausrechnen ... und das
   Gleiche umgekehrt für den Logarithmus.»

   Drei Teile, oben umschaltbar: Zuschauen · Üben e^z · Üben Log. */
const M4_BILD = ['z einzeichnen', 'x wird zu eˣ', 'y auf den Einheitskreis', 'w = eˣ · cis(y)'];

function etappeKonstruieren(i){
  m4Buehne(m4Auftrag(i), {id: 'K', name: 'Gausssche Ebene', tisch: false}, '');
  document.querySelector('.buehne.m4').classList.add('bau');
  const links = document.getElementById('feldK');
  const feld = document.getElementById('feld');
  window._zustaendig = () => false;
  links.style.overflow = 'auto';
  links.innerHTML = `<div class="m4bau"><svg id="m4svg"></svg></div>`;
  const svg = links.querySelector('#m4svg');
  const E = m4Ebene(svg, 5.5);
  let anim = null;                     // laufende Bewegung
  const halt = () => { if (anim){ cancelAnimationFrame(anim); anim = null; } };

  const teil = () => m4T('m4teil') || 'zu';
  const zx = () => Number(m4T('m4x') || 1.41), zy = () => Number(m4T('m4y') || 1.41);

  /* ---------- Zuschauen ---------- */
  function bild(schritt, t){
    /* t in [0,1]: wie weit die Bewegung des aktuellen Schritts ist. */
    const x = zx(), y = zy(), r = Math.exp(x);
    E.grund();
    // z mit x und y
    E.strecke(0, 0, x, 0, M4F.teal, 4);
    if (schritt < 2) E.strecke(x, 0, x, y, M4F.rot, 4);
    else E.strecke(x, 0, x, y, M4F.rot, 1.5, '4 4');
    E.punkt(x, y, M4F.tinte, 5, 'z');
    if (schritt >= 1){
      // x wandert auf der reellen Achse zu e^x, dann waechst der Kreis
      const u = schritt === 1 ? Math.min(1, t * 1.6) : 1;
      const p = x + (r - x) * u;
      E.strecke(x, 0, p, 0, M4F.teal, 1.5, '3 3');
      E.punkt(p, 0, M4F.teal, 6, u >= 1 ? 'eˣ' : '');
      if (schritt > 1 || t > 0.62){
        const v = schritt === 1 ? Math.min(1, (t - 0.62) / 0.38) : 1;
        const n = 60, pts = [];
        for (let k = 0; k <= n; k++){ const a = 2 * Math.PI * v * k / n; pts.push([r * Math.cos(a), r * Math.sin(a)]); }
        E.zug(pts, M4F.teal, 2);
      }
    }
    if (schritt >= 2){
      /* y: erst von der imaginaeren Achse an die Tangente x = 1 (dort
         beruehrt sie den Einheitskreis im Punkt 1), dann wickelt sie sich
         auf den Kreis - die Bogenlaenge IST der Winkel. */
      const u = schritt === 2 ? t : 1;
      const schub = Math.min(1, u / 0.3), wickel = Math.max(0, (u - 0.3) / 0.7);
      if (wickel === 0){
        const xs = schub;                       // 0 -> 1
        E.strecke(xs, 0, xs, y, M4F.rot, 4);
      } else {
        const b = y * wickel, n = Math.max(12, Math.ceil(Math.abs(b) * 20)), pts = [];
        for (let k = 0; k <= n; k++){ const a = b * k / n; pts.push([Math.cos(a), Math.sin(a)]); }
        E.zug(pts, M4F.rot, 4);
        // der Rest liegt noch gerade auf der Tangente im Punkt cis(b)
        const rest = y - b, c = Math.cos(b), s_ = Math.sin(b);
        E.strecke(c, s_, c - rest * s_, s_ + rest * c, M4F.rot, 4);
      }
      if (u >= 1) E.punkt(Math.cos(y), Math.sin(y), M4F.rot, 6, 'cis(y)');
    }
    if (schritt >= 3){
      const v = schritt === 3 ? Math.min(1, t) : 1;
      const c = Math.cos(zy()), s_ = Math.sin(zy());
      E.strecke(0, 0, 5.4 * c, 5.4 * s_, '#9c948a', 1, '5 4');
      E.strecke(0, 0, r * c * v, r * s_ * v, M4F.lila, 3);
      if (v >= 1) E.punkt(r * c, r * s_, M4F.lila, 7, 'w = eᶻ');
    }
  }
  function rechnung(schritt){
    const x = zx(), y = zy(), r = Math.exp(x), g = m4grad(y);
    const z = (k, html) => `<div class="m4rz ${schritt >= k ? '' : 'leise'}">${html}</div>`;
    return `<div class="m4rechnung">
      ${z(0, `<i>z</i> = ${m4kz(x, y)} &nbsp; also <span style="color:${M4F.teal}"><i>x</i> = ${m4f(x)}</span>,
          <span style="color:${M4F.rot}"><i>y</i> = ${m4f(y)}</span>`)}
      ${z(0, `<i>e<sup>z</sup></i> = <i>e</i><sup><span style="color:${M4F.teal}"><i>x</i></span> + <span style="color:${M4F.rot}"><i>iy</i></span></sup>
          = <span style="color:${M4F.teal}"><i>e<sup>x</sup></i></span> · <span style="color:${M4F.rot}"><i>e<sup>iy</sup></i></span>`)}
      ${z(1, `<span style="color:${M4F.teal}"><b>Länge:</b> <i>e<sup>x</sup></i> = <i>e</i><sup>${m4f(x)}</sup> = ${m4f(r)}</span>`)}
      ${z(2, `<span style="color:${M4F.rot}"><b>Winkel:</b> <i>e<sup>iy</sup></i> = cis(<i>y</i>) = cis(${m4f(y)}) — ein Bogen der Länge ${m4f(y)}
          auf dem Einheitskreis, das sind ${m4f(g, 0)}°</span>`)}
      ${z(3, `<span style="color:${M4F.lila}"><b><i>w</i> = ${m4f(r)} · cis(${m4f(g, 0)}°) ≈ ${m4kz(r * Math.cos(y), r * Math.sin(y))}</b></span>`)}
    </div>`;
  }
  function zuschauen(){
    const schritt = Math.max(0, Math.min(3, Number(m4T('m4s')) || 0));
    feld.querySelector('#m4teilinhalt').innerHTML = `
      <p class="m4frage">Tippen Sie in die Ebene: Dort liegt <i>z</i>. Dann gehen Sie Schritt für Schritt
        und sehen, wie aus <i>z</i> der Punkt <i>w</i> = <i>e<sup>z</sup></i> wird.</p>
      <div class="m4schritte">${M4_BILD.map((n, k) => `<button data-s="${k}" class="${k === schritt ? 'an' : ''}">${k + 1} · ${n}</button>`).join('')}</div>
      ${rechnung(schritt)}
      <div class="m4fuss">${schritt < 3 ? `<button class="m4knopf voll" id="m4weiterbild">Nächster Schritt ▶</button>` : ''}
        <button class="m4knopf" id="m4nochmal">Nochmal ansehen</button></div>
      <p class="m4still">Tipp: Wählen Sie auch ein <i>z</i> mit negativem <i>x</i> oder negativem <i>y</i>.</p>`;
    /* FEHLERBEHOBEN: nur die Schrittknoepfe - '.m4schritte button' traf auch
       die Umschalter oben (Zuschauen / Ueben), zeige(NaN). */
    feld.querySelectorAll('[data-s]').forEach(b => b.onclick = () => zeige(Number(b.dataset.s)));
    const w = feld.querySelector('#m4weiterbild'); if (w) w.onclick = () => zeige(schritt + 1);
    feld.querySelector('#m4nochmal').onclick = () => { zeige(0); setTimeout(() => zeige(1), 400); };
  }
  function zeige(schritt, still){
    halt();
    m4T('m4s', String(schritt));
    zuschauen();
    if (still || schritt === 0){ bild(schritt, 1); return; }
    const dauer = schritt === 2 ? 2600 : 1600, t0 = performance.now();
    const lauf = now => {
      const t = Math.min(1, (now - t0) / dauer);
      bild(schritt, t);
      anim = t < 1 ? requestAnimationFrame(lauf) : null;
    };
    anim = requestAnimationFrame(lauf);
  }

  /* ---------- Ueben ---------- */
  const U = M4.uebungen;
  function ueben(art){
    const set = Number(m4T('m4set' + art) || 0);
    const A = (art === 'exp' ? U.exp : U.log)[set];
    const zeilen = A.map((a, k) => {
      const key = `m4u:${art}:${set}:${k}`;
      const v1 = m4T(key + ':1'), v2 = m4T(key + ':2'), gepr = m4T(key + ':p') === '1';
      let ok1 = null, ok2 = null;
      if (gepr){
        if (art === 'exp'){
          const b = m4Zahl(v1), g = m4Zahl(v2);
          ok1 = b !== null && Math.abs(b - a.betrag) <= Math.max(0.02, 0.01 * a.betrag);
          ok2 = g !== null && Math.abs(((g - a.grad) % 360 + 540) % 360 - 180) <= 1.5;
        } else {
          const re = m4Zahl(v1), im = m4Zahl(v2);
          ok1 = re !== null && Math.abs(re - a.re) <= 0.02;
          const d = im === null ? 9 : (im - a.im) / (2 * Math.PI);
          ok2 = im !== null && Math.abs(d - Math.round(d)) * 2 * Math.PI <= 0.03;
        }
      }
      const zei = v => v === null ? '' : `<span class="m4zeichen ${v ? 'ok' : 'nein'}">${v ? '✓' : '✗'}</span>`;
      const aufgabe = art === 'exp'
        ? `<i>z</i> = ${m4kz(a.x, a.y)}`
        : `<i>w</i> = ${m4f(a.betrag)} · cis(${m4f(a.grad, 0)}°)`;
      const felder = art === 'exp'
        ? `Länge <input data-k="${key}:1" value="${v1}" size="5">${zei(ok1)} &nbsp; Winkel <input data-k="${key}:2" value="${v2}" size="5"> °${zei(ok2)}`
        : `<i>x</i> = <input data-k="${key}:1" value="${v1}" size="5">${zei(ok1)} &nbsp; <i>y</i> = <input data-k="${key}:2" value="${v2}" size="5">${zei(ok2)}`;
      return `<div class="m4uzeile"><div class="m4uauf"><b>${k + 1}</b> &nbsp; ${aufgabe}</div>
        <div class="m4uein">${felder} <button class="m4knopf" data-pruef="${key}">Prüfen</button></div></div>`;
    }).join('');
    const erkl = art === 'exp'
      ? `Rechnen Sie <i>e<sup>z</sup></i> aus: die Länge <i>e<sup>x</sup></i> und den Winkel <i>y</i> in Grad. Nach dem Prüfen sehen Sie <i>z</i> und <i>w</i> in der Ebene.`
      : `Umgekehrt: Zu <i>w</i> suchen Sie <i>z</i> = <i>x</i> + <i>yi</i> mit <i>e<sup>z</sup></i> = <i>w</i>. Also <i>x</i> = ln(Länge) und <i>y</i> = Winkel im Bogenmass. Jedes <i>y</i> + 2π<i>k</i> zählt auch.`;
    feld.querySelector('#m4teilinhalt').innerHTML = `<p class="m4frage">${erkl}</p>
      <div class="m4schritte">${(art === 'exp' ? U.exp : U.log).map((_, k) => `<button data-set="${k}" class="${k === set ? 'an' : ''}">Set ${k + 1}</button>`).join('')}</div>
      <div class="m4ueb">${zeilen}</div>`;
    feld.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { m4T('m4set' + art, b.dataset.set); ueben(art); uebBild(art); });
    feld.querySelectorAll('.m4ueb input').forEach(inp => {
      inp.addEventListener('input', () => { m4T(inp.dataset.k, inp.value); m4T(inp.dataset.k.replace(/:[12]$/, ':p'), ''); });
      inp.addEventListener('change', () => ueben(art));
    });
    feld.querySelectorAll('[data-pruef]').forEach(b => b.onclick = () => { m4T(b.dataset.pruef + ':p', '1'); ueben(art); uebBild(art, b.dataset.pruef); });
  }
  function uebBild(art, nur){
    halt();
    E.grund();
    const set = Number(m4T('m4set' + art) || 0);
    const A = (art === 'exp' ? U.exp : U.log)[set];
    A.forEach((a, k) => {
      const key = `m4u:${art}:${set}:${k}`;
      const gepr = m4T(key + ':p') === '1';
      if (art === 'exp'){
        E.punkt(a.x, a.y, M4F.tinte, 4, 'z' + (k + 1));
        if (gepr){
          const b = m4Zahl(m4T(key + ':1')), g = m4Zahl(m4T(key + ':2'));
          if (b !== null && g !== null){ const w = g * Math.PI / 180; E.strecke(0, 0, b * Math.cos(w), b * Math.sin(w), M4F.lila, 1.5); E.punkt(b * Math.cos(w), b * Math.sin(w), M4F.lila, 5, 'w' + (k + 1)); }
        }
      } else {
        const w = a.grad * Math.PI / 180;
        E.punkt(a.betrag * Math.cos(w), a.betrag * Math.sin(w), M4F.lila, 5, 'w' + (k + 1));
        if (gepr){
          const x = m4Zahl(m4T(key + ':1')), y = m4Zahl(m4T(key + ':2'));
          if (x !== null && y !== null && Math.abs(y) < 5.5) E.punkt(x, y, M4F.tinte, 4, 'z' + (k + 1));
        }
      }
    });
  }

  function teilZeigen(){
    halt();
    const t = teil();
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>
      <div class="m4schritte m4teile">
        <button data-teil="zu" class="${t === 'zu' ? 'an' : ''}">Zuschauen: <i>e<sup>z</sup></i> Schritt für Schritt</button>
        <button data-teil="exp" class="${t === 'exp' ? 'an' : ''}">Üben: <i>e<sup>z</sup></i></button>
        <button data-teil="log" class="${t === 'log' ? 'an' : ''}">Üben: Log</button></div>
      <div id="m4teilinhalt"></div>`;
    feld.querySelectorAll('[data-teil]').forEach(b => b.onclick = () => { m4T('m4teil', b.dataset.teil); teilZeigen(); });
    if (t === 'zu'){ zuschauen(); bild((Math.max(0, Math.min(3, Number(m4T('m4s')) || 0))), 1); }
    else { ueben(t); uebBild(t); }
  }

  svg.addEventListener('pointerdown', e => {
    if (teil() !== 'zu') return;
    let [x, y] = E.wo(e);
    x = Math.max(-2, Math.min(1.6, x)); y = Math.max(-5.4, Math.min(5.4, y));
    m4T('m4x', x.toFixed(2)); m4T('m4y', y.toFixed(2));
    zeige(0);
  });

  window._m4auffrischen = name => {
    if (name === 'm4teil' || /^m4set/.test(name)) { teilZeigen(); return; }
    const t = teil();
    if (t === 'zu' && (name === 'm4s' || name === 'm4x' || name === 'm4y')){ zeige((Math.max(0, Math.min(3, Number(m4T('m4s')) || 0))), name !== 'm4s'); return; }
    if (t !== 'zu' && /^m4u:/.test(name)){
      const offen = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.k;
      if (offen === name) return;
      ueben(t); uebBild(t);
    }
  };
  window._m3neu = null;
  window._m4weg = halt;
  teilZeigen();
}

/* ══════════════════ Etappe 4 · Wo liegt w? ══════════════════
   Rike, 2026-12-06: «wo finde ich die jeweilige Zahl» - zu jeder
   Rechnung das Ergebnis in der Ebene finden; bei den Wurzeln und beim
   Log ALLE Loesungen, die im Bild liegen. */
function etappeWoLiegtW(i){
  m4Buehne(m4Auftrag(i), {id: 'W', name: 'Gausssche Ebene', tisch: false}, '');
  document.querySelector('.buehne.m4').classList.add('bau');
  const links = document.getElementById('feldW');
  const feld = document.getElementById('feld');
  window._zustaendig = () => false;
  links.style.overflow = 'auto';
  links.innerHTML = `<div class="m4bau"><svg id="m4svg4"></svg></div>`;
  const svg = links.querySelector('#m4svg4');
  const G = M4.fenster;
  const E = m4Ebene(svg, G);
  const R = M4.rechnungen;
  const S = M4.start;
  const wahl = () => m4T('m4w4') || 'R1';
  const punkte = id => JSON.parse(m4T('m4pt:' + id) || '[]');
  const TOL = 0.3;

  function urteil(id){
    const soll = M4.loesungen[id], ist = punkte(id);
    const gefunden = soll.filter(([a, b]) => ist.some(([c, d]) => Math.hypot(a - c, b - d) <= TOL)).length;
    const falsch = ist.filter(([c, d]) => !soll.some(([a, b]) => Math.hypot(a - c, b - d) <= TOL)).length;
    return {gefunden, n: soll.length, falsch};
  }
  function bild(){
    const id = wahl(), gepr = m4T('m4p4:' + id) === '1', zeig = m4T('m4z4:' + id) === '1';
    E.grund();
    E.strecke(0, 0, S.re, S.im, M4F.tinte, 1.5);
    E.punkt(S.re, S.im, M4F.tinte, 5, 'z');
    if (zeig) M4.loesungen[id].forEach(([a, b]) => E.el('circle', {cx: E.P(a, b)[0], cy: E.P(a, b)[1], r: 11, fill: 'none', stroke: M4F.teal, 'stroke-width': 2.5}));
    punkte(id).forEach(([c, d]) => {
      const ok = M4.loesungen[id].some(([a, b]) => Math.hypot(a - c, b - d) <= TOL);
      E.punkt(c, d, gepr ? (ok ? '#3B8A4E' : '#B5452F') : M4F.lila, 6);
    });
  }
  function rechts(){
    const id = wahl(), r = R.find(x => x.id === id);
    const gepr = m4T('m4p4:' + id) === '1', u = urteil(id);
    const liste = R.map(x => {
      const f = m4T('m4p4:' + x.id) === '1' && (v => v.gefunden === v.n && !v.falsch)(urteil(x.id));
      return `<button data-r="${x.id}" class="${x.id === id ? 'an' : ''} ${f ? 'fertig' : ''}">${x.name}</button>`;
    }).join('');
    let meld = '';
    if (gepr){
      meld = u.gefunden === u.n && !u.falsch
        ? (u.n > 1 ? `Richtig — alle ${u.n} Lösungen im Bild gefunden.` : 'Richtig.')
        : `${u.gefunden} von ${u.n} ${u.n > 1 ? 'Lösungen (im Bild)' : 'Lösung'} gefunden${u.falsch ? `, ${u.falsch} Punkt${u.falsch > 1 ? 'e' : ''} daneben (rot)` : ''}.`;
    }
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>
      <p class="m4frage">Wählen Sie eine Rechnung. Tippen Sie in die Ebene, wo <i>w</i> liegt — bei mehreren
        Lösungen alle, die im Bild liegen. Ein Tipp auf einen eigenen Punkt nimmt ihn wieder weg.</p>
      <div class="m4schritte m4rliste">${liste}</div>
      <p class="m4frage"><img src="karten/${id}.svg" alt="${r.name}" style="height:84px;vertical-align:middle"></p>
      <div class="m4fuss"><button class="m4knopf voll" id="m4pruef4">Prüfen</button>
        <button class="m4knopf" id="m4leer4">Punkte löschen</button>
        ${gepr ? `<button class="m4knopf leise" id="m4zeig4">${m4T('m4z4:' + id) === '1' ? 'Lösung verbergen' : 'Lösung zeigen'}</button>` : ''}</div>
      <p class="m4meldung ${gepr && u.gefunden === u.n && !u.falsch ? 'ok' : ''}">${meld}</p>`;
    feld.querySelectorAll('.m4rliste button').forEach(b => b.onclick = () => { m4T('m4w4', b.dataset.r); alles(); });
    feld.querySelector('#m4pruef4').onclick = () => { m4T('m4p4:' + id, '1'); alles(); };
    feld.querySelector('#m4leer4').onclick = () => { m4T('m4pt:' + id, '[]'); m4T('m4p4:' + id, ''); m4T('m4z4:' + id, ''); alles(); };
    const z = feld.querySelector('#m4zeig4');
    if (z) z.onclick = () => { m4T('m4z4:' + id, m4T('m4z4:' + id) === '1' ? '' : '1'); alles(); };
  }
  function alles(){ bild(); rechts(); }

  svg.addEventListener('pointerdown', e => {
    const id = wahl();
    const [x, y] = E.wo(e);
    let p = punkte(id);
    const nah = p.findIndex(([c, d]) => Math.hypot(c - x, d - y) <= 0.35);
    if (nah >= 0) p.splice(nah, 1);
    else p.push([Math.round(x * 100) / 100, Math.round(y * 100) / 100]);
    m4T('m4pt:' + id, JSON.stringify(p));
    m4T('m4p4:' + id, '');
    alles();
  });
  window._m4auffrischen = () => alles();
  window._m3neu = null;
  alles();
}

/* GEAENDERT (Rike, 2026-12-06: «geführte Version wie Meilenstein 3»):
   «Weiter» und «kein Zwischensichern» kommen jetzt aus anbauten.js (von
   Meilenstein 3 kopiert), zusammen mit dem Startfeld fuer Gruppe und
   «Ich uebe allein». */

/* ══════════════════ Gruppe: der Spielstand ══════════════════

   KOPIERT 2026-12-06 aus meilenstein_3/etappen_m3.js (Abschnitt
   «Synchronisation: der Spielstand der Gruppe»), ohne die geteilte
   Simulation und ohne die Unterteile. Rike, 2026-12-06: «geführte Version
   wie Meilenstein 3». Regeln von dort, unveraendert:

     1  Ein Spielstand je Gruppe auf dem Brett (Etappe, Fassung).
     2  «Weiter» bewegt alle.
     3  Die Navigation oben ist Zurueckschauen: privat. Ein Band sagt, wo
        die Gruppe ist; «Zurück zur Gruppe» / «Alle hierher holen».
     4  Mit dem Leitungswort (`?leitung=WORT`, dasselbe wie Meilenstein 3,
        Frage F) nimmt jeder Schritt der Leitung die Gruppe mit.

   Ohne Brett (allein) tut dieser Teil nichts. */
let M3SPIEL = null;
let M3_LEITUNG = false;
(async function(){
  const wort = new URLSearchParams(location.search).get('leitung');
  if (!wort || !D.leitung || !(window.crypto && crypto.subtle)) return;
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(wort.trim().toLowerCase()));
  const hex = [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hex === D.leitung){ M3_LEITUNG = true; document.body.classList.add('m3leitung'); m3Streifen(); }
})();
let m3privat = false;
function m3Verbunden(){
  return !!(window.GEMEINSAM && GEMEINSAM.gestartet && GEMEINSAM.gestartet()
            && GEMEINSAM.bereit && GEMEINSAM.bereit());
}
function m3Hier(){ return {e: stand.etappe || 0, t: 0}; }
function m3Gleich(a, b){ return !!(a && b && a.e === b.e); }
function m3Ortname(p){ return p.e >= ETAPPEN.length ? 'Mitnehmen' : D.etappen[p.e].rang + ' · ' + D.etappen[p.e].name; }
function m3Zeile(kopf){
  let z = kopf.querySelector(':scope > .m3zeile');
  if (!z){ z = document.createElement('div'); z.className = 'm3zeile'; kopf.appendChild(z); }
  return z;
}
function m3GruppeSetzen(p){
  M3SPIEL = {e: p.e, t: p.t, n: (M3SPIEL ? M3SPIEL.n : 0) + 1};
  GEMEINSAM.spiel('e' + p.e + '-t' + p.t, M3SPIEL.n);
}
function m3Folgen(){
  if (!M3SPIEL || stand.aufnahme === null) return;
  m3privat = false;
  if (m3Gleich(m3Hier(), M3SPIEL)) { m3Band(); return; }
  stand.etappe = M3SPIEL.e;
  window._m3folgt = true;
  try { los(); } finally { window._m3folgt = false; }
}
function m3Band(){
  document.body.classList.toggle('m3privat', m3privat);
  const alt = document.querySelector('.m3privatband');
  if (alt) alt.remove();
  if (!m3privat || !M3SPIEL) return;
  const kopf = document.querySelector('.auftrag') || document.querySelector('.start');
  if (!kopf) return;
  const b = document.createElement('div');
  b.className = 'm3privatband';
  b.innerHTML = `<span>Sie sehen <b>${m3Ortname(m3Hier())}</b> für sich.
      Ihre Gruppe ist bei <b>${m3Ortname(M3SPIEL)}</b>.</span>
    <button class="knopf" id="m3zurgruppe">Zurück zur Gruppe</button>
    <button class="knopf leer" id="m3holen">Alle hierher holen</button>`;
  m3Zeile(kopf).appendChild(b);
  b.querySelector('#m3zurgruppe').onclick = m3Folgen;
  b.querySelector('#m3holen').onclick = () => {
    if (!confirm('Alle in Ihrer Gruppe kommen hierher, zu ' + m3Ortname(m3Hier()) + '. Einverstanden?')) return;
    m3privat = false;
    m3GruppeSetzen(m3Hier());
    m3Band();
  };
}
document.addEventListener('click', e => {
  if (!(e.target.closest && e.target.closest('.auftrag .knopf.weiter'))) return;
  window._m3gruppe = true;
}, true);
(function(){
  const _los = window.los;
  window.los = function(){
    const r = _los.apply(this, arguments);
    const gruppe = window._m3gruppe; window._m3gruppe = false;
    if (!m3Verbunden() || stand.aufnahme === null) return r;
    if (window._m3folgt){ m3privat = false; m3Band(); return r; }
    if (gruppe || !M3SPIEL || M3_LEITUNG){
      m3privat = false;
      m3GruppeSetzen(m3Hier());
    } else {
      m3privat = !m3Gleich(m3Hier(), M3SPIEL);
    }
    m3Band();
    return r;
  };
})();
function m3Streifen(){
  const alt = document.querySelector('.m3leitstreifen');
  if (alt) alt.remove();
  /* Allein: ein Zeichen im Kopf, wie Meilenstein 3. */
  const kopf = document.querySelector('.auftrag');
  if (!kopf) return;
  if (M3_ALLEIN_HIER && !kopf.querySelector('.m3wie'))
    m3Zeile(kopf).prepend(Object.assign(document.createElement('span'),
      {className: 'm3wie alleinarbeit', textContent: 'Sie arbeiten allein'}));
  if (!M3_LEITUNG) return;
  const s = document.createElement('div');
  s.className = 'm3leitstreifen';
  s.innerHTML = `<span class="leitmarke">Leitung</span>
    <span>${m3Verbunden() ? 'Jeder Schritt, den Sie wählen, nimmt die Gruppe mit.' : 'Nicht mit einer Gruppe verbunden.'}</span>`;
  m3Zeile(kopf).prepend(s);
}
(function(){
  const _los2 = window.los;
  window.los = function(){ const r = _los2.apply(this, arguments); queueMicrotask(m3Streifen); return r; };
})();
window._m3spiel = z => {
  const m = z.ort.match(/^e(\d+)-t(\d+)$/);
  if (!m) return;
  const neu = {e: Number(m[1]), t: Number(m[2]), n: z.x};
  if (M3SPIEL && neu.n < M3SPIEL.n) return;
  const warDabei = !m3privat;
  M3SPIEL = neu;
  if (!m3Verbunden()) return;
  if (warDabei) m3Folgen();
  else m3Band();
};
window._m3bereit = () => {
  if (M3SPIEL) m3Folgen();
  else if (stand.aufnahme !== null) m3GruppeSetzen(m3Hier());
  m3Streifen();
};
/* gemeinsam_m4.js ruft das fuer die geteilte Simulation von M3 - hier gibt es keine. */
window._m3simBrett = () => {};

function m4Etappe(fn){ return function(){
  if (window._m4weg) window._m4weg();
  window._m4weg = null;
  window._m4auffrischen = null; window._m3neu = null;
  fn();
}; }

ETAPPEN.length = 0;
ETAPPEN.push(m4Etappe(() => etappeRechnen(0)),
             m4Etappe(() => etappeSortieren(1)),
             m4Etappe(() => etappeKonstruieren(2)),
             m4Etappe(() => etappeWoLiegtW(3)));

/* KOPIERT 2026-12-06 aus meilenstein_3/anbauten.js, unveraendert -
   Startfeld (in der Gruppe / Ich uebe allein, ohne Aufnahme), Weiter,
   kein Zwischensichern, Mitnehmen. Meilenstein 3 bleibt unberuehrt. */
/* KOPIERT aus meilenstein_2/anbauten.js am 2026-10-29, unveraendert -
   wie Meilenstein 2 es aus Meilenstein 1 genommen hat. Der PRUEFEN-Satz
   unten trifft jetzt zu: Mit dem dritten Meilenstein gehoert das Geruest
   in eine gemeinsame Datei. Nicht jetzt - Meilenstein 1 und 2 sind
   draussen, und ein gemeinsamer Bau veraenderte sie mit. */

/* UEBERNOMMEN aus meilenstein_1/etappen.js am 2026-09-25 (Anbauten 1-4,
   Schlussbildschirm aus 5) - kopiert, nicht verlinkt: Meilenstein 1 ist
   draussen, und eine gemeinsame Datei haette ihn beim naechsten Bau
   mitveraendert. Geaendert ist nur Abschnitt 5 (eine Etappe, dazu die
   Schreibfelder). PRUEFEN: Zieht ein dritter Meilenstein dasselbe
   Geruest nach, gehoert es in eine gemeinsame Datei. */

/* ══════════════════════════════════════════════════════════════════
   ANBAUTEN — sie haengen sich VON AUSSEN an den Kern

   Alles hier unten aendert Verhalten des gemeinsamen Geruests, ohne
   `kern/flaechen/flaeche/flaeche.js` anzufassen. Das ist derselbe Griff,
   den `bauen/gemeinsam.js` benutzt: eine Funktion des Kerns wird
   umgehaengt, der alte Aufruf bleibt darin stehen.

   WARUM SO UND NICHT IM KERN: Der Kern traegt auch die vier Flaechen von
   «Daten und Zufall». Jede Zeile dort veraendert deren Ausgabe, und Rike
   hat ausdruecklich gesagt: «Ruehr Daten und Zufall nicht an.» Ein Anbau
   von aussen laesst sie byte-identisch - das ist nach dem Bauen mit
   Pruefsummen nachweisbar, eine Absicht nicht.

   `flaeche.js` ist ein gewoehnliches Skript, kein Modul: Seine
   `function`-Deklarationen liegen als beschreibbare Eigenschaften am
   `window`, und seine eigenen Aufrufe finden die neue Fassung.
   ══════════════════════════════════════════════════════════════════ */

/* ───────── 1 · Kein Zwischensichern ─────────

   Rike, 2026-09-09: «Wir muessen auch nicht zwischendrin sichern
   lassen, sondern das wird am Ende alles gesichert.» Der Knopf «Stand
   als Bild sichern» steht in der gemeinsamen Leiste des Kerns, also in
   JEDER Flaeche. Statt ihn dort zu entfernen - was ihn auch bei «Daten
   und Zufall» wegnaehme, wo er gebraucht wird - wird er hier nach dem
   Bauen der Leiste wieder herausgenommen. */
(function(){
  const _chrome = window._leisteChrome;
  window._leisteChrome = function(b){
    const r = _chrome.apply(this, arguments);
    b.querySelectorAll('.leiste .knopf').forEach(k => {
      if (k.textContent === 'Stand als Bild sichern') k.remove();
    });
    return r;
  };
})();


/* ───────── 2 · Das Startfeld: Pate, zwei Wege, Gruppenwahl ─────────

   Rike, 2026-09-09, zwei Entscheidungen in einem Satz:

     «Ich haette gerne, dass wir auf der Einstiegsseite noch mal
      jeweils den Paten fuer die Station sehen.»
     «Und dann waere eben wichtig beim Start, dass sie quasi eingeben,
      entweder los geht's in der Gruppe oder ein Klick auf: wir
      machen's alleine.»

   Dazu, dass die Aufgabe selbst dort NICHT mehr steht: «Wir brauchen da
   gar keine Einstiegsfrage. Das ist anders als bei Daten und Zufall.»

   ── Warum «alleine» die SEITE WECHSELT und keinen Schalter umlegt ──

   Fassung B nimmt auf. Laege ihr Code auf derselben Seite, haenge das
   Aufnehmen nur noch an einer Verzweigung - und ein Fehlklick in Rikes
   Sitzung startete ein Mikrofon in einem Raum, in dem fuenf Leute
   reden. Heute ist das unmoeglich, weil `index.html` gar keinen
   Aufnahmecode enthaelt. Diese Eigenschaft bleibt: Der Knopf fuehrt
   nach `aufnahme.html`.

   ── Die Gruppennummer ──

   Knoepfe statt Tippfeld, Rikes Wahl: «Knoepfe statt tippen ist
   wahrscheinlich besser.» Wer sich vertippt, sitzt sonst allein in
   einem Raum, in dem nie etwas ankommt - oder im Brett einer anderen
   Gruppe. Wie viele: «Im Moment sind Gruppe eins bis neun vertreten.
   Ich vermute, dass es maximal fuenfzehn Gruppen am Ende gibt. Die
   Sache ist nur, es koennten tendenziell vielleicht auch mehr werden.»
   Deshalb `D.gruppen_max` aus thema.py UND ein Weg fuer den seltenen
   Fall daneben.

   Die Wahl SCHREIBT DIE ADRESSE (`?raum=`), statt sie nur im Speicher
   zu halten. Damit uebersteht sie ein Neuladen mitten in der Sitzung,
   und Rikes fertige `?raum=`-Links funktionieren unveraendert weiter -
   wer einen bekommt, sieht die Frage gar nicht. */
(function(){
  if (!D.pate && !D.gruppen_max) return;      // anderes Thema: nichts tun

  /* FEHLERBEHOBEN (2026-09-09, im Bau bemerkt): Diese Datei traegt
     BEIDE Fassungen - `index.html` und `aufnahme.html` binden dasselbe
     etappen.js ein. Ohne die Abfrage unten stand die Gruppenwahl auch
     in Fassung B, wo es gar kein gemeinsames Brett gibt, und der Knopf
     «Wir machen's alleine» zeigte dort auf die Seite selbst - eine
     Schlaufe.

     `D.aufnahme` unterscheidet die Fassungen: 'nie' ist A (im
     Meilensteinblock, Rike dabei), 'immer' ist B (allein, mit
     Aufnahme). In B bleibt das Startfeld des Kerns stehen, das die
     Aufnahme ansagt - und genau dort gehoert der Nachweissatz hin, der
     noch offen ist.

     Der Pate steht trotzdem in BEIDEN. Er gehoert zur Station, nicht
     zur Fassung. */
  const FASSUNG_A = (D.aufnahme || 'wahl') === 'nie';

  /* Die Stilregeln JETZT einhaengen, nicht erst mit der ersten Etappe.
     `stilSetzen()` lief bisher am Anfang von etappe1() - das genuegte,
     solange nur Etappen eigene Regeln brauchten. Das Startfeld kommt
     davor, und ohne diesen Aufruf stand der Pate ungestaltet da: ein
     380 Pixel breites Bild statt eines runden Ausschnitts. Der Aufruf
     ist gegen Mehrfachausfuehrung gesichert. */
  stilSetzen();

  const RAUM_DA = !!new URLSearchParams(location.search).get('raum');
  const M3_ALLEIN = !RAUM_DA && new URLSearchParams(location.search).get('allein') === '1';

  function pateHtml(){
    if (!D.pate) return '';
    return `<div class="pate">
      <img src="${D.pate.bild}" alt="${D.pate.name}">
      <div><b>${D.pate.name}</b><span>${D.pate.daten}</span></div></div>`;
  }

  function rahmen(inhalt){
    document.getElementById('buehne').innerHTML =
      `<div class="start">${pateHtml()}${inhalt}
       <p class="hinweis">${D.nachweis || ''}</p></div>`;
  }

  /* Der Raumname. Das Praefix kommt aus dem Thema, die Nummer von der
     Gruppe. So kann derselbe Knopf naechstes Semester wieder benutzt
     werden, ohne dass Gruppe 3 die Karten des vorigen Jahrgangs
     vorfindet - das Semester steckt im Praefix. */
  /* NEU (2026-09-23): Der Raumname traegt jetzt auch den TAG.

     Lars hat gemessen, was Rike gemeldet hatte: Meine Reparatur vom
     21.09. raeumt den Tisch AM RECHNER - die Sortierung liegt aber auf
     dem gemeinsamen Brett, und die blieb liegen. Wer Gruppe 8 waehlte,
     fand 36 Kaertchen der vorigen Sitzung vor. Der Vorsatz nannte nur
     das Semester (`kz-m1-hs26`), also trifft dieselbe Gruppennummer
     naechste Woche auf die Arbeit von dieser.

     Der Tag im Namen loest das ohne Aufraeumen: Alle, die am selben
     Tag dieselbe Nummer waehlen, sind zusammen - und die naechste
     Sitzung faengt von selbst auf leeren Brettern an. Gerechnet wird
     der Tag im Browser, nicht beim Bauen: Sonst haengt der Raum am
     Zeitpunkt der Auslieferung, und ein Neubau mitten in der Sitzung
     risse eine Gruppe auseinander.

     PRUEFEN (fuer Rike): Damit kommt eine Gruppe NICHT mehr an die
     Arbeit der vorigen Woche heran. Fuer die Meilensteine ist das
     richtig - jede Sitzung faengt neu an. Soll eine Gruppe je
     fortsetzen koennen, muss der Tag wieder heraus, und dann braucht
     es das Aufraeumen von Hand. */
  const heute = () => {
    const d = new Date();
    return d.getFullYear().toString().slice(2)
         + String(d.getMonth() + 1).padStart(2, '0')
         + String(d.getDate()).padStart(2, '0');
  };
  const raumname = (nr) => (D.raum_vorsatz || 'raum') + '-' + heute() + '-g' + nr;

  /* Der unberuehrte Ausgangszustand, gesichert BEVOR irgendetwas
     wiederhergestellt wird.

     Der Kern holt einen gespeicherten Stand erst beim ersten `los()`
     zurueck (`_wiederaufnehmen`), und dieser Anbau laeuft beim Laden
     der Datei - also davor. Was hier steht, ist der leere Tisch.

     WARUM EINE KOPIE STATT EINER LISTE VON FELDERN: Ein
     `stand.karten = {}` und so weiter waere eine Aufzaehlung, und eine
     Aufzaehlung vergisst. Genau daran ist am 20.09. schon einmal etwas
     gehangen - `stand.e3text` wurde beim Umbau uebersehen. Die Kopie
     kennt jedes Feld, auch die, die es erst spaeter geben wird. */
  const LEERER_TISCH = JSON.parse(JSON.stringify(stand));

  function gruppeGewaehlt(nr){
    const u = new URL(location.href);
    u.searchParams.set('raum', raumname(nr));
    history.replaceState(null, '', u);
    if (window.KASPER_GEMEINSAM_START) KASPER_GEMEINSAM_START(raumname(nr));

    /* FEHLERBEHOBEN (2026-09-21, Rikes Befund): «Ich kann zwar die
       Gruppennamen angeben, aber wenn ich dann einen neuen
       Gruppennamen habe, dann taucht in den Etappen 1, 2, 3 immer die
       Sortierung auf, die ich mit der anderen Gruppe schon gemacht
       habe.»

       URSACHE: Der Kern sichert den Stand nach `localStorage`, unter
       `kasper:` plus dem Namen des STUECKS - die Gruppe steht nicht im
       Schluessel. Zwoelf Stunden lang erbt deshalb jede naechste
       Gruppe am selben Rechner die Sortierung der vorigen.

       Der Kommentar im Kern nennt den Fall sogar - «am selben Rechner
       arbeitet naechste Woche eine andere Gruppe» - und leitet daraus
       die Haltbarkeit von zwoelf Stunden ab. Die Rechnung stimmt fuer
       naechste Woche und nicht fuer denselben Abend: Rike laesst die
       Gruppen nacheinander durch, mit einer Stunde Abstand.

       BEHOBEN WIRD ES HIER, nicht im Kern: Der Kern traegt auch die
       vier Flaechen von «Daten und Zufall», und dort gibt es weder
       Gruppen noch dieses Problem. Die Gruppenwahl ist ein Anbau von
       «Komplexe Zahlen», also gehoert die Reparatur daneben.

       Der Tisch wird GELEERT, nicht der Speicher geloescht: `los()`
       ruft am Ende `sichern()`, und damit ueberschreibt der leere
       Tisch den alten Eintrag von selbst. Eine zweite Stelle, die den
       Speicherschluessel kennen muesste, entsteht gar nicht erst.

       Was vom gemeinsamen Brett kommt, ist davon unberuehrt: Der neue
       Raum wird frisch gelesen. Wer dieselbe Gruppe noch einmal waehlt,
       bekommt ihren Stand also vom Server zurueck, nicht aus diesem
       Rechner. */
    /* NUR BEI EINEM ECHTEN WECHSEL leeren.

       FEHLERBEHOBEN (2026-09-23, Rikes Befund): «Wenn man auf Refresh
       macht, sollten die bisher sortierten Sachen nicht neu sortiert
       sein.» Sie waren es. Wer neu laedt und SEINE EIGENE Gruppe noch
       einmal waehlt, bekam den leeren Tisch der Reparatur vom 21.09. -
       obwohl er gar nicht die Gruppe gewechselt hat, sondern nur die
       Seite neu geladen hat.

       Die Abfrage unten kostet nichts und nimmt der Reparatur nichts:
       Die naechste Gruppe traegt eine andere Nummer, und fuer sie wird
       weiter geleert. */
    const wechsel = stand.gruppe && stand.gruppe !== nr;
    if (wechsel || !stand.gruppe){
      /* UND STUMM DABEI. Nach dem Leeren streut `felder()` die Karten
         neu und ruft `merken()`, und `merken()` meldet an das
         gemeinsame Brett. Der frisch gestreute Tisch ging damit an
         alle hinaus und warf die Sortierung der Gruppe um - genau das
         zweite, was Rike gesehen hat: «die Studierenden haben nicht
         immer alle Kaertchen gesehen und das hat sich immer so ein
         bisschen verschoben».

         Der Riegel faellt nach zweieinhalb Sekunden. So lange braucht
         die erste Antwort des Bretts; was in dieser Zeit von dort
         kommt, setzt den Tisch, und erst danach wird wieder gemeldet.
         Wer in diesen zwei Sekunden schon zieht, meldet es beim
         naechsten Zug - eine Bewegung, nicht die Arbeit. */
      window.KASPER_GEMEINSAM_STUMM = true;
      setTimeout(() => {
        window.KASPER_GEMEINSAM_STUMM = false;
        if (window.KASPER_GEMEINSAM_MELDEN) KASPER_GEMEINSAM_MELDEN();
      }, 2500);

      Object.keys(stand).forEach(k => { delete stand[k]; });
      Object.assign(stand, JSON.parse(JSON.stringify(LEERER_TISCH)));
    }

    stand.gruppe = nr;
    stand.aufnahme = false; stand.etappe = 0;
    los();
  }

  function gruppenfeld(){
    const max = D.gruppen_max || 15;
    let knoepfe = '';
    for (let i = 1; i <= max; i++) knoepfe += `<button data-g="${i}">${i}</button>`;
    rahmen(`<h2>In welcher Gruppe sind Sie?</h2>
      <p class="lage">Alle mit derselben Nummer arbeiten auf demselben Brett —
         jede und jeder am eigenen Rechner, und alle sehen, was die anderen
         schieben.</p>
      <div class="gruppengitter">${knoepfe}</div>
      <button class="andere" id="andere">Meine Gruppe hat eine höhere Nummer …</button>
      <div class="anderefeld" id="anderefeld" hidden>
        <input type="number" min="1" max="99" step="1" id="anderenr"
               placeholder="Nr.">
        <button class="knopf" id="anderelos">Weiter</button>
      </div>`);

    document.querySelectorAll('.gruppengitter button').forEach(b =>
      b.onclick = () => gruppeGewaehlt(parseInt(b.dataset.g, 10)));
    const feld = document.getElementById('anderefeld');
    document.getElementById('andere').onclick = () => {
      feld.hidden = false;
      document.getElementById('andere').hidden = true;
      document.getElementById('anderenr').focus();
    };
    const nimm = () => {
      const n = parseInt(document.getElementById('anderenr').value, 10);
      if (n >= 1 && n <= 99) gruppeGewaehlt(n);
    };
    document.getElementById('anderelos').onclick = nimm;
    document.getElementById('anderenr').onkeydown = e => {
      if (e.key === 'Enter') nimm();
    };
  }

  /* Fassung B: das Startfeld des Kerns behalten, aber den Paten davor
     setzen. Er gehoert zur Station. */
  if (!FASSUNG_A){
    const _start = window.startfeld;
    window.startfeld = function(){
      const r = _start.apply(this, arguments);
      const kasten = document.querySelector('.start');
      if (!kasten) return r;
      /* Der Einstiegskasten des Kerns setzt Lage, Frage und Nachsatz.
         Seit die Einstiegsfrage gestrichen ist, sind alle drei leer -
         und ein leerer Kasten mit Rahmen stand als weisser Streifen
         da. Er wird entfernt, wenn nichts darin steht; ein Thema mit
         Einstiegstext behaelt ihn. */
      const ein = kasten.querySelector('.einstieg');
      if (ein && !ein.textContent.trim() && !ein.querySelector('img'))
        ein.remove();
      if (D.pate && !kasten.querySelector('.pate'))
        kasten.insertAdjacentHTML('afterbegin', pateHtml());
      return r;
    };
    return;
  }

  /* FEHLERBEHOBEN (2026-09-23): Nach einem Neuladen der BLANKEN Adresse -
     also des Links, den Rike im Zoom gibt - kam die Arbeit zwar
     vollstaendig aus dem Browserspeicher zurueck, aber das gemeinsame
     Brett blieb ABGEHAENGT. Der Raumname steht nur in der Adresse; ohne
     `?raum=` faengt `gemeinsam.js` gar nicht erst an.

     Die Folge ist die schlimmste Sorte: Es sieht richtig aus. Die eigene
     Sortierung ist da, es fehlt keine Karte - nur sieht niemand sonst,
     was man schiebt, und man sieht die anderen nicht. Das erklaert Rikes
     «die Studierenden haben nicht immer alle Kaertchen gesehen und das
     hat sich immer so ein bisschen verschoben».

     Die Gruppe ist bekannt, sie ueberlebt im Speicher. Also wird die
     Adresse wiederhergestellt und das Brett nachtraeglich gestartet -
     beim ersten `los()`, denn erst dort holt der Kern den Stand zurueck.

     HIER und nicht beim Weiter-Knopf: `RAUM_DA` und `raumname` liegen in
     DIESEM Block. Ein erster Versuch stand im Abschnitt daneben und warf
     «RAUM_DA is not defined»; der Browser meldete es sofort, und dabei
     fiel auch der Weiter-Knopf aus. */
  /* GEAENDERT (Rike, 2026-10-30, VORSCHLAG_meilenstein_3_schritte.md E):
     Ohne Gruppe in der Adresse kommt JEDES Mal die Startseite - nicht mehr
     von selbst die zuletzt gewaehlte Gruppe. Die eigene Arbeit kommt
     trotzdem zurueck: Wer die Gruppe wieder waehlt, liest das Brett. Der
     gespeicherte Stand wird hier selbst zurueckgeholt (statt im ersten
     los() des Kerns), damit danach die Startseite gesetzt werden kann. */
  if (!RAUM_DA && !M3_ALLEIN){
    const _losStart = window.los;
    let erstes = true;
    window.los = function(){
      if (erstes){
        erstes = false;
        if (!_wiederaufgenommen){ _wiederaufgenommen = true; _wiederaufnehmen(); }
        stand.aufnahme = null;
      }
      return _losStart.apply(this, arguments);
    };
  }

  let raumNachgeholt = false;
  const _losRaum = window.los;
  window.los = function(){
    const r = _losRaum.apply(this, arguments);
    if (!raumNachgeholt){
      raumNachgeholt = true;
      if (!RAUM_DA && !M3_ALLEIN && stand.gruppe && stand.aufnahme !== null){
        const u = new URL(location.href);
        u.searchParams.set('raum', raumname(stand.gruppe));
        history.replaceState(null, '', u);
        if (window.KASPER_GEMEINSAM_START)
          KASPER_GEMEINSAM_START(raumname(stand.gruppe));
      }
    }
    return r;
  };

  window.startfeld = function(){
    /* Steht der Raum schon in der Adresse, ist die Gruppe entschieden -
       dann faellt die Frage weg. Das ist der Weg fuer Rikes fertige
       Links und fuer jeden, der neu laedt. */
    /* GEAENDERT (Rike, 2026-10-30, VORSCHLAG_meilenstein_3_fuehrung.md B):
       statt «Wir machen's alleine» (aufgezeichnet, abgegeben) jetzt «Ich
       uebe allein» - ohne Brett, ohne Aufzeichnung, alle Schritte frei.
       Die Adresse traegt `?allein=1`, damit Neuladen allein bleibt.
       aufnahme.html bleibt als Datei, ist aber nicht mehr verlinkt. */
    if (M3_ALLEIN){ stand.gruppe = null; stand.aufnahme = false; los(); return; }
    rahmen(`<h2>${(D.start && D.start.titel) || ''}</h2>
      <div class="wahl" data-weg="gruppe"><b>Los geht's — in der Gruppe</b>
        <span>Sie arbeiten gemeinsam an einem Brett. Es wird nichts
        aufgezeichnet.</span></div>
      <div class="wahl" data-weg="allein"><b>Ich übe allein</b>
        <span>Für sich erkunden, im eigenen Tempo. Alle Schritte sind
        offen. Es wird nichts aufgezeichnet und nichts abgegeben.</span></div>`);

    document.querySelectorAll('.wahl').forEach(w => w.onclick = () => {
      if (w.dataset.weg === 'allein'){ location.href = location.pathname + '?allein=1'; return; }
      if (RAUM_DA){ stand.aufnahme = false; stand.etappe = 0; los(); }
      else gruppenfeld();
    });
  };
})();


/* ───────── 3 · «Weiter» — und die Frage davor ─────────

   Rike, 2026-09-09, nach dem Ansehen:

     «Prinzipiell, wenn quasi diese Frage kommt, wenn ich auf die
      naechste Etappe rutsche, dann oeffnet sich schon das Bild von
      zwei. Also ich glaub, ich haette gerne, da wo Etappe eins steht,
      haette ich gerne ein Weiter, sodass man quasi durch die Etappen
      durchhuepft. Und dieses Weiter sollte verbunden sein mit der
      Frage, die aufploppt, bevor man dann auf Weiter geht.»

   Zwei Dinge, und das zweite behebt einen Baufehler von heute
   Vormittag: Die Frage lag als SCHICHT UEBER Etappe 2, das Bild stand
   also schon dahinter. Das war eine Ausweichloesung - ein eigener
   Bildschirm davor haette damals das Brett auf Etappe 2 gestellt,
   bevor Etappe 2 ihre Leitung angemeldet hat.

   JETZT RICHTIG GELOEST, ohne die Ausweiche: Nicht `los()` wird
   abgefangen, sondern der Weg dorthin. Der Weiter-Knopf zeigt die
   Frage, und erst ihr eigener Knopf ruft `los()` - EINMAL, zum
   richtigen Zeitpunkt. Damit laeuft der Raumwechsel aus
   `gemeinsam.js` weiter genau dann, wenn die Etappe gebaut wird.

   Der Knopf steht im Auftragskopf, gleich neben dem Etappenschild.
   Ueber die Kopfleiste kommt man weiter wie bisher - der Weiter-Knopf
   ist der Weg fuer die, die der Reihe nach durchgehen. */
(function(){
  const _los = window.los;
  window.los = function(){
    const r = _los.apply(this, arguments);
    weiterKnopf();
    return r;
  };

  function weiterKnopf(){
    if (stand.aufnahme === null) return;             // Startfeld
    const kopf = document.querySelector('.auftrag');
    if (!kopf || kopf.querySelector('.weiter')) return;
    const nach = stand.etappe + 1;
    const letzte = nach >= ETAPPEN.length;
    const k = document.createElement('button');
    k.className = 'knopf weiter';
    k.textContent = letzte ? 'Weiter zum Mitnehmen' : 'Weiter zu Etappe ' + (nach + 1);
    k.onclick = () => {
      /* Die Frage kommt VOR dem Wechsel - und nur auf dem Weg von
         Etappe 1 nach Etappe 2, wo die Sortierung fertig und die
         Frage beantwortbar ist. Einmal je Sitzung. */
      if (stand.etappe === 0 && !stand.uebergangGezeigt && D.uebergang){
        stand.uebergangGezeigt = true;
        frageZeigen(() => gehe(nach));
      } else {
        gehe(nach);
      }
    };
    // Direkt hinter das Etappenschild, wie Rike es beschrieben hat.
    const schild = kopf.querySelector('.rang');
    if (schild) schild.insertAdjacentElement('afterend', k);
    else kopf.insertAdjacentElement('afterbegin', k);
  }

  function gehe(nr){
    stand.etappe = nr;
    los();
    nav();
  }

  function frageZeigen(dann){
    const U = D.uebergang;
    const d = document.createElement('div');
    d.className = 'uebergang';
    d.innerHTML = `<div class="blatt2">
      <p class="frage">${U.frage}</p>
      <p>${U.nachsatz}</p>
      <div class="knopfreihe">
        <button class="knopf" id="uebergangweiter">${U.weiter}</button>
        <button class="knopf leer" id="uebergangbleiben">Noch hierbleiben</button>
      </div></div>`;
    document.body.appendChild(d);
    d.querySelector('#uebergangweiter').onclick = () => { d.remove(); dann(); };
    /* Wer noch etwas nachsehen will, kommt zurueck auf die eigene
       Sortierung - und nicht auf Etappe 2, wie es die Schicht von
       heute Vormittag getan haette. */
    d.querySelector('#uebergangbleiben').onclick = () => d.remove();
  }
})();


/* ───────── 4 · Keine Lösungen am Ausgang ─────────

   HIER STAND ein Knopf «Lösungen nachlesen» auf dem Schlussbildschirm.
   Er war Rikes Wunsch vom Vormittag des 2026-09-09 - und am Nachmittag
   hat sie ihn nach dem Ansehen zurueckgenommen:

     «Die Loesungen nachlesen, das macht irgendwie keinen Sinn auf der
      letzten Seite. Auf der letzten Seite brauchen wir keine
      Loesungen. Wir haben das Pruefen bei Etappe eins, das ist gut.
      Wir haben die richtigen Zeiger ein- und ausblenden auch drin.
      Einfach auf der letzten Seite nur noch die Moeglichkeit, alles
      runterzuladen.»

   Das ist stimmig: Jede Etappe hat ihre eigene Rueckmeldung an der
   Stelle, an der sie hilft. Eine Loesungsliste am Ausgang haette
   daneben nur noch die Rolle, das Nachdenken zu ersetzen.

   MIT ENTFERNT: `loesung_e1` wird von `flaeche.py` gar nicht mehr
   mitgegeben. Der Text stand in BEIDEN Dateien - auch in der, die die
   Studierenden oeffnen -, obwohl ein Kommentar im Generator das
   Gegenteil behauptete. Er stammte aus «Daten und Zufall», wo
   index.html die Kontrollfassung war; hier sind beide Dateien fuer
   die Studierenden. Nachgewiesen am 2026-09-09: 744 Zeichen mit allen
   sechs Rechnungen, in index.html und in aufnahme.html. */

/* ───────── 5 · Das Bild zum Mitnehmen — mit den Ueberlegungen ─────────

   Wie in Meilenstein 1, aber mit EINER Etappe. Unter das Bild der
   Quartette kommen die beiden Schreibfelder: `standAlsLeinwand()` des
   Kerns zeichnet Karten und Felder, aber keine Textfelder - ohne diesen
   Anbau fehlte genau das, was die Person selbst formuliert hat. */
(function(){
  if (!D.mitnehmen) return;

  const bilder = {};
  let sichtbar = null;
  const NAME = (D.stueck || 'sortierung')
    .replace(/[^0-9A-Za-zÄÖÜäöü]+/g, '-').replace(/^-|-$/g, '').toLowerCase();

  function umbrechen(g, text, breite){
    const zeilen = [];
    (text || '').split('\n').forEach(absatz => {
      let z = '';
      absatz.split(/\s+/).forEach(w => {
        const probe = z ? z + ' ' + w : w;
        if (g.measureText(probe).width > breite && z){ zeilen.push(z); z = w; }
        else z = probe;
      });
      zeilen.push(z);
    });
    return zeilen;
  }

  function mitUeberlegung(bild){
    const U = (D.e1 || {}).ueberlegung;
    const texte = (stand.texte || {});
    if (!U) return bild;
    /* Das Bild des Kerns entsteht in doppelter Aufloesung (2880 Punkte
       bei 1440 Fensterbreite). Feste Pixelgroessen standen darin wie
       Fussnoten - gemessen am 2026-09-25. Alles hier waechst deshalb
       mit der Bildbreite mit. */
    const m = Math.max(1, bild.width / 1100);
    const B = bild.width, rand = 30 * m, zeile = 27 * m;
    const schrift = (px, fett) => (fett ? '600 ' : '') + Math.round(px * m) + 'px system-ui, sans-serif';
    const g0 = document.createElement('canvas').getContext('2d');
    g0.font = schrift(18);
    const bloecke = U.fragen.map(f => ({
      frage: f.frage.replace(/<[^>]+>/g, ''),
      zeilen: umbrechen(g0, texte['m2-' + f.id] || '— nichts notiert —', B - 2 * rand)
    }));
    const hoehe = 70 * m + bloecke.reduce((s, b) => s + 40 * m + b.zeilen.length * zeile + 14 * m, 0);
    const c = document.createElement('canvas');
    c.width = B; c.height = bild.height + hoehe;
    const g = c.getContext('2d');
    const farbe = (w, ersatz) => getComputedStyle(document.body)
      .getPropertyValue(w).trim() || ersatz;
    g.fillStyle = farbe('--papier', '#F4F0E9');
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(bild, 0, 0);
    let y = bild.height + 44 * m;
    g.fillStyle = farbe('--akzent', '#007D57');
    g.font = schrift(22, true);
    g.fillText(U.kopf, rand, y);
    y += 16 * m;
    bloecke.forEach(b => {
      y += 32 * m;
      g.fillStyle = farbe('--tinte', '#2b2622');
      g.font = schrift(17, true);
      g.fillText(b.frage, rand, y);
      y += 6 * m;
      g.font = schrift(18);
      b.zeilen.forEach(z => { y += zeile; g.fillText(z, rand, y); });
      y += 14 * m;
    });
    return c;
  }

  window.bildSammeln = function(){
    if (sichtbar === null) return;
    /* NEU (2026-10-11): Das Eigenschaftsspiel hat Runden in EINER Etappe.
       Es sagt selbst, unter welcher Nummer das Bild liegt (null: kein
       Bild), und schaltet das Sammeln beim Rundenwechsel ab. */
    if (window._ruKeinBild) return;
    const schluessel = window.m2BildSchluessel ? window.m2BildSchluessel() : sichtbar + 1;
    if (schluessel === null) return;
    try {
      if (document.querySelector('.buehne .k'))
        /* FEHLERBEHOBEN (2026-09-25, im Browser gemessen): Hier stand
           `mitUeberlegung(standAlsLeinwand())`. `standAlsLeinwand()`
           liefert aber ein VERSPRECHEN, keine Leinwand - gezeichnet
           wurde auf «undefined», der Fehler verschwand im catch, und
           der Schlussbildschirm sagte «Noch nichts zum Mitnehmen».
           Meilenstein 1 reicht das Versprechen nur weiter und merkt es
           deshalb nicht. */
        bilder[schluessel] = Promise.resolve(standAlsLeinwand())
          .then(mitUeberlegung);
    } catch(e){ /* ein Bild fehlt, der Bildschirm bleibt heil */ }
  };

  const _los = window.los;
  window.los = function(){
    const r = _los.apply(this, arguments);
    sichtbar = (stand.aufnahme === null || stand.etappe >= ETAPPEN.length)
      ? null : stand.etappe;
    return r;
  };

  /* ---- Der Schlussbildschirm ---- */
  const _mitnehmen = window.mitnehmen;
  window.mitnehmen = function(){
    const nummern = Object.keys(bilder).map(Number).sort((a, b) => a - b);
    if (!nummern.length) return _mitnehmen.apply(this, arguments);

    // Runden statt Etappen, wo das Spiel die Namen liefert (2026-10-11).
    const WORT = window.m2BildName ? 'Runde' : 'Etappe';
    const name = n => window.m2BildName ? window.m2BildName(n) : 'Etappe ' + n;
    const b = document.getElementById('buehne');
    b.innerHTML = `<div class="start">
      <h2>Nehmen Sie Ihre Arbeit mit</h2>
      <p class="lage">Von ${nummern.length === 1 ? 'einer ' + WORT : 'jeder der ' + nummern.length + ' ' + WORT + 'n'}
        ist ein Bild entstanden — so, wie Sie am Ende gearbeitet haben. Für Ihre Notizen.</p>
      <p class="frage">${nummern.map(name).join(' · ')}</p>
      <div style="display:flex;gap:10px;margin-top:18px">
        <button class="knopf" id="holen">Bilder speichern</button></div>
      <p class="hinweis">Die Bilder bleiben auf Ihrem Rechner. Es wird nichts
         hochgeladen und nichts an uns gesendet.</p></div>`;

    const knopf = document.getElementById('holen');
    knopf.onclick = async () => {
      knopf.disabled = true; knopf.textContent = 'Wird vorbereitet …';
      const fertige = [];
      for (const n of nummern){
        try {
          const c = await bilder[n];
          if (c) fertige.push({nr: n, blob: await new Promise(f =>
            c.toBlob(f, 'image/png'))});
        } catch(e){ /* dieses eine Bild faellt aus */ }
      }
      const P = window.SORT_PAKET;
      if (P && fertige.length > 1){
        const dateien = [];
        for (const f of fertige)
          dateien.push({name: WORT.toLowerCase() + '-' + f.nr + '.png',
                        daten: await P.zuBytes(f.blob)});
        _herunterladen(P.zip(dateien), NAME + '_bilder.zip');
      } else {
        for (const f of fertige)
          _herunterladen(f.blob, NAME + '_' + WORT.toLowerCase() + '-' + f.nr + '.png');
      }
      knopf.disabled = false;
      knopf.textContent = fertige.length
        ? 'Gespeichert ✓ — nochmals speichern' : 'Kein Bild entstanden';
    };
  };
})();
