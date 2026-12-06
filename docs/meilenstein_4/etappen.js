/* ZUSAMMENGELEGT beim Bauen - nicht von Hand aendern.
   themen/meilenstein_4/etappen_m4.js */
/* ───────── Meilenstein 4 · Rechnen in zwei Formen ─────────

   NEU (Rike, 2026-12-06). Spezifikation: themen/meilenstein_4/thema.md.

     Etappe 1  Rechnen: Tabelle wie Rikes Whiteboard - Ergebniskarte,
               weitere Loesungen ja/nein, «Was ist zu tun?»; Pruefen je
               Zelle, Tipp zum Aufdecken je Zeile.
     Etappe 2  Sortieren: Vierfeldertafel «z in … / w in …».
     Etappe 3  Konstruieren: e^z nach Rikes Idee - e^x gibt den Kreis, y
               wird als Bogen auf dem Einheitskreis abgelegt. Fuenf
               Schritte mit je einer Frage; zuletzt Log rueckwaerts.
     Etappe 4  Zusammenfassung zum Aufdecken.

   ALLEIN (Rike, 2026-12-06: «viele machen diesen Meilenstein
   wahrscheinlich nicht mit mir»): kein gemeinsames Brett, keine
   Leitung. Jede Etappe traegt sich mit Pruefen und Tipps selbst.

   UEBERNOMMEN aus meilenstein_3/etappen_m3.js (kopiert, nicht
   verlinkt - Meilenstein 3 ist draussen): Tisch mit festen Plaetzen,
   Verteilen der Karten, Buehne mit zwei Haelften, Kartenaussehen. Die
   Synchronisation ist bewusst NICHT mitgekommen. */
const M4 = D.m4 || {};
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
.m4zus{max-width:760px;margin:0 auto;padding:10px 16px;font-size:14.5px;line-height:1.6;color:var(--tinte)}
.m4zus textarea{width:100%;min-height:90px;font:inherit;font-size:14px;padding:6px;box-sizing:border-box;
  border:1px solid rgba(0,0,0,.25);border-radius:0}
.m4auf{background:#F1EAF5;border-left:4px solid var(--aktion);padding:8px 12px;margin-top:10px}
.m4auf table{border-collapse:collapse;margin:6px 0;font-size:13.5px}
.m4auf td, .m4auf th{border:1px solid rgba(0,0,0,.15);padding:4px 8px;text-align:left}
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
function m4T(k, w){ if (w === undefined) return stand.texte[k] || ''; stand.texte[k] = w; sichern(); }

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
  m4Bald(zeichnen);
  const neu = () => zeichnen();
  window.addEventListener('resize', neu);
  window._m4weg = () => window.removeEventListener('resize', neu);
}

/* ══════════════════ Etappe 3 · Konstruieren ══════════════════
   Rikes Idee (2026-12-06): e^(x+iy) = e^x · e^(iy). x wird zu e^x
   verlaengert und gibt den Kreis; y wird auf dem EINHEITSKREIS als Bogen
   abgelegt und gibt die Richtung. Nur dort sind Bogenlaenge und Winkel
   dieselbe Zahl. */
const M4_SCHRITTE = [
  {name: 'Bogen ablegen', zeige: 'y',
   text: `Lassen Sie den Realteil weg und schauen Sie nur auf den Imaginärteil <i>y</i>.
     Legen Sie <i>y</i> als Bogen auf den <b>Einheitskreis</b>: Vom Punkt 1 aus geht es
     gegen den Uhrzeigersinn, so weit, wie <i>y</i> lang ist. Stellen Sie <i>y</i> = 1,41 ein.
     <br><b>Wohin zeigt der Pfeil jetzt?</b>`,
   wahl: ['in Richtung 1,41°', 'in Richtung etwa 81°', 'in Richtung 141°'], richtig: 1,
   falsch: '1,41 ist eine Länge auf dem Einheitskreis, kein Winkel in Grad. Ein Viertelkreis ist π/2 ≈ 1,57 lang.'},
  {name: 'Kreis ziehen', zeige: 'x',
   text: `Jetzt nur der Realteil <i>x</i>. Er wird zu <i>e<sup>x</sup></i>, und das ist der Radius
     des Kreises, auf dem <i>w</i> liegt. Bewegen Sie <i>x</i>.
     <br><b>Für welche <i>x</i> ist dieser Kreis kleiner als der Einheitskreis?</b>`,
   wahl: ['für x < 0', 'für x < 1', 'für 0 < x < 1', 'für keine'], richtig: 0,
   falsch: 'Der Kreis hat den Radius e^x. Wann ist e^x kleiner als 1?'},
  {name: 'Treffen', zeige: 'xy',
   text: `Beides zusammen: Die Richtung aus Schritt 1 trifft den Kreis aus Schritt 2. Dort liegt
     <i>w</i> = <i>e<sup>z</sup></i>. Stellen Sie die Startzahl ein (<i>x</i> = <i>y</i> = 1,41).
     <br><b>Welche Ergebniskarte aus Etappe 1 gehört zu diesem Punkt?</b>`,
   wahl: ['4,11 · cis(1,41°)', '4,11 · cis(81°)', '1,41 · cis(81°)', '4,11 + 4,11i'], richtig: 1,
   falsch: 'Lesen Sie ab: Wie gross ist der Kreis, und wohin zeigt der Pfeil?'},
  {name: 'Herumwickeln', zeige: 'xy',
   text: `Erhöhen Sie <i>y</i> um 2π (Knopf «<i>y</i> + 2π») und beobachten Sie den Bogen.
     <br><b>Wo landet <i>z</i> + 2π<i>i</i>?</b>`,
   wahl: ['am selben Punkt wie z', 'eine Runde weiter aussen', 'am Spiegelpunkt'], richtig: 0,
   falsch: 'Der Kreis hängt nur von x ab. Und der Bogen? Er wickelt sich einmal ganz herum.',
   dann: {text: `<b>Und welche <i>z</i> landen auf dem Einheitskreis selbst?</b>`,
          wahl: ['alle mit Realteil 0 (die imaginäre Achse)', 'alle mit Imaginärteil 0 (die reelle Achse)', 'alle mit |z| = 1'], richtig: 0,
          falsch: 'Der Einheitskreis hat den Radius 1. Wann ist e^x = 1?'}},
  {name: 'Rückwärts: Log', zeige: 'log',
   text: `Jetzt umgekehrt: Gesucht ist ein <i>z</i> mit <i>e<sup>z</sup></i> = 2·cis(45°), also die
     Startzahl. Sie ist rechts markiert. Bewegen Sie <i>x</i> und <i>y</i> (oder ziehen Sie im
     linken Bild), bis der Punkt trifft, und drücken Sie «Treffer merken».
     <b>Finden Sie zwei verschiedene <i>z</i>.</b>`,
   log: true},
];

function etappeKonstruieren(i){
  m4Buehne(m4Auftrag(i), {id: 'K', name: 'z  →  w = e^z', tisch: false}, 'Schritt für Schritt');
  document.querySelector('.buehne.m4').classList.add('bau');
  const links = document.getElementById('feldK');
  const feld = document.getElementById('feld');
  window._zustaendig = () => false;
  const K = M4.konstruktion;
  const Zs = M4.start;
  const W = {x: Math.log(2), y: Math.PI / 4};           // Log der Startzahl, Hauptwert
  const ZIEL = {re: Zs.re, im: Zs.im};
  let schritt = Number(m4T('m4s') || 0);
  let x = Number(m4T('m4x') || K.x0), y = Number(m4T('m4y') || K.y0);
  const treffer = () => JSON.parse(m4T('m4treffer') || '[]');

  links.style.overflow = 'auto';
  links.innerHTML = `<div class="m4bau">
    <svg id="m4svg" viewBox="0 0 700 430"></svg>
    <div class="m4regler">
      <label for="m4rx" style="color:#1D7F62">x (Realteil)</label>
      <input type="range" id="m4rx" min="${K.xmin}" max="${K.xmax}" step="0.01">
      <span class="w" id="m4ox"></span>
      <label for="m4ry" style="color:#C2562F">y (Imaginärteil)</label>
      <input type="range" id="m4ry" min="${K.ymin}" max="${K.ymax}" step="0.01">
      <span class="w" id="m4oy"></span>
    </div>
    <div class="m4fuss" style="margin:2px 0">
      <button class="m4knopf" id="m4start">Startzahl einstellen</button>
      <button class="m4knopf" id="m4plus">y + 2π</button>
      <button class="m4knopf" id="m4minus">y − 2π</button>
      <button class="m4knopf voll" id="m4merk" hidden>Treffer merken</button>
    </div>
    <div class="m4ablesen" id="m4ablesen"></div></div>`;

  const svg = links.querySelector('#m4svg');
  const rx = links.querySelector('#m4rx'), ry = links.querySelector('#m4ry');
  const NS = 'http://www.w3.org/2000/svg';
  const TEAL = '#1D7F62', ROT = '#C2562F', TINTE = '#2d2924';
  const L = {ox: 110, oy: 215, s: 26}, Rr = {ox: 480, oy: 215, s: 40};
  const f = (n, d = 2) => n.toFixed(d).replace('.', ',').replace('-', '−');
  const kz = (a, b) => `${f(a)} ${b < 0 ? '−' : '+'} ${f(Math.abs(b))}<i>i</i>`;

  function el(t, a, p){
    const e = document.createElementNS(NS, t);
    for (const k in a) e.setAttribute(k, a[k]);
    (p || svg).appendChild(e);
    return e;
  }
  function txt(x0, y0, s, a){ const t = el('text', Object.assign({x: x0, y: y0, 'font-size': 14, fill: '#6c6357'}, a || {})); t.textContent = s; return t; }

  function zeichnen(){
    const art = M4_SCHRITTE[schritt].zeige;
    const zeigX = art !== 'y', zeigY = art !== 'x';
    const xe = zeigX ? x : 0, ye = zeigY ? y : 0;
    svg.innerHTML = '';
    // Achsen
    el('rect', {x: 50, y: 18, width: 120, height: 400, fill: 'none', stroke: '#e4d9c7'});
    el('line', {x1: 50, y1: L.oy, x2: 170, y2: L.oy, stroke: '#bbb'});
    el('line', {x1: L.ox, y1: 18, x2: L.ox, y2: 418, stroke: '#bbb'});
    [-1, 1].forEach(k => {
      const yy = L.oy - k * 2 * Math.PI * L.s;
      el('line', {x1: 50, y1: yy, x2: 170, y2: yy, stroke: '#ccc', 'stroke-dasharray': '3 3'});
      txt(174, yy + 4, (k < 0 ? '−' : '') + '2π');
    });
    txt(L.ox, 12, 'z-Ebene', {'text-anchor': 'middle'});
    el('line', {x1: 270, y1: Rr.oy, x2: 690, y2: Rr.oy, stroke: '#bbb'});
    el('line', {x1: Rr.ox, y1: 18, x2: Rr.ox, y2: 418, stroke: '#bbb'});
    txt(Rr.ox, 12, 'w-Ebene', {'text-anchor': 'middle'});
    [1, 2, 3, 4].forEach(k => txt(Rr.ox + k * Rr.s - 3, Rr.oy + 14, String(k), {'font-size': 10}));
    el('circle', {cx: Rr.ox, cy: Rr.oy, r: Rr.s, fill: 'none', stroke: '#999', 'stroke-dasharray': '3 3'});
    el('line', {x1: 195, y1: L.oy, x2: 255, y2: L.oy, stroke: '#999', 'marker-end': 'url(#m4pf)'});
    const d = el('defs', {});
    const m = el('marker', {id: 'm4pf', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto'}, d);
    el('path', {d: 'M2 1L8 5L2 9', fill: 'none', stroke: 'context-stroke', 'stroke-width': 1.5}, m);
    txt(225, L.oy - 8, 'e^z', {'text-anchor': 'middle'});

    // z-Ebene: x-Strecke und y-Strecke
    const zx = L.ox + xe * L.s, zy = L.oy - ye * L.s;
    if (zeigX) el('line', {x1: L.ox, y1: L.oy, x2: zx, y2: L.oy, stroke: TEAL, 'stroke-width': 3, 'stroke-linecap': 'round'});
    if (zeigY) el('line', {x1: zx, y1: L.oy, x2: zx, y2: zy, stroke: ROT, 'stroke-width': 3, 'stroke-linecap': 'round'});
    el('circle', {cx: zx, cy: zy, r: 4.5, fill: TINTE});

    // w-Ebene
    const r = Math.exp(xe);
    if (zeigX) el('circle', {cx: Rr.ox, cy: Rr.oy, r: r * Rr.s, fill: 'none', stroke: TEAL, 'stroke-width': 1.8});
    if (zeigY){
      const n = Math.max(24, Math.ceil(Math.abs(ye) * 30)), pts = [];
      for (let k = 0; k <= n; k++){
        const t = ye * k / n, rr = 1 + 0.08 * Math.floor(Math.abs(t) / (2 * Math.PI) + 1e-9);
        pts.push((Rr.ox + rr * Rr.s * Math.cos(t)).toFixed(1) + ',' + (Rr.oy - rr * Rr.s * Math.sin(t)).toFixed(1));
      }
      el('polyline', {points: pts.join(' '), fill: 'none', stroke: ROT, 'stroke-width': 3.5, 'stroke-linecap': 'round'});
      el('line', {x1: Rr.ox, y1: Rr.oy, x2: Rr.ox + 4.9 * Rr.s * Math.cos(ye), y2: Rr.oy - 4.9 * Rr.s * Math.sin(ye),
                  stroke: '#999', 'stroke-dasharray': '4 3'});
    }
    const wx = Rr.ox + r * Rr.s * Math.cos(ye), wy = Rr.oy - r * Rr.s * Math.sin(ye);
    if (art === 'xy' || art === 'log'){
      el('line', {x1: Rr.ox, y1: Rr.oy, x2: wx, y2: wy, stroke: TINTE, 'stroke-width': 1.5});
      el('circle', {cx: wx, cy: wy, r: 4.5, fill: TINTE});
    }
    if (art === 'log'){
      el('circle', {cx: Rr.ox + ZIEL.re * Rr.s, cy: Rr.oy - ZIEL.im * Rr.s, r: 9, fill: 'none', stroke: '#7A5AA6', 'stroke-width': 2.5});
      txt(Rr.ox + ZIEL.re * Rr.s + 12, Rr.oy - ZIEL.im * Rr.s - 8, 'Ziel 2·cis(45°)', {fill: '#7A5AA6'});
      treffer().forEach(([a, b]) => el('circle', {cx: L.ox + a * L.s, cy: L.oy - b * L.s, r: 5, fill: '#7A5AA6'}));
    }

    // Ablesen
    const deg = ((ye * 180 / Math.PI) % 360 + 360) % 360;
    const runden = Math.floor(Math.abs(ye) / (2 * Math.PI));
    let s = '';
    if (zeigX) s += `<span style="color:${TEAL}">Kreis: Radius e<sup>${f(xe)}</sup> = ${f(r)}</span><br>`;
    if (zeigY) s += `<span style="color:${ROT}">Bogen der Länge ${f(ye)} auf dem Einheitskreis${runden ? ` (${runden}× ganz herum)` : ''} → Richtung ${f(deg, 0)}°</span><br>`;
    if (art === 'xy' || art === 'log') s += `<i>w</i> = ${f(r)}·cis(${f(deg, 0)}°) ≈ ${kz(r * Math.cos(ye), r * Math.sin(ye))}`;
    links.querySelector('#m4ablesen').innerHTML = s;
    links.querySelector('#m4ox').textContent = zeigX ? f(x) : '—';
    links.querySelector('#m4oy').textContent = zeigY ? f(y) : '—';
    rx.disabled = !zeigX; ry.disabled = !zeigY;
    rx.value = x; ry.value = y;
    links.querySelector('#m4plus').hidden = !zeigY;
    links.querySelector('#m4minus').hidden = !zeigY;
    links.querySelector('#m4merk').hidden = art !== 'log';
  }

  function setze(nx, ny){
    x = Math.max(K.xmin, Math.min(K.xmax, nx));
    y = Math.max(K.ymin, Math.min(K.ymax, ny));
    m4T('m4x', String(x)); m4T('m4y', String(y));
    zeichnen();
  }
  rx.oninput = () => setze(Number(rx.value), y);
  ry.oninput = () => setze(x, Number(ry.value));
  links.querySelector('#m4start').onclick = () => setze(K.x0, K.y0);
  links.querySelector('#m4plus').onclick = () => setze(x, y + 2 * Math.PI);
  links.querySelector('#m4minus').onclick = () => setze(x, y - 2 * Math.PI);
  // Im linken Bild ziehen setzt z
  const ziehen = e => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    if (q.x > 190) return;
    const art = M4_SCHRITTE[schritt].zeige;
    setze(art === 'y' ? x : (q.x - L.ox) / L.s, art === 'x' ? y : (L.oy - q.y) / L.s);
  };
  svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); ziehen(e); svg._zieht = true; });
  svg.addEventListener('pointermove', e => { if (svg._zieht) ziehen(e); });
  svg.addEventListener('pointerup', () => { svg._zieht = false; });

  links.querySelector('#m4merk').onclick = () => {
    const r = Math.exp(x);
    const dx = r * Math.cos(y) - ZIEL.re, dy = r * Math.sin(y) - ZIEL.im;
    const t = treffer();
    const box = feld.querySelector('#m4logmeldung');
    if (Math.hypot(dx, dy) > 0.15){ box.textContent = 'Noch kein Treffer — der Punkt liegt noch neben dem Ziel.'; return; }
    if (t.some(([, b]) => Math.abs(b - y) < 1)){ box.textContent = 'Dieses z haben Sie schon. Gibt es noch ein anderes?'; return; }
    t.push([x, y]); m4T('m4treffer', JSON.stringify(t));
    frage(); zeichnen();
  };

  function frage(){
    const S = M4_SCHRITTE[schritt];
    const leiste = M4_SCHRITTE.map((s, k) => `<button data-s="${k}" class="${k === schritt ? 'an' : ''} ${m4T('m4ok' + k) ? 'fertig' : ''}">${k + 1} · ${s.name}</button>`).join('');
    let html = `<div class="m4schritte">${leiste}</div><div class="m4frage"><h4>Schritt ${schritt + 1} · ${S.name}</h4><p>${S.text}</p>`;
    const block = (q, key) => {
      const gew = m4T('m4a' + key);
      const ok = gew !== '' && Number(gew) === q.richtig;
      return `<div class="m4wahl" data-k="${key}">${q.wahl.map((w, j) =>
          `<button data-j="${j}" class="${String(j) === gew ? 'an' : ''}">${w}</button>`).join('')}</div>
        <p class="m4meldung ${ok ? 'ok' : ''}">${gew === '' ? '' : ok ? 'Richtig.' : 'Noch nicht. ' + q.falsch}</p>`;
    };
    if (S.log){
      const t = treffer();
      html += `<p class="m4meldung" id="m4logmeldung">${t.length ? 'Gefunden: ' + t.map(([a, b]) => `<i>z</i> = ${kz(a, b)}`).join(' · ') : ''}</p>`;
      if (t.length >= 2){
        html += `<p class="m4meldung ok">Zwei Treffer. Sie liegen genau 2π ≈ 6,28 übereinander: Wer den Bogen
          einmal mehr herumwickelt, landet am selben Punkt. Darum hat Log unendlich viele Lösungen,
          z = 0,69 + (0,79 + 2πk)i. Der Hauptwert 0,69 + 0,79i ist Ihre Karte aus Etappe 1.</p>`;
        m4T('m4ok' + schritt, '1');
      }
    } else {
      html += block(S, String(schritt));
      if (S.dann && Number(m4T('m4a' + schritt)) === S.richtig && m4T('m4a' + schritt) !== '')
        html += `<p>${S.dann.text}</p>` + block(S.dann, schritt + 'b');
    }
    if (schritt < M4_SCHRITTE.length - 1) html += `<div class="m4fuss"><button class="m4knopf" id="m4naechst">Nächster Schritt</button></div>`;
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>` + html + '</div>';
    feld.querySelectorAll('.m4schritte button').forEach(b => b.onclick = () => { schritt = Number(b.dataset.s); m4T('m4s', String(schritt)); frage(); zeichnen(); });
    feld.querySelectorAll('.m4wahl').forEach(w => {
      const key = w.dataset.k;
      const q = key.endsWith('b') ? S.dann : S;
      w.querySelectorAll('button').forEach(b => b.onclick = () => {
        m4T('m4a' + key, b.dataset.j);
        const fertig = Number(m4T('m4a' + schritt)) === S.richtig && m4T('m4a' + schritt) !== ''
          && (!S.dann || (m4T('m4a' + schritt + 'b') !== '' && Number(m4T('m4a' + schritt + 'b')) === S.dann.richtig));
        m4T('m4ok' + schritt, fertig ? '1' : '');
        frage();
      });
    });
    const n = feld.querySelector('#m4naechst');
    if (n) n.onclick = () => { schritt++; m4T('m4s', String(schritt)); frage(); zeichnen(); };
  }

  frage();
  zeichnen();
  window._m4weg = null;
}

/* ══════════════════ Etappe 4 · Zusammenfassung ══════════════════ */
function etappeZusammenfassung(i){
  const a = m4Auftrag(i);
  const b = document.getElementById('buehne');
  window._nachAblegen = null;
  window._zustaendig = () => false;
  const offen = m4T('m4auf') === '1';
  b.innerHTML = `
    <div class="auftrag"><span class="rang">${a.rang}</span>
      <span class="titel">${a.titel}</span><span class="text">${a.text}</span></div>
    <div class="m4zus">
      <p><b>Ihr Satz:</b> Wann rechnet man am besten in Normalform, wann in Polarform, und was tun
        <i>e<sup>z</sup></i> und Log? Und warum hat Log unendlich viele Lösungen?</p>
      <textarea id="m4satz" placeholder="Hier schreiben">${m4T('m4satz').replace(/</g, '&lt;')}</textarea>
      <p><button class="m4knopf voll" id="m4aufdecken">${offen ? 'Wieder zudecken' : 'Aufdecken'}</button></p>
      <div class="m4auf" ${offen ? '' : 'hidden'}>
        <p><b>Strecken geht überall, Potenzen und Wurzeln gehen in Polarform,
          <i>e<sup>z</sup></i> und Log führen von einer Form in die andere.</b></p>
        <table><tr><th></th><th>w in Normalform</th><th>w in Polarform</th></tr>
          <tr><th>z in Normalform</th><td>verdoppeln, halbieren, verdreifachen, dritteln</td><td><i>e<sup>z</sup></i></td></tr>
          <tr><th>z in Polarform</th><td>Log(<i>z</i>)</td><td>quadrieren, kubieren, Wurzeln — und auch die Streckungen</td></tr></table>
        <p><b><i>e<sup>z</sup></i> geometrisch:</b> Der Realteil <i>x</i> gibt über <i>e<sup>x</sup></i> den Kreis,
          auf dem <i>w</i> liegt. Der Imaginärteil <i>y</i> wird als Bogen auf dem Einheitskreis abgelegt
          und gibt die Richtung — im Bogenmass, denn auf dem Einheitskreis ist die Bogenlänge der Winkel.</p>
        <p><b>Darum hat Log unendlich viele Lösungen:</b> <i>y</i> und <i>y</i> + 2π wickeln sich an dieselbe
          Stelle. Ebenso haben Quadrat- und Kubikwurzel zwei bzw. drei Lösungen.</p>
      </div>
    </div>
    <div class="leiste"></div>`;
  _leisteChrome(b);
  const t = b.querySelector('#m4satz');
  t.addEventListener('input', () => { stand.texte.m4satz = t.value; });
  /* FEHLERBEHOBEN (2026-12-06, im Browser gesehen): Aufdecken baute die
     Etappe neu und nahm dabei den Weiter-Knopf mit, den los() anhaengt.
     Ursache: Neubau statt Umschalten. Jetzt wird nur umgeschaltet. */
  const kn = b.querySelector('#m4aufdecken'), auf = b.querySelector('.m4auf');
  kn.onclick = () => {
    const jetzt = m4T('m4auf') !== '1';
    m4T('m4auf', jetzt ? '1' : '');
    auf.hidden = !jetzt;
    kn.textContent = jetzt ? 'Wieder zudecken' : 'Aufdecken';
  };
  window._m4weg = null;
}

/* ───────── Kein Zwischensichern (wie Meilenstein 1-3) ───────── */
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

/* ───────── «Weiter» im Auftragskopf (wie Meilenstein 1-3, ohne Frage davor) ───────── */
(function(){
  const _los = window.los;
  window.los = function(){
    const r = _los.apply(this, arguments);
    if (stand.aufnahme === null) return r;
    const kopf = document.querySelector('.auftrag');
    if (!kopf || kopf.querySelector('.weiter')) return r;
    const nach = stand.etappe + 1;
    const k = document.createElement('button');
    k.className = 'knopf weiter';
    k.textContent = nach >= ETAPPEN.length ? 'Weiter zum Mitnehmen' : 'Weiter zu Etappe ' + (nach + 1);
    k.onclick = () => { stand.etappe = nach; los(); nav(); };
    const schild = kopf.querySelector('.rang');
    if (schild) schild.insertAdjacentElement('afterend', k);
    else kopf.insertAdjacentElement('afterbegin', k);
    return r;
  };
})();

function m4Etappe(fn){ return function(){
  if (window._m4weg) window._m4weg();
  window._m4weg = null;
  fn();
}; }

ETAPPEN.length = 0;
ETAPPEN.push(m4Etappe(() => etappeRechnen(0)),
             m4Etappe(() => etappeSortieren(1)),
             m4Etappe(() => etappeKonstruieren(2)),
             m4Etappe(() => etappeZusammenfassung(3)));
