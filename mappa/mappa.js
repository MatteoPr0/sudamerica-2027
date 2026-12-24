/* Rilievo delle Ande in 3D: altitudini reali, drag-to-orbit, beacon animato e controlli zoom. */
window.creaMappa = async function (box, etichette) {
  const PX = 256 * 128, X0 = 34 * 256, Y0 = 64 * 256;
  const OX = Math.trunc((-82.4 + 180) / 360 * PX - X0);
  const mercY = a => { const r = a * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * PX - Y0; };
  const OY = Math.trunc(mercY(-2.6));
  const W = 2944, H = 6016, S = 100, ALT = 1.9 / 6400;
  const X = lon => ((lon + 180) / 360 * PX - X0 - OX - W / 2) / S;
  const Z = lat => (mercY(lat) - OY - H / 2) / S;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  const R = window.RILIEVO, T = window.THREE;
  const [tn, ts, th, tb, tq] = await Promise.all([R.n, R.s, R.h, R.b, R.hb].map(img));
  const griglia = im => {
    const cv = document.createElement('canvas'), GW = cv.width = im.width, GH = cv.height = im.height;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0);
    const D = cx.getImageData(0, 0, GW, GH).data;
    return (c, r) => D[(Math.min(GH - 1, Math.max(0, r)) * GW + Math.min(GW - 1, Math.max(0, c))) * 4] / 255 * 6400;
  };
  const quota = griglia(th), quotaB = griglia(tq);
  const suolo = (x, z) => quota(Math.round((x * S + W / 2) / 8), Math.round((z * S + H / 2) / 8)) * ALT;

  const ren = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio, 2));
  box.prepend(ren.domElement);
  const scena = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .5, 200);

  const passo = box.clientWidth < 700 ? 2 : 1;
  // tre pezzi: il resto del continente a bassa risoluzione, poi le Ande in dettaglio (nord e sud)
  const pezzo = (im, larg, prof, x, z, nc, nr, alt, ordine) => {
    const g = new T.PlaneGeometry(larg, prof, nc, nr); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let r = 0, k = 0; r <= nr; r++) for (let c = 0; c <= nc; c++, k++) p.setY(k, alt(c, r) * ALT);
    const t = new T.Texture(im); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
    const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .02 }));
    m.position.set(x, ordine ? 0 : -.05, z); m.renderOrder = ordine; scena.add(m);
  };
  const BW = 2240 * 2 / S, BH = 3854 * 2 / S;
  pezzo(tb, BW, BH, -W / 2 / S - 41 / S + BW / 2, -H / 2 / S - 1692 / S + BH / 2, 140, 240, quotaB, 0);
  pezzo(tn, W / S, H / 2 / S, 0, -H / 4 / S, 368 / passo, 376 / passo, (c, r) => quota(c * passo, r * passo), 1);
  pezzo(ts, W / S, H / 2 / S, 0, H / 4 / S, 368 / passo, 376 / passo, (c, r) => quota(c * passo, 376 + r * passo), 1);

  const v = { x: 0, z: 0, d: 90, sx: 0, sy: 0 };
  let da = null, a = null, t0 = 0;
  let percorso = null, tappe = [], disegno = 1, inizio = 0, attivo = true;
  let mx = 0, my = 0, pmx = 0, pmy = 0;

  // Stato drag-to-orbit con inerzia dolce
  let dragAttivo = false, dragX0 = 0, dragY0 = 0, orbAzTarget = 0, orbIncTarget = 0, orbAz = 0, orbInc = 0, zoomMultTarget = 1, zoomMult = 1;
  // Beacon animato che viaggia lungo la rotta attiva
  let beaconGroup = null, beaconCore = null, beaconHalo = null, routeCurves = [], routeDist = 40;

  function vista(c) {
    const w = box.clientWidth, h = box.clientHeight, largo = w > 900;
    const alto = Z(c.lat - c.d / 2) - Z(c.lat + c.d / 2);
    const libero = largo ? .92 : .86;
    return { x: X(c.lon), z: Z(c.lat), d: alto / libero / 2 / Math.tan(15 * Math.PI / 180) * .93, sx: largo ? -.2 : 0, sy: 0 };
  }

  function creaBeacon(dist) {
    if (beaconGroup) {
      scena.remove(beaconGroup);
      beaconGroup.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
    }
    beaconGroup = new T.Group();
    const r = Math.max(.08, dist * .0052);
    beaconCore = new T.Mesh(
      new T.SphereGeometry(r, 16, 12),
      new T.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true, opacity: .98 })
    );
    beaconHalo = new T.Mesh(
      new T.RingGeometry(r * 1.4, r * 2.5, 28),
      new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide, depthTest: false, transparent: true, opacity: .55 })
    );
    beaconHalo.rotation.x = -Math.PI / 2;
    beaconCore.renderOrder = 5;
    beaconHalo.renderOrder = 4;
    beaconGroup.add(beaconCore);
    beaconGroup.add(beaconHalo);
    beaconGroup.visible = false;
    scena.add(beaconGroup);
  }

  function traccia(viaggio) {
    if (percorso) {
      scena.remove(percorso);
      percorso.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
    }
    percorso = new T.Group();
    routeCurves = [];
    const mat = new T.MeshBasicMaterial({ color: 0x1a1016, depthTest: false, transparent: true });
    const matGlow = new T.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true, opacity: .85 });
    const spess = v2 => v2 * .0016, dist = vista(viaggio.camera).d;
    routeDist = dist;
    percorso.userData.parti = [];

    viaggio.rotta.forEach(([p, q, tipo]) => {
      const A = LUOGHI[p], B = LUOGHI[q], ax = X(A.lon), az = Z(A.lat), bx = X(B.lon), bz = Z(B.lat);
      const L = Math.hypot(bx - ax, bz - az);
      if (tipo === 'terra') {
        const n = 24, pts = [], ya = suolo(ax, az) + .05, yb = suolo(bx, bz) + .05;
        for (let i = 0; i <= n; i++) {
          const k = i / n, o = Math.sin(k * Math.PI) * L * .06;
          pts.push(new T.Vector3(ax + (bx - ax) * k - (bz - az) / L * o, ya + (yb - ya) * k, az + (bz - az) * k + (bx - ax) / L * o));
        }
        const curve = new T.CatmullRomCurve3(pts);
        routeCurves.push(curve);
        const g = new T.TubeGeometry(curve, 48, spess(dist) * .95, 6), m = new T.Mesh(g, mat);
        m.renderOrder = 2; percorso.add(m); percorso.userData.parti.push({ g, tot: g.index.count });
      } else {
        const ya = suolo(ax, az) + .06, yb = suolo(bx, bz) + .06;
        const c = new T.QuadraticBezierCurve3(
          new T.Vector3(ax, ya, az),
          new T.Vector3((ax + bx) / 2, Math.max(ya, yb) + L * .34, (az + bz) / 2),
          new T.Vector3(bx, yb, bz)
        );
        routeCurves.push(c);
        const n = Math.max(8, Math.round(L / dist * 92));
        const m = new T.InstancedMesh(new T.SphereGeometry(spess(dist) * 1.15, 8, 6), matGlow, n), M = new T.Matrix4();
        const mBg = new T.InstancedMesh(new T.SphereGeometry(spess(dist) * 1.6, 8, 6), mat, n);
        for (let i = 0; i < n; i++) {
          const o = c.getPoint((i + .5) / n);
          M.makeTranslation(o.x, o.y, o.z);
          mBg.setMatrixAt(i, M);
          m.setMatrixAt(i, M);
        }
        m.frustumCulled = false; mBg.frustumCulled = false;
        mBg.renderOrder = 2; m.renderOrder = 3;
        percorso.add(mBg); percorso.add(m);
        percorso.userData.parti.push({ m, mBg, tot: n });
      }
    });

    scena.add(percorso);
    creaBeacon(dist);

    const ids = [...new Set([...viaggio.rotta.flatMap(r => r.slice(0, 2)), ...viaggio.tappe.map(t => t.luogo)])].filter(i => LUOGHI[i]);
    const minore = i => !viaggio.tappe.some(t => t.luogo === i);
    ids.sort((p, q) => minore(p) - minore(q));
    etichette.innerHTML = '';
    tappe = ids.map(i => {
      const L = LUOGHI[i], x = X(L.lon), z = Z(L.lat), e = document.createElement('button');
      e.type = 'button'; e.tabIndex = -1; e.className = 'luogo'; e.dataset.luogo = i;
      e.innerHTML = '<i></i><span></span>';
      e.lastChild.textContent = L.nome;
      const has = viaggio.tappe.findIndex(t => t.luogo === i);
      if (has < 0) { e.disabled = true; e.classList.add('minore'); } else e.dataset.tappa = has;
      etichette.append(e);
      return { e, p: new T.Vector3(x, suolo(x, z) + .05, z) };
    });
  }

  function svela(k) {
    if (!percorso) return;
    const P = percorso.userData.parti, u = k * P.length;
    P.forEach((o, i) => {
      const f = Math.max(0, Math.min(1, u - i));
      if (o.g) o.g.setDrawRange(0, Math.floor(o.tot * f / 36) * 36);
      else {
        const cnt = Math.round(o.tot * f);
        o.m.count = cnt;
        if (o.mBg) o.mBg.count = cnt;
      }
    });
  }

  function misura() {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    if (corrente) { Object.assign(v, vista(corrente.camera)); a = null; }
  }

  // Eventi drag-to-orbit sul canvas
  const el = ren.domElement;
  el.style.cursor = 'grab';
  el.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    dragAttivo = true;
    dragX0 = e.clientX;
    dragY0 = e.clientY;
    el.style.cursor = 'grabbing';
    el.setPointerCapture?.(e.pointerId);
  });
  addEventListener('pointermove', e => {
    if (dragAttivo) {
      const dx = e.clientX - dragX0, dy = e.clientY - dragY0;
      dragX0 = e.clientX; dragY0 = e.clientY;
      orbAzTarget = Math.max(-.75, Math.min(.75, orbAzTarget - dx * .0045));
      orbIncTarget = Math.max(-.32, Math.min(.35, orbIncTarget - dy * .0038));
    } else if (matchMedia('(hover:hover)').matches && !calmo) {
      mx = e.clientX / innerWidth - .5;
      my = e.clientY / innerHeight - .5;
    }
  }, { passive: true });
  const fineDrag = () => { if (dragAttivo) { dragAttivo = false; el.style.cursor = 'grab'; } };
  addEventListener('pointerup', fineDrag);
  addEventListener('pointercancel', fineDrag);
  el.addEventListener('wheel', e => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    zoomMultTarget = Math.max(.48, Math.min(1.75, zoomMultTarget * (e.deltaY > 0 ? 1.09 : .92)));
  }, { passive: false });

  let corrente = null;
  const p = new T.Vector3();

  function quadro(ora) {
    if (attivo) {
      const w = box.clientWidth, h = box.clientHeight;
      if (a) {
        const k = Math.min(1, (ora - t0) / 1800);
        const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        for (const c in v) v[c] = da[c] + (a[c] - da[c]) * e;
        v.d *= 1 + Math.sin(Math.PI * k) * .2 * Math.min(1, Math.abs(a.z - da.z) / 14);
        if (k >= 1) { Object.assign(v, a); a = null; }
      }
      pmx += (mx - pmx) * .05;
      pmy += (my - pmy) * .05;
      orbAz += (orbAzTarget - orbAz) * .09;
      orbInc += (orbIncTarget - orbInc) * .09;
      zoomMult += (zoomMultTarget - zoomMult) * .1;

      const az = (calmo ? .1 : .1 + Math.sin(ora / 9000) * .05 + pmx * .11) + orbAz;
      const inc = Math.max(.34, Math.min(1.22, .8 + pmy * .05 + orbInc));
      const dEff = v.d * zoomMult;

      cam.position.set(v.x + Math.sin(az) * Math.sin(inc) * dEff, Math.cos(inc) * dEff, v.z + Math.cos(az) * Math.sin(inc) * dEff);
      cam.lookAt(v.x, 0, v.z);
      cam.setViewOffset(w, h, v.sx * w, v.sy * h, w, h);

      if (disegno < 1) {
        disegno = calmo ? 1 : Math.min(1, Math.max(0, (ora - inizio) / 2400));
        svela(disegno);
      }

      // Beacon animato in viaggio continuo sulla rotta disegnata
      if (beaconGroup && routeCurves.length && disegno >= 1 && !calmo) {
        beaconGroup.visible = true;
        const speed = 0.00014;
        const progress = (ora * speed) % 1;
        const segFloat = progress * routeCurves.length;
        const idx = Math.min(routeCurves.length - 1, Math.floor(segFloat));
        const localT = segFloat - idx;
        const pos = routeCurves[idx].getPoint(localT);
        beaconGroup.position.copy(pos);
        const pulse = 1 + ((ora * 0.0018) % 1) * 0.9;
        beaconHalo.scale.setScalar(pulse);
        beaconHalo.material.opacity = 0.65 * (1 - ((ora * 0.0018) % 1));
      } else if (beaconGroup) {
        beaconGroup.visible = false;
      }

      ren.render(scena, cam);

      const messe = [];
      tappe.forEach(o => { p.copy(o.p).project(cam); o.x = (p.x + 1) / 2 * w; o.y = (1 - p.y) / 2 * h; });
      tappe.forEach(o => {
        const { x, y } = o;
        o.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        o.w = o.w || o.e.lastChild.offsetWidth;
        const lib = ([s, dy]) => {
          const l = s > 0 ? x + 10 : x - 10 - o.w;
          return l > 6 && l + o.w < w - 6 &&
            !messe.some(m => l < m.r + 4 && l + o.w > m.l - 4 && Math.abs(y + dy - m.y) < 25) &&
            !tappe.some(q => q !== o && q.x > l - 6 && q.x < l + o.w + 6 && Math.abs(y + dy - q.y) < 17);
        };
        if (!o.lato || (!a && !lib(o.lato))) {
          o.lato = [[1, 0], [-1, 0], [1, 18], [-1, 18], [1, -18], [-1, -18], [1, 36], [-1, 36], [1, 54], [-1, 54], [1, 72]].find(lib) || [1, 0, 1];
        }
        o.e.classList.toggle('sx', o.lato[0] < 0);
        o.e.lastChild.style.marginTop = o.lato[1] + 'px';
        o.e.lastChild.style.visibility = o.lato[2] && o.e.disabled ? 'hidden' : '';
        const l = o.lato[0] > 0 ? x + 10 : x - 10 - o.w;
        messe.push({ l, r: l + o.w, y: y + o.lato[1] });
      });
    }
    requestAnimationFrame(quadro);
  }

  new ResizeObserver(misura).observe(box); misura();
  new IntersectionObserver(e => { attivo = e[0].isIntersecting; }).observe(box);
  requestAnimationFrame(quadro);

  return {
    mostra(viaggio) {
      const primo = !corrente;
      corrente = viaggio;
      orbAzTarget = 0; orbIncTarget = 0; zoomMultTarget = 1;
      const m = vista(viaggio.camera);
      if (primo && !calmo) { Object.assign(v, m); v.d = m.d * 1.45; v.z = m.z - 4; }
      if (calmo) Object.assign(v, m); else { da = { ...v }; a = m; t0 = performance.now(); }
      traccia(viaggio);
      disegno = 0;
      inizio = performance.now() + (calmo ? 0 : 650);
      svela(0);
    },
    zoom(factor) {
      zoomMultTarget = Math.max(.48, Math.min(1.75, zoomMultTarget * factor));
    },
    reset() {
      orbAzTarget = 0; orbIncTarget = 0; zoomMultTarget = 1;
    }
  };
};
