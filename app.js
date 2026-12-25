{
const $ = s => document.querySelector(s), GIORNO = 864e5;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const utc = s => new Date(s + 'T00:00:00Z');
const f = (d, o) => d.toLocaleDateString('it-IT', { timeZone: 'UTC', ...o });
const euro = n => (Math.round(n / 10) * 10).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
const metri = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' m';
const durata = v => (utc(v.a) - utc(v.da)) / GIORNO + 1;
const periodo = v => {
  const a = utc(v.da), b = utc(v.a);
  if (a.getUTCMonth() === b.getUTCMonth()) {
    return `${f(a, { weekday: 'short' })} ${a.getUTCDate()} – ${f(b, { weekday: 'short' })} ${b.getUTCDate()} ${f(b, { month: 'long' })}`;
  }
  return `${f(a, { weekday: 'short' })} ${a.getUTCDate()} ${f(a, { month: 'short' })} – ${f(b, { weekday: 'short' })} ${b.getUTCDate()} ${f(b, { month: 'short' })}`;
};
const periodoBreve = (v, mFmt = 'short') => {
  const a = utc(v.da), b = utc(v.a);
  if (a.getUTCMonth() === b.getUTCMonth()) {
    return `${a.getUTCDate()}–${b.getUTCDate()} ${f(b, { month: mFmt })}`;
  }
  return `${a.getUTCDate()} ${f(a, { month: 'short' })} – ${b.getUTCDate()} ${f(b, { month: 'short' })}`;
};
const dataCorta = v => {
  const a = utc(v.da), b = utc(v.a);
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()}–${b.getUTCDate()}`
    : `${a.getUTCDate()}/${a.getUTCMonth() + 1}–${b.getUTCDate()}/${b.getUTCMonth() + 1}`;
};
const salva = (k, x) => { try { localStorage.setItem('sudamerica27:' + k, JSON.stringify(x)); } catch {} };
const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem('sudamerica27:' + k)) ?? d; } catch { return d; } };
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Parsing hash esteso (#id?s=stile&e=0,1) per link condivisibili */
const parseHash = () => {
  const raw = location.hash.slice(1);
  if (!raw) return {};
  const [id, qs] = raw.split('?');
  const p = new URLSearchParams(qs || '');
  return { id, s: p.get('s'), e: p.get('e') };
};
const h0 = parseHash();
let viaggio = VIAGGI.find(v => v.id === h0.id) || VIAGGI.find(v => v.id === leggi('giro')) || VIAGGI[0];
let stile = h0.s !== null && [0, 1, 2].includes(+h0.s) ? +h0.s : leggi('stile', 1);
if (h0.e !== null && h0.id) {
  salva('extra:' + viaggio.id, h0.e ? h0.e.split(',').map(Number).filter(n => !isNaN(n)) : []);
}
let mappa = null;
/* foto con versione leggera da 900 px per telefoni e riquadri piccoli */
const sorgenti = F => `${F.f.replace('foto/', 'foto/m/').replace('.jpg', '.webp')} 900w, ${F.f} 1800w`;
const foto = (F, sizes, extra = '') => `<img src="${F.f}" srcset="${sorgenti(F)}" sizes="${sizes}" alt="${esc(F.alt)}" decoding="async" ${extra}${F.p ? ` style="object-position:${F.p}"` : ''}>`;
const cambiaFoto = (im, F, sizes) => { im.sizes = sizes; im.srcset = sorgenti(F); im.src = F.f; im.alt = F.alt; im.style.objectPosition = F.p || ''; };
const STILI = [{ dormire: .62, mangiare: .7 }, { dormire: 1, mangiare: 1 }, { dormire: 1.65, mangiare: 1.45 }];

/* ---- Animazione numeri rolling ---- */
function animaEuro(el, target) {
  if (calmo || !el) { if (el) el.textContent = euro(target); return; }
  const start = Number(el.dataset.val ?? target), t0 = performance.now(), dur = 420;
  el.dataset.val = String(target);
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = euro(start + (target - start) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---- sole: alba e tramonto reali, in minuti dell'ora locale ---- */
/* Il Cile (non Aysén e Magallanes) torna all'ora solare nella notte tra il 3 e il 4 aprile 2027 */
const FINE_ESTATE_CILE = utc('2027-04-04');
const fuso = (id, d) => {
  const estate = d < FINE_ESTATE_CILE;
  if (id === 'sanpedro' || id === 'scl') return estate ? -3 : -4;
  if (id === 'rapanui') return estate ? -5 : -6;
  return id === 'uyuni' ? -4 : -3;
};
const ora = m => `${m / 60 | 0}:${String(m % 60).padStart(2, '0')}`;
function sole(id, d) {
  const L = LUOGHI[id], lon = L.realLon ?? L.lon, r = Math.PI / 180, n = (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / GIORNO, g = 2 * Math.PI / 365 * (n - .5);
  const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
  const de = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g);
  const ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(L.lat * r) * Math.cos(de)) - Math.tan(L.lat * r) * Math.tan(de)) / r;
  const mezzo = 720 - 4 * lon - eq + fuso(id, d) * 60;
  return [mezzo - 4 * ha, mezzo + 4 * ha].map(x => Math.round(x / 5) * 5);
}
/* "25 km, 850 m di salita, 8-9 ore" -> numeri in evidenza, più quanta luce del giorno si usa */
function camminata(g, luogo, d) {
  const [alba, tram] = sole(luogo, d), tot = tram - alba;
  const pezzi = g.cam.split(/, /).map(x => x.replace(/^(circa )?([\d.,]+(?:-\d+)?(?: (?:km|m|ore)\b)?)/, '$1<b>$2</b>'));
  const ore = g.cam.match(/(\d+)(?:-(\d+))? ore/), max = ore && +(ore[2] || ore[1]);
  const h = Math.floor(tot / 60), m = tot % 60;
  return `<ul class="cam">${pezzi.map(x => `<li>${x}</li>`).join('')}</ul>
    <div class="luce">${max ? `<span>alba ${ora(alba)}</span><i style="--w:${Math.min(100, max * 60 / tot * 100).toFixed(0)}%"></i><span>tramonto ${ora(tram)}</span><small>${max} ore di cammino su ${h} h${m ? ` ${m} min` : ''} di luce</small>` : `<span>luce dalle ${ora(alba)} alle ${ora(tram)}</span>`}</div>`;
}

/* ---- numeri di sintesi, ricavati dalle giornate ---- */
const lungo = g => g.cam && !/bici/.test(g.cam) && +g.cam.match(/\d+/)[0] > 15;
const riepilogo = v => {
  const G = v.tappe.flatMap(t => t.giorni);
  return { G, pieni: G.filter(g => g.k !== 'v').length, riserva: G.filter(g => g.k === 'r').length, lunghi: G.filter(lungo).length, max: Math.max(...G.map(g => g.m)), notte: Math.max(...G.map(g => g.n)) };
};

/* ---- Lightbox full-screen con crediti Wikimedia ---- */
const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lbCred = $('#lb-cred'), lbNum = $('#lb-num');
let lbItems = [], lbIdx = 0;
const lbShow = i => {
  if (!lbItems.length) return;
  lbIdx = (i + lbItems.length) % lbItems.length;
  const F = lbItems[lbIdx];
  lbImg.src = F.f; lbImg.alt = F.alt;
  lbCap.textContent = F.alt;
  lbCred.textContent = F.a ? `Foto: ${F.a} (${F.lic})` : '';
  lbNum.textContent = lbItems.length > 1 ? `${lbIdx + 1} / ${lbItems.length}` : '';
};
let lbDa = null;
const lbOpen = (items, i = 0) => { lbDa = document.activeElement; lbItems = items; lb.hidden = false; document.body.style.overflow = 'hidden'; lbShow(i); $('#lb-close').focus(); };
const lbClose = () => { lb.hidden = true; document.body.style.overflow = ''; lbDa?.focus({ preventScroll: true }); };
$('#lb-close').addEventListener('click', lbClose);
$('#lb-prev').addEventListener('click', () => lbShow(lbIdx - 1));
$('#lb-next').addEventListener('click', () => lbShow(lbIdx + 1));
lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lbClose();
  if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
  if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
});

/* ---- apertura ---- */
const suTelefono = () => innerWidth <= 900;
$('#giri').innerHTML = VIAGGI.map(v => `<button type="button" class="giro" role="radio" id="giro-${v.id}" data-id="${v.id}"><b>${esc(v.nome)}</b><span class="dove">${esc(v.luoghi)}<br>${periodo(v)}</span><span class="durata">${durata(v)} giorni</span><span class="ferie">${v.ferie} di ferie</span><img src="${FOTO[v.eroe].f.replace('foto/', 'foto/m/').replace('.jpg', '.webp')}" alt="" loading="lazy"></button>`).join('');
$('#barra-select').innerHTML = VIAGGI.map(v => `<option value="${v.id}">${esc(v.nome)}</option>`).join('');
$('#cmp-a').innerHTML = $('#cmp-b').innerHTML = VIAGGI.map(v => `<option value="${v.id}">${esc(v.nome)}</option>`).join('');

/* ---- calendario (20 marzo – 30 aprile 2027) ---- */
{
  const T0 = utc('2027-03-20'), N = 42, pos = s => (utc(s) - T0) / GIORNO, pc = n => (n / N * 100).toFixed(3) + '%';
  let h = `<div class="lab vuota"></div><div class="pista mesi" style="--giorni:${N}"><b style="left:0">Marzo</b><b style="left:${pc(pos('2027-04-01'))}">Aprile</b>`;
  for (let i = 0; i < N; i++) {
    const d = new Date(+T0 + i * GIORNO);
    if (d.getUTCDay() === 1) h += `<span style="left:${pc(i)}">${d.getUTCDate()}</span>`;
  }
  h += '</div>';
  const imp = IMPEGNI.map(m => `<s class="imp" style="left:${pc(pos(m.da))};width:${pc(pos(m.a) - pos(m.da) + 1)}"></s>`).join('');
  const fest = FESTIVI.map(x => `<s class="fest" style="left:${pc(pos(x.data))};width:${pc(1)}"></s>`).join('');
  h += VIAGGI.map(v => `<div class="lab">${esc(v.nome)}<small>${v.ferie} giorni di ferie</small></div><div class="pista v">${fest}${imp}<button type="button" class="barretta" data-id="${v.id}" data-corto="${dataCorta(v)}" aria-label="${esc(v.nome)}, ${periodo(v)}" style="left:${pc(pos(v.da))};width:${pc(durata(v))};background:${v.colore};color:${v.testo}"><span>${durata(v)} giorni</span><span>${periodoBreve(v)}</span></button></div>`).join('');
  h += `<div class="fondo" style="--giri:${VIAGGI.length}">`;
  for (let i = 0; i < N; i++) if ([0, 6].includes(new Date(+T0 + i * GIORNO).getUTCDay())) h += `<i style="left:${pc(i)};width:${pc(1)}"></i>`;
  h += FESTIVI.map(x => `<b style="left:${pc(pos(x.data))};width:${pc(1)}"><span>${esc(x.nome)}</span></b>`).join('');
  h += IMPEGNI.map(m => `<u style="left:${pc(pos(m.da))};width:${pc(pos(m.a) - pos(m.da) + 1)}"></u>`).join('');
  h += IMPEGNI.filter(m => m.nome).map(m => {
    const da = pos(m.etichettaDa || m.da), a = pos(m.etichettaA || m.a);
    return `<span class="imp-lbl" style="left:${pc(da + (a - da + 1) / 2)}">${esc(m.nome)}</span>`;
  }).join('');
  $('#cal').innerHTML = h + '</div><p class="nota solo-tel">In giallo Pasquetta. A strisce le date bloccate: 15, 17–18 aprile e il congresso di Milano, 24–26.</p>';
}

/* ---- clima: solo i posti del giro, gli altri a richiesta ---- */
function clima() {
  // un periodo conta se ci si dorme almeno due notti
  const T0 = +utc(viaggio.da), notti = [0, 0, 0, 0];
  riepilogo(viaggio).G.forEach((g, i) => {
    const d = new Date(T0 + i * GIORNO), x = d.getUTCDate();
    if (g.n) notti[d.getUTCMonth() === 2 ? 0 : x <= 10 ? 1 : x <= 20 ? 2 : 3]++;
  });
  const on = notti.map(n => n > 1 ? ' on' : '');
  // una sola tinta, dal quasi bianco al blu: più scuro = più pioggia
  const tinta = p => { const k = Math.min(1, p / 58); return `rgb(${[[244, 121], [247, 172], [249, 205]].map(([a, b]) => Math.round(a + (b - a) * k)).join()})`; };
  const righe = [...CLIMA.righe].sort((a, b) => viaggio.clima.includes(b.nome) - viaggio.clima.includes(a.nome));
  $('#clima').innerHTML = `<div class="col"></div>${CLIMA.colonne.map((c, i) => `<div class="col${on[i]}">${c.replace('-', '–')}</div>`).join('')}` + righe.map(r => {
    const x = viaggio.clima.includes(r.nome) ? '' : ' altro';
    return `<div class="lab${x}">${r.nome}<small>${r.quota}</small></div>` + r.v.map((c, i) => `<div class="cel${on[i]}${x}" style="background:${tinta(c[2])}"><b>${c[0]}° / ${c[1]}°</b><span><u style="text-decoration:none">piove il </u>${c[2]}%<u style="text-decoration:none"> dei giorni</u></span><span>${r.luce[i]} h<u style="text-decoration:none"> di luce</u></span></div>`).join('');
  }).join('');
}
$('#clima-tutti').addEventListener('click', e => {
  const on = $('#clima').classList.toggle('tutti');
  e.target.setAttribute('aria-expanded', on);
  e.target.textContent = on ? 'Mostra solo i posti di questo giro' : 'Mostra anche gli altri posti';
});

/* ---- zaino, fonti, foto ---- */
const ZAINO = [
  ['Sempre', ['Guscio antivento e impermeabile', 'Piumino e pile', 'Due strati di merino', 'Scarponi già usati', 'Bastoncini, in stiva', 'Lampada frontale', 'Guanti, berretto, scaldacollo']],
  ['Patagonia', ['Ramponcini, si noleggiano a El Chaltén', 'Copri-zaino', 'Mappe scaricate sul telefono', 'Previsioni del vento, da guardare ogni sera', 'Niente cibo fresco alla frontiera cilena']],
  ['Alta quota', ['Occhiali di categoria 4', 'Crema 50 e burrocacao', 'Sacco a pelo pesante, spesso si noleggia', 'Borraccia da almeno 2 litri', 'Dollari integri per la Bolivia', 'Farmaci per la quota, decisi prima di partire']],
  ['Strada sterrata', ['Mappe scaricate sul telefono', 'Contanti per benzina e piccoli alloggi', 'Ruota di scorta vera e cric, da controllare al ritiro', 'Acqua e cibo di riserva in auto', 'Compressore o manometro']],
  ['Caldo e sole', ['Crema 50 e cappello', 'Costume e sandali', 'Repellente per insetti', 'Maglie leggere a manica lunga', 'Sacca stagna per telefono e documenti']]
];
$('#fonti').innerHTML = FONTI.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('');
const fotoUsate = [...new Set(VIAGGI.flatMap(v => [v.eroe, ...v.tappe.flatMap(t => [t.foto, t.foto2])]).filter(Boolean))];
$('#crediti').innerHTML = fotoUsate.map(k => FOTO[k]).filter(Boolean).map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.alt)}</a>, ${esc(x.a)}, ${x.licu ? `<a href="${esc(x.licu)}" target="_blank" rel="noopener">${esc(x.lic)}</a>` : esc(x.lic)}</li>`).join('');

/* ---- costi ---- */
const voci = (v, s) => VOCI.map(([k, n]) => [n, v.costi[k] * (STILI[s][k] || 1), k]).filter(x => x[1]);
const somma = (v, s) => voci(v, s).reduce((a, x) => a + Math.round(x[1] / 10) * 10, 0);
const totaleGiro = (v, s) => {
  const scelti = leggi('extra:' + v.id, []);
  return somma(v, s) + v.extra.reduce((a, x, i) => a + (scelti.includes(i) ? x.c : 0), 0);
};
function costi() {
  const V = voci(viaggio, stile), tot = totaleGiro(viaggio, stile);
  animaEuro($('#c-tot'), tot);
  $('#c-sotto').textContent = `a testa, circa ${Math.round(tot / durata(viaggio))} € al giorno. In due ${euro(tot * 2)}.`;
  document.querySelectorAll('#c-stile button').forEach(b => { const on = +b.dataset.s === stile; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  const max = Math.max(...V.map(x => x[1]));
  $('#c-voci').innerHTML = V.map(x => `<div><span>${x[0]}</span><b>${euro(x[1])}</b><i style="width:${x[1] / max * 100}%"></i></div>`).join('');
  $('#p-costo').textContent = euro(tot);
  tabella(); affianca();
}

/* ---- confronto: tabella ordinabile ---- */
const COLONNE = [
  ['Giro', null], ['Giorni', v => durata(v)], ['Ferie', v => v.ferie], ['Giorni pieni', (v, r) => r.pieni], ['Di riserva', (v, r) => r.riserva],
  ['Oltre 15 km', (v, r) => r.lunghi], ['Punto più alto', (v, r) => r.max, metri], ['Notte più alta', (v, r) => r.notte, metri], ['A testa', v => totaleGiro(v, stile), euro]
];
let ordine = { c: 0, giu: false };
function tabella() {
  const righe = VIAGGI.map((v, i) => { const r = riepilogo(v); return { v, x: COLONNE.map(([, fn]) => fn ? fn(v, r) : i) }; });
  righe.sort((a, b) => (a.x[ordine.c] - b.x[ordine.c]) * (ordine.giu ? -1 : 1));
  const M = Math.max(...righe.map(r => r.x.at(-1)));
  $('#tab').innerHTML = `<thead><tr>${COLONNE.map(([n], i) => `<th scope="col"${ordine.c === i && i ? ` aria-sort="${ordine.giu ? 'descending' : 'ascending'}"` : ''}><button type="button" data-col="${i}">${n}</button></th>`).join('')}</tr></thead><tbody>${righe.map(({ v, x }) => `<tr data-id="${v.id}" class="${v === viaggio ? 'on' : ''}" style="--k:${v.colore}">${x.map((n, i) => {
    if (!i) return `<td><button type="button" aria-pressed="${v === viaggio}"><i></i>${esc(v.nome)}</button></td>`;
    const testo = (COLONNE[i][2] || String)(n);
    return `<td data-l="${COLONNE[i][0]}">${i === x.length - 1 ? `<div class="euro"><i style="--w:${(n / M * 100).toFixed(1)}%"></i><span>${testo}</span></div>` : testo}</td>`;
  }).join('')}</tr>`).join('')}</tbody>`;
}
$('#tab').addEventListener('click', e => {
  const c = e.target.closest('[data-col]');
  if (c) {
    const i = +c.dataset.col;
    ordine = { c: i, giu: i && ordine.c === i ? !ordine.giu : false };
    tabella(); $(`#tab [data-col="${i}"]`).focus({ preventScroll: true });
    return;
  }
  const r = e.target.closest('tr[data-id]');
  if (r) { const y = $('#confronto').getBoundingClientRect().top; scegli(r.dataset.id); scrollBy({ top: $('#confronto').getBoundingClientRect().top - y, behavior: 'instant' }); $(`#tab tr[data-id=${r.dataset.id}] button`).focus({ preventScroll: true }); }
});
function affianca() {
  for (const k of ['a', 'b']) {
    const v = VIAGGI.find(x => x.id === $('#cmp-' + k).value) || VIAGGI[0], col = $('#cmp-col-' + k);
    col.style.setProperty('--k', v.colore); col.style.setProperty('--kt', v.testo);
    $('#cmp-body-' + k).innerHTML = `<p>${esc(v.perche)}</p><p><strong>Limite:</strong> ${esc(v.contro)}</p>`;
  }
}
$('#cmp-a').addEventListener('change', affianca);
$('#cmp-b').addEventListener('change', affianca);

/* ---- quota: colonne = notte, punto = massimo del giorno ---- */
let qGiorni = [], qScelto = 0;
function quota() {
  const T0 = +utc(viaggio.da); let ultima = viaggio.eroe, i = 0;
  qGiorni = viaggio.tappe.flatMap(t => { ultima = t.foto || ultima; return t.giorni.map(g => ({ ...g, foto: ultima, d: new Date(T0 + i++ * GIORNO) })); });
  $('#qt-giorni').innerHTML = qGiorni.map((g, k) => `<button type="button" role="tab" data-qi="${k}" aria-label="${f(g.d, { day: 'numeric', month: 'long' })}, ${esc(g.t)}: massimo ${metri(g.m)}, ${g.n ? 'notte a ' + metri(g.n) : 'notte in volo o a casa'}"></button>`).join('');
  qScelto = qGiorni.reduce((a, g, k) => g.m > qGiorni[a].m ? k : a, 0);
  disegnaQuota(); mostraGiorno(qScelto);
}
function disegnaQuota() {
  const box = $('#qt-area'), W = box.clientWidth, H = box.clientHeight; if (!W || !qGiorni.length) return;
  const sx = 46, su = 40, giu = 30, n = qGiorni.length, passo = (W - sx) / n, picco = Math.max(...qGiorni.map(g => g.m));
  const max = picco < 2000 ? 2000 : 5000, scala = max === 2000 ? 500 : 1000, y = m => su + (1 - m / max) * (H - su - giu), x = k => sx + (k + .5) * passo, lar = Math.max(4, passo - 3);
  $('#qt-giorni').style.left = sx + 'px';
  let s = '';
  for (let m = 0; m <= max; m += scala) {
    const tre = m === 3000;
    s += `<line class="${tre ? 'tremila' : 'gr'}" x1="${sx}" x2="${W}" y1="${y(m)}" y2="${y(m)}"/><text class="${tre ? 'tre' : ''}" x="${sx - 8}" y="${y(m) + 5}" text-anchor="end">${m.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}</text>`;
  }
  qGiorni.forEach((g, k) => {
    const cx = x(k), prima = k ? qGiorni[k - 1].n : 0, salto = g.n - prima;
    s += `<rect class="sel" data-k="${k}" x="${cx - passo / 2}" y="${su - 8}" width="${passo}" height="${H - su + 8}" visibility="hidden"/>`;
    if (g.n) { const h = Math.max(2, y(0) - y(g.n)); s += `<path class="cols" data-k="${k}" d="M${cx - lar / 2} ${y(0)}v${-h + Math.min(4, h)}q0 ${-Math.min(4, h)} 4 ${-Math.min(4, h)}h${lar - 8 > 0 ? lar - 8 : 0}q4 0 4 ${Math.min(4, h)}v${h - Math.min(4, h)}z"/>`; }
    if (g.m > 60) s += (g.m > g.n + 40 ? `<line class="stelo" x1="${cx}" x2="${cx}" y1="${y(Math.max(g.n, 0))}" y2="${y(g.m)}"/>` : '') + `<circle class="punto" cx="${cx}" cy="${y(g.m)}" r="5.5"/>`;
    // sopra i 3.000 m la notte non dovrebbe salire di più di 500 m
    if (g.n > 3000 && salto > 500) s += `<text class="salto" x="${cx}" y="${su - 14}" text-anchor="${k > n * .6 ? 'end' : 'middle'}">+${metri(salto)} in una notte</text>`;
    if (passo > 25 || !(k % 2)) s += `<text class="gio" data-k="${k}" x="${cx}" y="${H - 8}" text-anchor="middle">${g.d.getUTCDate()}</text>`;
  });
  $('#qt-svg').innerHTML = s;
  segnaGiorno();
}
const segnaGiorno = () => {
  $('#qt-svg').querySelectorAll('.sel').forEach(r => r.setAttribute('visibility', +r.dataset.k === qScelto ? 'visible' : 'hidden'));
  $('#qt-svg').querySelectorAll('.cols,.gio').forEach(r => r.classList.toggle('on', +r.dataset.k === qScelto));
};
function mostraGiorno(k) {
  const g = qGiorni[k]; if (!g) return;
  qScelto = k; segnaGiorno();
  [...$('#qt-giorni').children].forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.tabIndex = j === k ? 0 : -1; });
  const F = FOTO[g.foto], im = $('#qt-img');
  if (im.getAttribute('src') !== F.f) cambiaFoto(im, F, '(max-width:900px) 100vw, 36vw');
  $('#qt-giorno').textContent = f(g.d, { weekday: 'long', day: 'numeric', month: 'long' });
  $('#qt-titolo').textContent = g.t;
  $('#qt-max').textContent = g.m ? metri(g.m) : 'in volo';
  $('#qt-notte').textContent = g.n ? metri(g.n) : k === qGiorni.length - 1 ? 'casa' : 'in volo';
}
for (const ev of ['pointerover', 'focusin', 'click']) $('#qt-giorni').addEventListener(ev, e => { const b = e.target.closest('[data-qi]'); if (b) mostraGiorno(+b.dataset.qi); });
$('#qt-giorni').addEventListener('keydown', e => {
  const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!p) return;
  e.preventDefault(); $('#qt-giorni').children[(qScelto + p + qGiorni.length) % qGiorni.length].focus();
});
const guardaQuota = new ResizeObserver(disegnaQuota); guardaQuota.observe($('#qt-area'));
document.fonts?.ready.then(disegnaQuota);

/* ---- prenotazioni ---- */
function conta() {
  const k = leggi('fatto:' + viaggio.id, []).length, n = viaggio.prenota.length;
  $('#b-conta').textContent = k ? `${k} su ${n} già fatte. Le spunte restano salvate su questo dispositivo.` : `${n} cose, in ordine di scadenza. Le spunte restano salvate su questo dispositivo.`;
  $('#b-prog-fill').style.width = `${n ? (k / n * 100).toFixed(1) : 0}%`;
}

/* ---- tutto ciò che dipende dal giro ---- */
let galleria = [];
function mostra(v, muovi) {
  viaggio = v; salva('giro', v.id);
  const r = document.documentElement.style;
  r.setProperty('--c', v.colore); r.setProperty('--t', v.testo); r.setProperty('--s', v.scuro);
  $('meta[name=theme-color]').content = v.colore;

  document.querySelectorAll('.giro').forEach(b => { const on = b.dataset.id === v.id; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  document.querySelectorAll('.barretta').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === v.id));
  $('#barra-select').value = v.id;
  $('#cmp-a').value = v.id;
  if (!$('#cmp-b').value || $('#cmp-b').value === v.id) $('#cmp-b').value = VIAGGI[(VIAGGI.indexOf(v) + 1) % VIAGGI.length].id;

  const chiavi = [...new Set([v.eroe, ...v.tappe.flatMap(t => [t.foto, t.foto2])].filter(Boolean))];
  galleria = chiavi.map(k => FOTO[k]);
  cambiaFoto($('#cop-img'), FOTO[v.eroe], '100vw');
  $('#p-nome').textContent = v.nome; $('#p-perche').textContent = v.perche; $('#p-contro').textContent = v.contro;
  const R = riepilogo(v);
  $('#p-dati').innerHTML = [
    ['Date', periodoBreve(v)], ['Durata', durata(v) + ' giorni'], ['Ferie', v.ferie + ' giorni'],
    ['Oltre 15 km a piedi', R.lunghi ? R.lunghi + ' giorni' : 'mai'], ['Punto più alto', metri(R.max)], ['A testa', '<span id="p-costo"></span>']
  ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');

  // striscia: la larghezza di ogni tappa è il numero di giorni
  $('#striscia').innerHTML = v.tappe.map((t, k) => {
    const F = FOTO[t.foto], n = t.giorni.length;
    return `<button type="button" class="${F ? '' : 'vuota'}" style="--gg:${n}" data-vai="${k}">${F ? foto(F, '(max-width:900px) 100vw, 40vw').replace(/alt="[^"]*"/, 'alt=""') : ''}<span><b>${esc(t.titolo)}</b><small>${n} ${n === 1 ? 'giorno' : 'giorni'}</small></span></button>`;
  }).join('');

  // tappe: foto ferma a sinistra, giorni a destra
  let i = 0; const T0 = +utc(v.da);
  $('#giorni').innerHTML = v.tappe.map((t, k) => {
    const F = FOTO[t.foto], F2 = FOTO[t.foto2], n = t.giorni.length, max = Math.max(...t.giorni.map(g => g.m));
    const d0 = new Date(T0 + i * GIORNO), d1 = new Date(T0 + (i + n - 1) * GIORNO);
    const date = n === 1 ? f(d0, { day: 'numeric', month: 'long' }) : d0.getUTCMonth() === d1.getUTCMonth() ? `${d0.getUTCDate()}–${f(d1, { day: 'numeric', month: 'long' })}` : `${f(d0, { day: 'numeric', month: 'long' })} – ${f(d1, { day: 'numeric', month: 'long' })}`;
    const testa = `<h2>${esc(t.titolo)}</h2><p>${date}${F && max > 1000 ? `, fino a ${metri(max)}` : ''}</p>`;
    return `<section class="tappa${F ? '' : ' senza'}${n < 3 ? ' corta' : ''}" id="tappa-${k}">
      ${F ? `<div class="foto" role="button" tabindex="0" data-lb="${chiavi.indexOf(t.foto)}" aria-label="Apri la foto: ${esc(F.alt)}">${foto(F, '(max-width:900px) 100vw, 46vw', k > 1 ? 'loading="lazy"' : '')}<div class="testa">${testa}</div></div>` : `<div class="testa">${testa}</div>`}
      <div class="gg">${t.giorni.map(g => {
        const d = new Date(T0 + i++ * GIORNO);
        return `<article class="g"><time datetime="${d.toISOString().slice(0, 10)}"><b>${d.getUTCDate()}</b>${f(d, { weekday: 'long' })}</time><div>${g.k === 'r' ? '<span class="tag">Riserva per il maltempo</span>' : ''}<h3>${esc(g.t)}</h3><p>${esc(g.x)}</p>${g.cam ? camminata(g, t.luogo, d) : ''}</div></article>`;
      }).join('')}${F2 ? `<button type="button" class="seconda" data-lb="${chiavi.indexOf(t.foto2)}">${foto(F2, '(max-width:900px) 100vw, 46vw', 'loading="lazy"')}<span>${esc(F2.alt)}</span></button>` : ''}</div>
    </section>`;
  }).join('');

  $('#q-testo').textContent = v.quota;
  $('#q-nota').innerHTML = R.G.some(g => g.n > 3000) ? 'Le linee guida della Wilderness Medical Society consigliano, sopra i 3.000 metri, di non aumentare la quota della notte di più di 500 metri al giorno, con un giorno di riposo ogni tre o quattro. Se si va più in fretta, la prevenzione con acetazolamide è 125 mg ogni 12 ore, dalla sera prima di salire, da valutare persona per persona. <a href="https://doi.org/10.1016/j.wem.2023.05.013" target="_blank" rel="noopener">Luks e coll., 2024</a>' : '';

  const fatto = leggi('fatto:' + v.id, []);
  $('#b-lista').innerHTML = v.prenota.map(([q, c, n, u], j) => `<li><label><input type="checkbox" id="fatto-${v.id}-${j}" data-i="${j}" ${fatto.includes(j) ? 'checked' : ''}><span>${esc(q)}</span><b>${esc(c)}</b><span>${esc(n)}${u ? ` <a href="${u}" target="_blank" rel="noopener">Apri il sito</a>` : ''}</span></label></li>`).join('');
  $('#b-sapere').innerHTML = v.sapere.map(([t, x, n, u]) => `<article><h4>${esc(t)}</h4><p>${esc(x)}</p>${u ? `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>` : ''}</article>`).join('');
  $('#cose').innerHTML = ZAINO.filter(([t]) => t === 'Sempre' || v.zaino.includes(t)).map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');
  const ex = leggi('extra:' + v.id, []);
  $('#c-extra').innerHTML = v.extra.map((x, j) => `<label><input type="checkbox" id="extra-${v.id}-${j}" data-i="${j}" ${ex.includes(j) ? 'checked' : ''}><span>${esc(x.n)}</span><span>+${x.c} €</span></label>`).join('');

  clima(); conta(); costi(); quota(); posizione();
  if (mappa) mappa.mostra(v);
  if (muovi) history.replaceState(null, '', '#' + v.id);
}

/* ---- eventi ---- */
const scegli = id => mostra(VIAGGI.find(v => v.id === id), true);
for (const s of ['#giri', '#cal']) $(s).addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) scegli(b.dataset.id); });
$('#barra-select').addEventListener('change', e => scegli(e.target.value));
$('#cop-foto').addEventListener('click', () => lbOpen(galleria));
$('#striscia').addEventListener('click', e => { const b = e.target.closest('[data-vai]'); if (b) $('#tappa-' + b.dataset.vai).scrollIntoView(); });
$('#giorni').addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (b) lbOpen(galleria, +b.dataset.lb); });
$('#giorni').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('div[data-lb]')) { e.preventDefault(); lbOpen(galleria, +e.target.dataset.lb); } });
$('#btn-share').addEventListener('click', async () => {
  const ex = leggi('extra:' + viaggio.id, []), btn = $('#btn-share');
  const url = `${location.origin}${location.pathname}#${viaggio.id}?s=${stile}${ex.length ? '&e=' + ex.join(',') : ''}`;
  let ok = true;
  try { await navigator.clipboard.writeText(url); } catch { ok = false; }
  if (!ok) { prompt('Copia il link', url); return; }
  btn.textContent = 'Link copiato'; btn.classList.add('is-copied');
  setTimeout(() => { btn.textContent = 'Condividi'; btn.classList.remove('is-copied'); }, 2000);
});
for (const s of ['#giri', '#c-stile']) {
  $(s).addEventListener('keydown', e => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!k) return;
    e.preventDefault();
    const B = [...$(s).children], b = B[(B.indexOf(document.activeElement) + k + B.length) % B.length];
    b.click(); b.focus();
  });
}
$('#c-stile').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stile = +b.dataset.s; salva('stile', stile); costi(); } });
const spunte = (box, k, poi) => $(box).addEventListener('change', e => {
  const i = +e.target.dataset.i, l = leggi(k + viaggio.id, []).filter(x => x !== i);
  if (e.target.checked) l.push(i); salva(k + viaggio.id, l); poi();
});
spunte('#c-extra', 'extra:', costi);
spunte('#b-lista', 'fatto:', conta);

/* Hover & click sui pin 3D */
const pinCard = $('#pin-card');
$('#etichette').addEventListener('click', e => {
  const b = e.target.closest('[data-tappa]');
  if (b) $('#tappa-' + b.dataset.tappa)?.scrollIntoView();
});
const showPinCard = e => {
  const b = e.target.closest('[data-tappa]');
  if (!b || suTelefono()) return;
  const t = viaggio.tappe[+b.dataset.tappa];
  if (!t) return;
  const fKey = t.foto || viaggio.eroe;
  const F = FOTO[fKey];
  if (!F) return;
  $('#pin-img').src = F.f.replace('foto/', 'foto/m/').replace('.jpg', '.webp');
  $('#pin-img').alt = F.alt;
  $('#pin-nome').textContent = t.titolo;
  $('#pin-meta').textContent = `${t.giorni.length} ${t.giorni.length === 1 ? 'giorno' : 'giorni'}, fino a ${metri(Math.max(...t.giorni.map(g => g.m)))}`;
  pinCard.hidden = false;
};
const hidePinCard = () => { pinCard.hidden = true; };
$('#etichette').addEventListener('pointerover', showPinCard);
$('#etichette').addEventListener('pointerout', hidePinCard);

addEventListener('hashchange', () => {
  const p = parseHash();
  const v = VIAGGI.find(x => x.id === p.id);
  if (v && v !== viaggio) mostra(v);
});

/* ---- sezione corrente nella barra ---- */
const navLinks = [...document.querySelectorAll('.barra-links a')];
let sezione = '';
function posizione() {
  let id = '';
  for (const a of navLinks) if ($(a.getAttribute('href')).getBoundingClientRect().top <= 180) id = a.getAttribute('href');
  if (id === sezione) return;
  sezione = id;
  navLinks.forEach(a => {
    const on = a.getAttribute('href') === id;
    a.classList.toggle('is-now', on);
    if (on && suTelefono()) a.parentElement.scrollTo({ left: a.offsetLeft - a.parentElement.clientWidth / 2 + a.offsetWidth / 2, behavior: calmo ? 'auto' : 'smooth' });
  });
}
let inCoda = false;
addEventListener('scroll', () => { if (inCoda) return; inCoda = true; requestAnimationFrame(() => { inCoda = false; posizione(); }); }, { passive: true });

/* Init */
document.documentElement.style.transition = 'none';
mostra(viaggio);
requestAnimationFrame(() => requestAnimationFrame(() => { document.documentElement.style.transition = ''; }));

/* ---- mappa 3D & controlli ---- */
const nascondiHint = () => $('#map-hint')?.classList.add('is-gone');
$('#mappa').addEventListener('pointerdown', nascondiHint, { once: true });
$('#m-zoom-in').addEventListener('click', () => { nascondiHint(); mappa?.zoom(.78); });
$('#m-zoom-out').addEventListener('click', () => { nascondiHint(); mappa?.zoom(1.28); });
$('#m-reset').addEventListener('click', () => { nascondiHint(); mappa?.reset(); });

{
  const box = $('#mappa'), s = document.createElement('script');
  const ferma = () => {
    box.querySelector('canvas')?.remove();
    const i = new Image(); i.src = 'mappa/ferma.webp'; i.alt = ''; i.className = 'ferma';
    box.prepend(i); $('#etichette').innerHTML = ''; $('#map-ctrls').hidden = true;
  };
  s.src = innerWidth < 700 ? 'mappa/rilievo-piccolo.js' : 'mappa/rilievo-grande.js';
  s.onload = async () => {
    try { mappa = await creaMappa(box, $('#etichette')); mappa.mostra(viaggio); }
    catch (e) { console.warn('Mappa 3D non disponibile:', e); ferma(); }
  };
  s.onerror = ferma;
  document.body.append(s);
}
}
