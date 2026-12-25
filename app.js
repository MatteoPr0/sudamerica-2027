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

/* ---- sole: alba e tramonto reali, ora locale + frazioni 0..1 per barra luce ---- */
const FUSO = {
  ba: -3, calafate: -3, chalten: -3, natales: -3, paine: -3, bariloche: -3,
  ushuaia: -3, coyhaique: -3, castillo: -3, tranquilo: -3, chacabuco: -3, queulat: -3,
  salta: -3, humahuaca: -3, cafayate: -3, iguazu: -3,
  sanpedro: -4, scl: -4, uyuni: -4, rapanui: -6
};
function sole(id, d) {
  const L = LUOGHI[id], lon = L.realLon ?? L.lon, r = Math.PI / 180, n = (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / GIORNO, g = 2 * Math.PI / 365 * (n - .5);
  const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
  const de = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g);
  const ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(L.lat * r) * Math.cos(de)) - Math.tan(L.lat * r) * Math.tan(de)) / r;
  const mezzo = 720 - 4 * lon - eq + (FUSO[id] ?? -3) * 60;
  const alba = Math.round((mezzo - 4 * ha) / 5) * 5;
  const tram = Math.round((mezzo + 4 * ha) / 5) * 5;
  const o = m => `${m / 60 | 0}:${String(m % 60).padStart(2, '0')}`;
  return [o(alba), o(tram), (alba / 1440 * 100).toFixed(1), ((tram - alba) / 1440 * 100).toFixed(1)];
}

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
const lbOpen = (items, i = 0) => { lbItems = items; lb.hidden = false; document.body.style.overflow = 'hidden'; lbShow(i); $('#lb-close').focus(); };
const lbClose = () => { lb.hidden = true; document.body.style.overflow = ''; };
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

/* ---- apertura & quick switcher ---- */
$('#giri').innerHTML = VIAGGI.map(v => `<button type="button" class="giro" role="radio" id="giro-${v.id}" data-id="${v.id}"><b>${esc(v.nome)}</b><em>${durata(v)} giorni</em><small>${periodo(v)}</small><small>${v.ferie} di ferie</small></button>`).join('');
$('#barra-select').innerHTML = VIAGGI.map(v => `<option value="${v.id}">${esc(v.breve)} (${durata(v)} gg)</option>`).join('');
$('#cmp-a').innerHTML = VIAGGI.map(v => `<option value="${v.id}">${esc(v.nome)}</option>`).join('');
$('#cmp-b').innerHTML = VIAGGI.map(v => `<option value="${v.id}">${esc(v.nome)}</option>`).join('');

/* ---- calendario (20 marzo – 30 aprile 2027) ---- */
{
  const T0 = utc('2027-03-20'), N = 42, pos = s => (utc(s) - T0) / GIORNO, pc = n => (n / N * 100).toFixed(3) + '%';
  const festivi = typeof FESTIVI !== 'undefined' ? FESTIVI : [];
  let h = `<div class="lab vuota"></div><div class="pista mesi" style="--giorni:${N}"><b style="left:0"><span class="m-full">Marzo</span><span class="m-short">Mar</span></b><b style="left:${pc(pos('2027-04-01'))}"><span class="m-full">Aprile</span><span class="m-short">Apr</span></b>`;
  for (let i = 0; i < N; i++) {
    const d = new Date(+T0 + i * GIORNO);
    if (d.getUTCDay() === 1) h += `<span style="left:${pc(i)}">${d.getUTCDate()}</span>`;
  }
  h += '</div>';
  const imp = IMPEGNI.map(m => `<s class="imp" style="left:${pc(pos(m.da))};width:${pc(pos(m.a) - pos(m.da) + 1)}"></s>`).join('');
  const fest = festivi.map(fe => `<s class="fest" title="${esc(fe.nome)}" style="left:${pc(pos(fe.data))};width:${pc(1)}"></s>`).join('');
  h += VIAGGI.map(v => `<div class="lab">${esc(v.nome)}<small>${v.ferie} giorni di ferie</small></div><div class="pista v">${fest}${imp}<button type="button" class="barretta" data-id="${v.id}" data-corto="${dataCorta(v)}" title="${esc(v.nome)} · ${periodo(v)}" aria-label="${esc(v.nome)}, ${periodo(v)}" style="left:${pc(pos(v.da))};width:${pc(durata(v))};background:${v.colore};color:${v.testo}"><span>${durata(v)} gg</span><span>${periodo(v)}</span></button></div>`).join('');
  h += `<div class="fondo" style="--giri:${VIAGGI.length}">`;
  for (let i = 0; i < N; i++) if ([0, 6].includes(new Date(+T0 + i * GIORNO).getUTCDay())) h += `<i style="left:${pc(i)};width:${pc(1)}"></i>`;
  h += `<em class="mese-sep" style="left:${pc(pos('2027-04-01'))}"></em>`;
  h += festivi.map(fe => `<b class="festivo" style="left:${pc(pos(fe.data))};width:${pc(1)}"><span>${esc(fe.nome)}</span></b>`).join('');
  h += IMPEGNI.map(m => `<u style="left:${pc(pos(m.da))};width:${pc(pos(m.a) - pos(m.da) + 1)}"></u>`).join('');
  h += IMPEGNI.filter(m => m.nome).map(m => {
    const da = pos(m.etichettaDa || m.da), a = pos(m.etichettaA || m.a);
    return `<span class="imp-lbl" style="left:${pc(da + (a - da + 1) / 2)}">${esc(m.nome)}</span>`;
  }).join('');
  h += '</div><p class="solo-tel">Le strisce sono le date escluse (15, 17–18 apr) e il congresso di Milano (24–26 apr).</p><div class="spazio"></div>';
  const nCol = CLIMA.colonne.length;
  h += `<div class="lab">Che tempo fa<small>giorno / notte, giorni con pioggia</small></div><div class="pista dec testa" id="clima-testa" style="--cols:${nCol}">${CLIMA.colonne.map((c, i) => `<div data-col="${i}">${c}</div>`).join('')}</div>`;
  const tinta = p => { const k = p / 100; return `rgb(${[0, 1, 2].map(i => Math.round([252, 240, 198][i] + ([88, 146, 188][i] - [252, 240, 198][i]) * Math.min(1, k * 1.12))).join()})`; };
  h += CLIMA.righe.map(r => `<div class="lab">${r.nome}<small>${r.quota}</small></div><div class="pista dec clima-riga" style="--cols:${nCol}">${r.v.map((c, i) => `<div data-col="${i}" style="background:${tinta(c[2])}"><b>${c[0]}°<u> </u>/<u> </u>${c[1]}°</b><span><u>piove </u>${c[2]}%</span><span>luce ${r.luce[i]} h</span></div>`).join('')}</div>`).join('');
  $('#cal').innerHTML = h;
}

/* ---- zaino, fonti, foto ---- */
$('#cose').innerHTML = [
  ['Sempre', ['Guscio antivento e impermeabile', 'Piumino e pile', 'Due strati di merino', 'Scarponi già usati', 'Bastoncini, in stiva', 'Lampada frontale', 'Guanti, berretto, scaldacollo']],
  ['Patagonia', ['Ramponcini, si noleggiano a El Chaltén', 'Copri-zaino', 'Mappe scaricate sul telefono', 'Previsioni del vento, da guardare ogni sera', 'Niente cibo fresco alla frontiera cilena']],
  ['Alta quota', ['Occhiali di categoria 4', 'Crema 50 e burrocacao', 'Sacco a pelo pesante, spesso si noleggia', 'Borraccia da almeno 2 litri', 'Dollari integri per la Bolivia', 'Farmaci per la quota, decisi prima di partire']]
].map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');
$('#fonti').innerHTML = FONTI.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('');
const fotoUsate = [...new Set(VIAGGI.flatMap(v => v.tappe.flatMap(t => [t.foto, t.foto2])).filter(Boolean))];
$('#crediti').innerHTML = fotoUsate.map(k => FOTO[k]).filter(Boolean).map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.alt)}</a>, ${esc(x.a)}, ${x.licu ? `<a href="${esc(x.licu)}" target="_blank" rel="noopener">${esc(x.lic)}</a>` : esc(x.lic)}</li>`).join('');

/* ---- costi ---- */
const voci = (v, s) => VOCI.map(([k, n]) => [n, v.costi[k] * (STILI[s][k] || 1), k]).filter(x => x[1]);
const totaleGiro = (v, s) => {
  const scelti = leggi('extra:' + v.id, []);
  return voci(v, s).reduce((a, x) => a + Math.round(x[1] / 10) * 10, 0) + v.extra.reduce((a, x, i) => a + (scelti.includes(i) ? x.c : 0), 0);
};
function costi() {
  const V = voci(viaggio, stile), tot = totaleGiro(viaggio, stile);
  animaEuro($('#c-tot'), tot);
  $('#c-sotto').textContent = `a testa, circa ${Math.round(tot / durata(viaggio))} € al giorno. In due ${euro(tot * 2)}.`;
  document.querySelectorAll('#c-stile button').forEach(b => { const on = +b.dataset.s === stile; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  const max = Math.max(...V.map(x => x[1]));
  $('#c-voci').innerHTML = V.map(x => `<div><span>${x[0]}</span><b>${euro(x[1])}</b><i style="width:${x[1] / max * 100}%"></i></div>`).join('');
  const tutti = VIAGGI.map(v => voci(v, stile).reduce((a, x) => a + Math.round(x[1] / 10) * 10, 0)), M = Math.max(...tutti);
  $('#c-confronto').innerHTML = VIAGGI.map((v, i) => `<button type="button" data-id="${v.id}" aria-pressed="${v === viaggio}"><span>${esc(v.nome)}</span><i style="width:${tutti[i] / M * 100}%"></i><b>${euro(tutti[i])}</b></button>`).join('');
  renderConfrontoDue();
}

function renderConfrontoDue() {
  const idA = $('#cmp-a').value, idB = $('#cmp-b').value;
  const fill = (id, boxId, colId) => {
    const v = VIAGGI.find(x => x.id === id) || VIAGGI[0];
    const G = v.tappe.flatMap(t => t.giorni);
    const lunghi = G.filter(g => g.cam && !/bici/.test(g.cam) && +g.cam.match(/\d+/)[0] > 15).length;
    const tot = totaleGiro(v, stile);
    const colEl = $(colId);
    if (colEl) colEl.style.setProperty('--col-c', v.colore);
    $(boxId).innerHTML = `
      <dl>
        <div><dt>Date</dt><dd>${periodoBreve(v, 'short')}</dd></div>
        <div><dt>Ferie / durata</dt><dd>${v.ferie} / ${durata(v)} gg</dd></div>
        <div><dt>Quota max</dt><dd>${metri(Math.max(...G.map(g => g.m)))}</dd></div>
        <div><dt>Stima a testa</dt><dd>${euro(tot)}</dd></div>
        <div><dt>Giorni &gt; 15 km</dt><dd>${lunghi}</dd></div>
        <div><dt>In due</dt><dd>${euro(tot * 2)}</dd></div>
      </dl>
      <p>${esc(v.perche)}</p>
      <p class="due-contro"><strong>Limite:</strong> ${esc(v.contro)}</p>
    `;
  };
  fill(idA, '#cmp-body-a', '#cmp-col-a');
  fill(idB, '#cmp-body-b', '#cmp-col-b');
}
$('#cmp-a').addEventListener('change', renderConfrontoDue);
$('#cmp-b').addEventListener('change', renderConfrontoDue);

/* ---- Teatro fotografico della quota (zero SVG) ---- */
function quota() {
  const days = [];
  let ultimaFoto = viaggio.tappe.find(t => t.foto)?.foto || 'fitzroy';
  const T0 = +utc(viaggio.da);
  let idx = 0;
  viaggio.tappe.forEach(t => {
    if (t.foto) ultimaFoto = t.foto;
    t.giorni.forEach(g => {
      days.push({ ...g, foto: ultimaFoto, d: new Date(T0 + idx++ * GIORNO) });
    });
  });
  const basso = days.every(g => g.m < 2000), MAX = basso ? 2000 : 5000;
  const soglia = $('#qt-soglia');
  if (!basso) {
    soglia.hidden = false;
    soglia.style.top = `${22 + (1 - 3000 / MAX) * 120}px`;
  } else {
    soglia.hidden = true;
  }

  const wrap = $('#qt-giorni');
  wrap.innerHTML = days.map((g, i) => {
    const sleepH = Math.max(2, (g.n / MAX) * 120);
    const maxH = Math.max(sleepH, (g.m / MAX) * 120);
    const showM = i === 0 || g.d.getUTCDate() === 1;
    return `<button type="button" role="tab" class="qt-col${showM ? ' is-mese' : ''}" data-qi="${i}" aria-label="${f(g.d, { day: 'numeric', month: 'long' })}, ${esc(g.t)}">
      ${g.m > g.n + 60 ? `<span class="qt-stem" style="bottom:${22 + sleepH}px;height:${maxH - sleepH}px;"></span>` : ''}
      ${g.m > 60 ? `<span class="qt-dot" style="bottom:${22 + maxH - 4.5}px;"></span>` : ''}
      <span class="qt-sleep" style="height:${sleepH}px;"></span>
      <span class="qt-d">${g.d.getUTCDate()}${showM ? `<small>${f(g.d, { month: 'short' })}</small>` : ''}</span>
    </button>`;
  }).join('');

  let curIdx = 0;
  const mostraGiorno = i => {
    const g = days[i];
    if (!g) return;
    curIdx = i;
    wrap.querySelectorAll('.qt-col').forEach((c, k) => {
      c.classList.toggle('is-active', k === i);
      c.setAttribute('aria-selected', String(k === i));
      c.tabIndex = k === i ? 0 : -1;
    });
    const F = FOTO[g.foto] || FOTO.fitzroy;
    const im = $('#qt-img');
    if (im.getAttribute('src') !== F.f) {
      im.style.opacity = '0.28';
      im.onload = () => { im.style.opacity = '1'; };
      im.src = F.f;
      im.alt = F.alt;
      if (im.complete) im.style.opacity = '1';
    }
    $('#qt-giorno').textContent = `${f(g.d, { weekday: 'long', day: 'numeric', month: 'long' })}`;
    $('#qt-titolo').textContent = g.t;
    $('#qt-max').textContent = metri(g.m);
    $('#qt-notte').textContent = g.n ? metri(g.n) : 'in volo';
    const st = $('#qt-stato');
    if (g.m > 3500 || g.n > 3000) {
      st.textContent = 'Alta quota (> 3.000 m)';
      st.classList.add('is-alto');
    } else if (g.m > 2200) {
      st.textContent = 'Quota moderata';
      st.classList.remove('is-alto');
    } else {
      st.textContent = 'Quota bassa';
      st.classList.remove('is-alto');
    }
  };

  const peakIdx = days.reduce((a, g, i) => g.m > days[a].m ? i : a, 0);
  mostraGiorno(peakIdx);
  wrap.querySelectorAll('.qt-col').forEach(btn => {
    const k = +btn.dataset.qi;
    btn.addEventListener('pointerenter', () => mostraGiorno(k));
    btn.addEventListener('focus', () => mostraGiorno(k));
    btn.addEventListener('click', () => mostraGiorno(k));
  });
  wrap.onkeydown = e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (curIdx + step + days.length) % days.length;
    mostraGiorno(next);
    wrap.children[next]?.focus();
  };
}

/* ---- prenotazioni ---- */
function conta() {
  const k = leggi('fatto:' + viaggio.id, []).length, n = viaggio.prenota.length;
  $('#b-conta').textContent = k ? `${k} su ${n} già fatte. Le spunte restano salvate su questo dispositivo.` : 'In ordine di scadenza. Le spunte restano salvate su questo dispositivo.';
  const fill = $('#b-prog-fill');
  if (fill) fill.style.width = `${n ? (k / n * 100).toFixed(1) : 0}%`;
}

/* ---- evidenziazione decadi del giro attivo nel calendario (marzo-aprile) ---- */
function segnaDecadi(v) {
  const a = utc(v.da), b = utc(v.a);
  const decade = d => {
    if (d.getUTCMonth() === 2) return 0;
    const g = d.getUTCDate();
    return 1 + (g <= 10 ? 0 : g <= 20 ? 1 : 2);
  };
  const d0 = decade(a), d1 = decade(b);
  document.querySelectorAll('#clima-testa div, .clima-riga div').forEach(el => {
    const k = +el.dataset.col;
    const on = k >= d0 && k <= d1;
    el.classList.toggle('col-attiva', on);
    el.classList.toggle('col-spenta', !on);
  });
}

/* ---- tutto ciò che dipende dal giro ---- */
function mostra(v, muovi) {
  viaggio = v; salva('giro', v.id);
  const r = document.documentElement.style;
  r.setProperty('--c', v.colore); r.setProperty('--t', v.testo); r.setProperty('--s', v.scuro);
  $('meta[name=theme-color]').content = v.colore;

  document.querySelectorAll('.giro').forEach(b => { const on = b.dataset.id === v.id; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  document.querySelectorAll('.barretta').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === v.id));
  $('#barra-select').value = v.id;
  $('#cmp-a').value = v.id;
  if ($('#cmp-b').value === v.id) {
    const next = VIAGGI[(VIAGGI.indexOf(v) + 1) % VIAGGI.length];
    $('#cmp-b').value = next.id;
  }

  // Eco fotografico in apertura: immagine simbolo del giro (non l'aeroporto di arrivo!)
  const HERO_FOTO = {
    patagonia: 'fitzroy', laghi: 'bariloche', deserto: 'salar',
    carretera: 'castillo', ushuaia: 'esmeralda', noa: 'hornocal', rapanui: 'moai'
  };
  const firstFoto = HERO_FOTO[v.id] || v.tappe.find(t => t.foto)?.foto || 'fitzroy';
  const eco = $('#hero-eco-img');
  if (eco && FOTO[firstFoto] && eco.getAttribute('src') !== FOTO[firstFoto].f) {
    eco.style.opacity = '0.02';
    eco.onload = () => { eco.style.opacity = '0.26'; };
    eco.src = FOTO[firstFoto].f;
    if (eco.complete) eco.style.opacity = '0.26';
  }

  $('#p-nome').textContent = v.nome; $('#p-perche').textContent = v.perche; $('#p-contro').textContent = v.contro;
  const G = v.tappe.flatMap(t => t.giorni);
  $('#p-dati').innerHTML = [
    ['Date', periodoBreve(v, 'long')],
    ['Durata', durata(v) + ' giorni'],
    ['Ferie', v.ferie + ' giorni'],
    ['Oltre 15 km a piedi', G.filter(g => g.cam && !/bici/.test(g.cam) && +g.cam.match(/\d+/)[0] > 15).length + ' giorni'],
    ['Più in alto', metri(Math.max(...G.map(g => g.m)))],
    ['A testa', euro(voci(v, stile).reduce((a, x) => a + x[1], 0))]
  ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');

  // Pellicola fotografica continua del giro attivo
  const stripKeys = [...new Set(v.tappe.flatMap(t => [t.foto, t.foto2]).filter(Boolean))];
  const stripObjs = stripKeys.map(k => FOTO[k]).filter(Boolean);
  const loopObjs = stripObjs.length < 4 ? [...stripObjs, ...stripObjs, ...stripObjs, ...stripObjs] : [...stripObjs, ...stripObjs];
  const traccia = $('#pellicola-traccia');
  traccia.innerHTML = loopObjs.map((F, i) => `
    <button type="button" class="p-foto" data-li="${i % stripObjs.length}" aria-label="Apri foto: ${esc(F.alt)}">
      <img src="${F.f}" alt="${esc(F.alt)}" loading="lazy">
      <span>${esc(F.alt)}</span>
    </button>
  `).join('');
  traccia.querySelectorAll('.p-foto').forEach(btn => btn.addEventListener('click', () => lbOpen(stripObjs, +btn.dataset.li)));

  // Capitoli giorno per giorno con barra luce dorata + foto lightbox
  let i = 0; const T0 = +utc(v.da);
  const tripGallery = [];
  $('#giorni').innerHTML = v.tappe.map((t, k) => {
    const F = FOTO[t.foto];
    const F2 = FOTO[t.foto2];
    const f1Idx = F ? tripGallery.push(F) - 1 : -1;
    const f2Idx = F2 ? tripGallery.push(F2) - 1 : -1;
    const maxM = Math.max(...t.giorni.map(g => g.m));
    const nGg = t.giorni.length;
    const capMeta = `Tappa ${String(k + 1).padStart(2, '0')} · ${nGg} ${nGg === 1 ? 'giorno' : 'giorni'}${maxM > 0 ? ' · max ' + metri(maxM) : ''}`;
    return `<section class="tappa${F ? '' : ' senza'}" id="tappa-${k}" style="padding:0">
      ${F ? `<figure data-lb="${f1Idx}"><img src="${F.f}" alt="${esc(F.alt)}" ${k > 1 ? 'loading="lazy"' : ''} decoding="async" style="object-position:${F.p || '50% 50%'}"><div class="tappa-head"><span class="tappa-meta">${esc(capMeta)}</span><h2>${esc(t.titolo)}</h2></div><span class="tappa-zoom" aria-hidden="true">Apri foto ↗</span></figure>` : `<div class="tappa-head senza-head"><span class="tappa-meta">${esc(capMeta)}</span><h2>${esc(t.titolo)}</h2></div>`}
      <div class="gg" style="--k:${{ 5: 5, 3: 3, 6: 3 }[t.giorni.length] || 4}">
        ${t.giorni.map((g, gi) => {
          const d = new Date(T0 + i++ * GIORNO);
          const S = g.cam && sole(t.luogo, d);
          const showMonth = gi === 0 || d.getUTCDate() === 1;
          return `<article class="g${g.cam ? ' has-cam' : ''}">
            <time datetime="${d.toISOString().slice(0, 10)}"><b>${d.getUTCDate()}</b><span>${f(d, { weekday: 'long' })}${showMonth ? ` <em>${f(d, { month: 'short' })}</em>` : ''}</span></time>
            <h3>${esc(g.t)}</h3>
            <p>${esc(g.x)}</p>
            ${g.cam ? `<ul><li class="cam">${esc(g.cam)}</li></ul>
              <div class="luce-box">
                <div class="luce-track"><span class="luce-oro" style="left:${S[2]}%;width:${S[3]}%;"></span></div>
                <div class="luce-lbl"><span>alba ${S[0]}</span><span>tramonto ${S[1]}</span></div>
              </div>` : ''}
          </article>`;
        }).join('')}
      </div>
      ${F2 ? `<figure class="seconda" data-lb="${f2Idx}"><img src="${F2.f}" alt="${esc(F2.alt)}" loading="lazy" decoding="async"><figcaption>${esc(F2.alt)}</figcaption><span class="tappa-zoom" aria-hidden="true">Apri foto ↗</span></figure>` : ''}
    </section>`;
  }).join('');

  document.querySelectorAll('#giorni figure[data-lb]').forEach(fig => {
    fig.addEventListener('click', () => lbOpen(tripGallery, +fig.dataset.lb));
  });

  $('#q-testo').textContent = v.quota;
  const alta = G.some(g => g.n > 3000);
  $('#q-nota').innerHTML = 'La colonna colorata è dove si dorme, il punto è dove si arriva in giornata.' + (alta ? ' Le linee guida della Wilderness Medical Society consigliano, sopra i 3.000 metri, di non aumentare la quota della notte di più di 500 metri al giorno, con un giorno di riposo ogni tre o quattro. Se si va più in fretta, la prevenzione con acetazolamide è 125 mg ogni 12 ore, dalla sera prima di salire, da valutare persona per persona. <a href="https://doi.org/10.1016/j.wem.2023.05.013" target="_blank" rel="noopener">Luks e coll., 2024</a>' : '');

  const fatto = leggi('fatto:' + v.id, []);
  $('#b-lista').innerHTML = v.prenota.map(([q, c, n, u], j) => `<li><label><input type="checkbox" id="fatto-${v.id}-${j}" data-i="${j}" ${fatto.includes(j) ? 'checked' : ''}><span>${esc(q)}</span><b>${esc(c)}</b><span>${esc(n)}${u ? ` <a href="${u}" target="_blank" rel="noopener">Apri il sito ↗</a>` : ''}</span></label></li>`).join('');
  $('#b-sapere').innerHTML = v.sapere.map(([t, x, n, u]) => `<article class="sap-card"><h4>${esc(t)}</h4><p>${esc(x)}</p>${u ? `<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>` : ''}</article>`).join('');
  const ex = leggi('extra:' + v.id, []);
  $('#c-extra').innerHTML = v.extra.map((x, j) => `<label><input type="checkbox" id="extra-${v.id}-${j}" data-i="${j}" ${ex.includes(j) ? 'checked' : ''}><span>${esc(x.n)}</span><span>+${x.c} €</span></label>`).join('');

  segnaDecadi(v);
  conta(); costi(); quota(); parallasse();
  if (mappa) mappa.mostra(v);
  if (muovi) history.replaceState(null, '', '#' + v.id);
}

/* ---- eventi ---- */
const scegli = id => mostra(VIAGGI.find(v => v.id === id), true);
for (const s of ['#giri', '#cal', '#c-confronto']) {
  $(s).addEventListener('click', e => {
    const b = e.target.closest('[data-id]');
    if (b) { scegli(b.dataset.id); if (s === '#c-confronto') $(`#c-confronto [data-id=${b.dataset.id}]`)?.focus({ preventScroll: true }); }
  });
}
$('#barra-select').addEventListener('change', e => scegli(e.target.value));
$('#btn-share').addEventListener('click', async () => {
  const ex = leggi('extra:' + viaggio.id, []);
  const url = `${location.origin}${location.pathname}#${viaggio.id}?s=${stile}${ex.length ? '&e=' + ex.join(',') : ''}`;
  const btn = $('#btn-share');
  try { await navigator.clipboard.writeText(url); } catch { /* fallback silenzioso */ }
  btn.textContent = 'Copiato!'; btn.classList.add('is-copied');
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
  if (!b || innerWidth <= 900) return;
  const t = viaggio.tappe[+b.dataset.tappa];
  if (!t) return;
  const fKey = t.foto || viaggio.tappe.find(x => x.foto)?.foto;
  const F = FOTO[fKey];
  if (!F) return;
  $('#pin-img').src = F.f;
  $('#pin-img').alt = F.alt;
  $('#pin-nome').textContent = t.titolo;
  $('#pin-meta').textContent = `${t.giorni.length} gg · max ${metri(Math.max(...t.giorni.map(g => g.m)))}`;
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

/* ---- Progress bar, parallasse foto & scroll-spy ---- */
const progFill = $('#prog-fill');
const navLinks = [...document.querySelectorAll('.barra-links a')];
const spyIds = ['calendario', 'giorni', 'quota', 'costi', 'prenotare'];

function parallasse() {
  const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  progFill.style.transform = `scaleX(${Math.min(1, scrollY / maxS).toFixed(4)})`;

  let activeId = spyIds[0];
  for (const id of spyIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 140) activeId = id;
  }
  navLinks.forEach(a => a.classList.toggle('is-now', a.getAttribute('href') === '#' + activeId));

  if (calmo) return;
  document.querySelectorAll('.tappa figure').forEach(x => {
    const r = x.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      const p = 1 - (r.bottom / (innerHeight + r.height));
      x.firstChild.style.transform = `translate3d(0,${(-r.height * .09 * p).toFixed(1)}px,0) scale(${(1.06 - p * .05).toFixed(3)})`;
    }
  });
}
addEventListener('scroll', () => requestAnimationFrame(parallasse), { passive: true });

/* Reveal allo scroll con fallback immediato */
const revEls = [...document.querySelectorAll('.reveal')];
const markRev = () => {
  const cut = innerHeight + 90;
  revEls.forEach(el => { if (el.getBoundingClientRect().top < cut) el.classList.add('is-visible'); });
};
if ('IntersectionObserver' in window && !calmo) {
  document.documentElement.classList.add('js-anim');
  markRev();
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: .04, rootMargin: '0px 0px 60px 0px' });
  revEls.forEach(el => { if (!el.classList.contains('is-visible')) io.observe(el); });
  addEventListener('scroll', markRev, { passive: true });
} else {
  revEls.forEach(el => el.classList.add('is-visible'));
}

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
