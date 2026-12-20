/* ============================================================================
   ROLEX · PERPETUAL 2027 — UNIFIED PRO SANS + AUTO CINEMA DIRECTOR ENGINE (V5)
   - Sliding Liquid-Glass Active Capsule Pill in Navbar
   - One-Click AUTO Cinema Director (Choreographed full-site slow scroll +
     live watch switches + Day/Night optical wipe + Basalt hold + return to Top!)
   - Seamless Color Bridges · Interactive 3-Circle Orbit · Five Legends FX
   ============================================================================ */

(() => {
  'use strict';

  const WATCHES = [
    {
      id: 'daytona',
      name: 'Cosmograph Daytona',
      shortName: 'Daytona Platinum',
      wm: 'DAYTONA',
      kicker: 'OYSTER PERPETUAL · COSMOGRAPH DAYTONA 126506',
      ref: 'REF. 126506 · 950 PLATINUM',
      swatch: 'Ice Platinum',
      heroWord: 'Platinum.',
      desc: 'Ice-blue sunburst dial & chestnut Cerachrom tachymeter bezel forged for endurance legends.',
      calibre: '4131 Perpetual',
      caseSpec: '40 mm · 950 Platinum',
      depth: '100 m / 330 ft',
      reserve: '72 Hours',
      price: '₹72,50,000',
      img: 'assets/watches/watch_01_daytona.webp',
      accent: '#7DD3FC',
      bgA: '#041422',
      bgB: '#0E3B5C',
      accentTitle: 'Glacier Platinum.',
    },
    {
      id: 'submariner',
      name: 'Submariner Date',
      shortName: 'Submariner Emerald',
      wm: 'SUBMARINER',
      kicker: 'OYSTER PERPETUAL · SUBMARINER DATE 126610LV',
      ref: 'REF. 126610LV · OYSTERSTEEL',
      swatch: 'Rolex Emerald',
      heroWord: 'Emerald.',
      desc: 'Glossy heritage emerald Cerachrom bezel paired with deep jet-black lacquer dial & 300m dive seal.',
      calibre: '3235 Perpetual',
      caseSpec: '41 mm · 904L Steel',
      depth: '300 m / 1,000 ft',
      reserve: '70 Hours',
      price: '₹10,45,000',
      img: 'assets/watches/watch_02_submariner.webp',
      accent: '#34D399',
      bgA: '#031D13',
      bgB: '#0A5536',
      accentTitle: 'Heritage Emerald.',
    },
    {
      id: 'yachtmaster',
      name: 'Yacht-Master 40',
      shortName: 'Yacht-Master Everose',
      wm: 'YACHT-MASTER',
      kicker: 'OYSTER PERPETUAL · YACHT-MASTER 40 126655',
      ref: 'REF. 126655 · 18K EVEROSE GOLD',
      swatch: 'Coffee Everose',
      heroWord: 'Everose.',
      desc: 'Warm coffee-rose 18K Everose gold forged around a matte black Cerachrom bezel & Oysterflex strap.',
      calibre: '3235 Perpetual',
      caseSpec: '40 mm · 18K Everose',
      depth: '100 m / 330 ft',
      reserve: '70 Hours',
      price: '₹27,80,000',
      img: 'assets/watches/watch_03_yachtmaster.webp',
      accent: '#EBA98A',
      bgA: '#1C0B07',
      bgB: '#522417',
      accentTitle: 'Coffee Everose.',
    },
    {
      id: 'gmt',
      name: 'GMT-Master II',
      shortName: 'GMT Midnight',
      wm: 'GMT-MASTER II',
      kicker: 'OYSTER PERPETUAL · GMT-MASTER II 126710BLNR',
      ref: 'REF. 126710BLNR · JUBILEE STEEL',
      swatch: 'Midnight Cobalt',
      heroWord: 'Cobalt.',
      desc: 'Iconic two-tone cobalt & black 24-hour Cerachrom bezel paired with a polished five-link Jubilee bracelet.',
      calibre: '3285 Dual-Zone',
      caseSpec: '40 mm · Jubilee Steel',
      depth: '100 m / 330 ft',
      reserve: '70 Hours',
      price: '₹10,95,000',
      img: 'assets/watches/watch_04_gmt_batman.webp',
      accent: '#60A5FA',
      bgA: '#061028',
      bgB: '#15377E',
      accentTitle: 'Midnight Cobalt.',
    },
    {
      id: 'daydate',
      name: 'Day-Date 40 President',
      shortName: 'Day-Date Gold',
      wm: 'DAY-DATE 40',
      kicker: 'OYSTER PERPETUAL · DAY-DATE 40 228238',
      ref: 'REF. 228238 · 18K YELLOW GOLD',
      swatch: 'Imperial Gold',
      heroWord: 'Imperial Gold.',
      desc: 'Diamond-cut fluted 18K yellow gold bezel, sunray champagne dial & the legendary President bracelet.',
      calibre: '3255 Chronometer',
      caseSpec: '40 mm · 18K Yellow Gold',
      depth: '100 m / 330 ft',
      reserve: '70 Hours',
      price: '₹38,90,000',
      img: 'assets/watches/watch_05_daydate.webp',
      accent: '#F5C84C',
      bgA: '#1D1505',
      bgB: '#543D0C',
      accentTitle: 'Imperial Gold.',
    },
  ];

  const pad3 = (n) => String(n).padStart(3, '0');
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* --------------------------------------------------------------------------
     1. SLIDING LIQUID-GLASS ACTIVE CAPSULE PILL IN NAVBAR
     -------------------------------------------------------------------------- */
  const navLinksWrap = document.getElementById('navLinksWrap');
  const navGlassPill = document.getElementById('navGlassPill');
  const navLinks = Array.from(document.querySelectorAll('.ln-link'));

  function moveNavPill(el) {
    if (!el || !navGlassPill) return;
    const wr = navLinksWrap.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    if (er.width === 0) return;
    navGlassPill.style.width = `${er.width}px`;
    navGlassPill.style.transform = `translateX(${er.left - wr.left}px)`;
  }

  function setActiveNav(secId) {
    let hitEl = null;
    navLinks.forEach((l) => {
      const hit = l.dataset.sec === secId;
      l.classList.toggle('active', hit);
      if (hit) hitEl = l;
    });
    if (hitEl) moveNavPill(hitEl);
  }

  function initNavPill() {
    navLinks.forEach((l) => l.addEventListener('click', () => setActiveNav(l.dataset.sec)));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) setActiveNav(en.target.id);
      });
    }, { threshold: 0.22 });
    ['journey', 'calibre', 'orbit-stage', 'alchemy', 'mastery', 'collection', 'daynight'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    setTimeout(() => moveNavPill(navLinks[0]), 90);
    window.addEventListener('resize', () => {
      const cur = navLinks.find((l) => l.classList.contains('active')) || navLinks[0];
      moveNavPill(cur);
    });
  }

  /* --------------------------------------------------------------------------
     2. SUBTLE AMBIENT GOLD DUST
     -------------------------------------------------------------------------- */
  const dustCanvas = document.getElementById('dustCanvas');
  const dustCtx = dustCanvas.getContext('2d');
  const dust = [];
  function initDust() {
    const rs = () => { dustCanvas.width = window.innerWidth; dustCanvas.height = window.innerHeight; };
    rs();
    window.addEventListener('resize', rs);
    for (let i = 0; i < 28; i++) {
      dust.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.35 + 0.4,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -Math.random() * 0.24 - 0.05,
        a: Math.random() * 0.34 + 0.10,
      });
    }
  }
  function tickDust() {
    const w = dustCanvas.width, h = dustCanvas.height;
    dustCtx.clearRect(0, 0, w, h);
    for (const p of dust) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
      if (p.x < -8) p.x = w + 8;
      if (p.x > w + 8) p.x = -8;
      dustCtx.beginPath();
      dustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      dustCtx.fillStyle = `rgba(246, 224, 162, ${p.a})`;
      dustCtx.fill();
    }
  }

  /* --------------------------------------------------------------------------
     3. ACT 1: HERO LIVE WATCH SWITCHER + 3-STOP FLOATING WATCH JOURNEY
     -------------------------------------------------------------------------- */
  const heroSwitcher = document.getElementById('heroSwitcher');
  const heroKicker = document.getElementById('heroKicker');
  const heroAccentWord = document.getElementById('heroAccentWord');
  const heroMegaWm = document.getElementById('heroMegaWm');
  const hSpecCal = document.getElementById('hSpecCal');
  const hSpecCase = document.getElementById('hSpecCase');
  const hSpecRes = document.getElementById('hSpecRes');
  const hSpecPrice = document.getElementById('hSpecPrice');
  const fwPrimary = document.getElementById('fwPrimary');
  const fwEverose = document.getElementById('fwEverose');
  const floatingWatchRig = document.getElementById('floatingWatchRig');

  let heroWatchIdx = 0, heroDotEls = [], heroPaused = false;

  function applyHeroWatch(idx, animate = true) {
    heroWatchIdx = idx;
    const w = WATCHES[idx];
    const rs = document.documentElement.style;
    rs.setProperty('--hero-accent', w.accent);
    rs.setProperty('--hero-bg-a', w.bgA);
    rs.setProperty('--hero-bg-b', w.bgB);
    heroDotEls.forEach((d, i) => d.classList.toggle('active', i === idx));

    if (!animate) {
      fwPrimary.src = w.img;
    } else {
      fwPrimary.classList.add('morph-out');
      setTimeout(() => {
        fwPrimary.src = w.img;
        fwPrimary.classList.remove('morph-out');
      }, 200);
    }
    heroKicker.textContent = w.kicker;
    heroAccentWord.textContent = w.heroWord;
    heroMegaWm.textContent = w.wm;
    hSpecCal.textContent = w.calibre;
    hSpecCase.textContent = w.caseSpec;
    hSpecRes.textContent = w.reserve;
    hSpecPrice.textContent = w.price;
  }

  function initHeroSwitcher() {
    WATCHES.forEach((w, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hs-dot';
      dot.style.setProperty('--hc', w.accent);
      dot.title = w.shortName;
      dot.addEventListener('click', () => applyHeroWatch(i, true));
      heroSwitcher.appendChild(dot);
      heroDotEls.push(dot);
    });
    floatingWatchRig.addEventListener('mouseenter', () => { heroPaused = true; });
    floatingWatchRig.addEventListener('mouseleave', () => { heroPaused = false; });
    heroSwitcher.addEventListener('mouseenter', () => { heroPaused = true; });
    heroSwitcher.addEventListener('mouseleave', () => { heroPaused = false; });

    applyHeroWatch(0, false);
    setInterval(() => {
      if (!autoDirectorActive && !heroPaused && window.scrollY < window.innerHeight * 0.25) {
        applyHeroWatch((heroWatchIdx + 1) % WATCHES.length, true);
      }
    }, 2600);
  }

  const journeySec = document.getElementById('journey');
  const journeyAtmo = document.getElementById('journeyAtmo');
  const journeyHaloRing = document.getElementById('journeyHaloRing');
  const floatingWatchStage = document.getElementById('floatingWatchStage');
  const watchBackGlow = document.getElementById('watchBackGlow');
  const watchGlassFlare = document.getElementById('watchGlassFlare');
  const stop1 = document.getElementById('stop1');
  const stop2 = document.getElementById('stop2');
  const stop3 = document.getElementById('stop3');

  let mx = 0, my = 0, smx = 0, smy = 0, jSmooth = 0;
  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function updateJourney() {
    const r = journeySec.getBoundingClientRect();
    const maxS = Math.max(1, journeySec.offsetHeight - window.innerHeight);
    const rawP = clamp(-r.top / maxS, 0, 1);
    jSmooth = lerp(jSmooth, rawP, 0.22);
    const p = jSmooth;

    smx = lerp(smx, mx, 0.09);
    smy = lerp(smy, my, 0.09);

    const W = window.innerWidth, H = window.innerHeight, wide = W > 960;
    journeyAtmo.classList.toggle('stop-2-bg', p >= 0.22 && p < 0.60);
    journeyAtmo.classList.toggle('stop-3-bg', p >= 0.60);

    let tx = 0, ty = 0, sc = 1.0, rz = 0, ry = 0;
    if (p < 0.48) {
      const t = smoothstep(0.05, 0.36, p);
      tx = wide ? lerp(0, W * 0.22, t) : 0;
      ty = lerp(0, H * 0.015, t);
      sc = lerp(1.02, 0.96, t);
      rz = lerp(0, 9.5, t);
      ry = lerp(0, -16, t);
    } else {
      const t = smoothstep(0.50, 0.78, p);
      tx = wide ? lerp(W * 0.22, -W * 0.22, t) : 0;
      ty = lerp(H * 0.015, 0, t) + Math.sin(t * Math.PI) * 24;
      sc = lerp(0.96, 1.04, t);
      rz = lerp(9.5, -7.5, t);
      ry = lerp(-16, 15, t);
    }

    floatingWatchStage.style.transform = `translate(calc(-50% + ${tx.toFixed(1)}px), calc(-48% + ${ty.toFixed(1)}px)) scale(${sc.toFixed(3)})`;
    floatingWatchRig.style.transform = `rotateX(${(-smy * 11).toFixed(2)}deg) rotateY(${(ry + smx * 14).toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
    journeyHaloRing.style.transform = `translate(calc(-50% + ${(tx * 0.9).toFixed(1)}px), calc(-50% + ${(ty * 0.9).toFixed(1)}px)) scale(${(sc * 1.02).toFixed(3)})`;
    watchGlassFlare.style.transform = `translate(${smx * 20}px, ${smy * 20}px)`;

    const everoseAmt = smoothstep(0.56, 0.70, p);
    fwEverose.style.opacity = String(everoseAmt.toFixed(3));
    if (!fwPrimary.classList.contains('morph-out')) {
      fwPrimary.style.opacity = String((1 - everoseAmt).toFixed(3));
    }
    watchBackGlow.style.background = everoseAmt > 0.4
      ? 'radial-gradient(circle, rgba(235, 169, 138, 0.44) 0%, transparent 66%)'
      : 'radial-gradient(circle, var(--hero-accent) 0%, transparent 66%)';

    if (p > 0.62) heroMegaWm.textContent = 'EVEROSE';
    else if (p > 0.26) heroMegaWm.textContent = 'PRECISION';
    else heroMegaWm.textContent = WATCHES[heroWatchIdx].wm;
    heroMegaWm.style.transform = `scale(${(1 + p * 0.14).toFixed(3)})`;

    const o1 = 1 - smoothstep(0.05, 0.22, p);
    const o2 = smoothstep(0.22, 0.36, p) * (1 - smoothstep(0.52, 0.62, p));
    const o3 = smoothstep(0.64, 0.76, p);

    stop1.style.opacity = String(o1.toFixed(3));
    stop1.style.transform = `translate3d(0, ${(-smoothstep(0.05, 0.24, p) * 52).toFixed(1)}px, 0)`;
    stop2.style.opacity = String(o2.toFixed(3));
    stop2.style.transform = `translate3d(${((1 - smoothstep(0.22, 0.36, p)) * -32).toFixed(1)}px, 0, 0)`;
    stop3.style.opacity = String(o3.toFixed(3));
    stop3.style.transform = `translate3d(${((1 - o3) * 32).toFixed(1)}px, 0, 0)`;
  }

  /* --------------------------------------------------------------------------
     4. ACT 3: INTERACTIVE 3-CIRCLE ORBITAL WATCH STAGE
     -------------------------------------------------------------------------- */
  const orbitPodsWrap = document.getElementById('orbitPods');
  const orbitColorStrip = document.getElementById('orbitColorStrip');
  const orbitBgWord = document.getElementById('orbitBgWord');
  const orbitEm = document.getElementById('orbitEm');
  const orbitRef = document.getElementById('orbitRef');
  const orbitName = document.getElementById('orbitName');
  const orbitPrice = document.getElementById('orbitPrice');

  let orbitIdx = 0, orbitPodEls = [], orbitPillEls = [], orbitPaused = false, lastZone = -1;

  function initOrbitStage() {
    WATCHES.forEach((w, i) => {
      const pod = document.createElement('div');
      pod.className = 'orbit-pod';
      pod.innerHTML = `<img src="${w.img}" alt="Rolex ${w.name}" draggable="false" /><span class="pod-label">${w.shortName}</span>`;
      pod.addEventListener('click', () => setOrbitCenter(i));
      pod.addEventListener('mouseenter', () => { orbitPaused = true; });
      pod.addEventListener('mouseleave', () => { orbitPaused = false; });
      orbitPodsWrap.appendChild(pod);
      orbitPodEls.push(pod);

      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'oc-pill';
      pill.style.setProperty('--sw', w.accent);
      pill.innerHTML = `<span class="oc-dot"></span><span>${w.swatch}</span>`;
      pill.addEventListener('click', () => setOrbitCenter(i));
      orbitColorStrip.appendChild(pill);
      orbitPillEls.push(pill);
    });

    document.getElementById('orbitPrev').addEventListener('click', () => setOrbitCenter((orbitIdx - 1 + WATCHES.length) % WATCHES.length));
    document.getElementById('orbitNext').addEventListener('click', () => setOrbitCenter((orbitIdx + 1) % WATCHES.length));

    orbitColorStrip.addEventListener('mousemove', (e) => {
      const r = orbitColorStrip.getBoundingClientRect();
      const zone = clamp(Math.floor(((e.clientX - r.left) / r.width) * WATCHES.length), 0, WATCHES.length - 1);
      if (zone !== lastZone) { lastZone = zone; setOrbitCenter(zone); }
    });
    orbitColorStrip.addEventListener('mouseleave', () => { lastZone = -1; });

    setInterval(() => {
      if (!autoDirectorActive && !orbitPaused) setOrbitCenter((orbitIdx + 1) % WATCHES.length);
    }, 2800);
    setOrbitCenter(0);
  }

  function setOrbitCenter(idx) {
    orbitIdx = idx;
    const n = WATCHES.length, w = WATCHES[idx];
    const rs = document.documentElement.style;
    rs.setProperty('--orbit-accent', w.accent);
    rs.setProperty('--orbit-bg-a', w.bgA);
    rs.setProperty('--orbit-bg-b', w.bgB);

    orbitPodEls.forEach((pod, i) => {
      let diff = i - idx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      pod.classList.remove('slot-center', 'slot-left', 'slot-right', 'slot-back-left', 'slot-back-right');
      if (diff === 0) pod.classList.add('slot-center');
      else if (diff === -1) pod.classList.add('slot-left');
      else if (diff === 1) pod.classList.add('slot-right');
      else if (diff < -1) pod.classList.add('slot-back-left');
      else pod.classList.add('slot-back-right');
    });
    orbitPillEls.forEach((p, i) => p.classList.toggle('active', i === idx));
    orbitBgWord.textContent = w.wm;
    orbitEm.textContent = w.accentTitle;
    orbitRef.textContent = w.ref;
    orbitName.textContent = w.name;
    orbitPrice.textContent = w.price;
  }

  /* --------------------------------------------------------------------------
     5. ACTS 2, 4, 6: PURE FULL-HD 1600px SCROLL + DRAG 3D CINEMA
     -------------------------------------------------------------------------- */
  const SEQS = {
    calibre:   { dir: 'assets/frames/calibre',   count: 140, imgs: [], canvas: null, ctx: null, cur: 0, target: 0, last: -1 },
    morph:     { dir: 'assets/frames/morph',     count: 90,  imgs: [], canvas: null, ctx: null, cur: 0, target: 0, last: -1 },
    heartbeat: { dir: 'assets/frames/heartbeat', count: 84,  imgs: [], canvas: null, ctx: null, cur: 0, target: 0, last: -1 },
  };
  let calibreDragOffset = 0;

  function drawHDFrame(ctx, img, cw, ch) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const ir = img.naturalWidth / img.naturalHeight, cr = cw / ch;
    let dw, dh, dx, dy;
    if (cr > ir) { dw = cw; dh = cw / ir; dx = 0; dy = (ch - dh) / 2; }
    else { dh = ch; dw = ch * ir; dx = (cw - dw) / 2; dy = 0; }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(window.innerWidth * dpr), h = Math.floor(window.innerHeight * dpr);
    Object.values(SEQS).forEach((sq) => {
      if (!sq.canvas) return;
      if (sq.canvas.width !== w || sq.canvas.height !== h) { sq.canvas.width = w; sq.canvas.height = h; sq.last = -1; }
    });
  }

  function initSequences() {
    SEQS.calibre.canvas = document.getElementById('calibreCanvas');
    SEQS.morph.canvas = document.getElementById('morphCanvas');
    SEQS.heartbeat.canvas = document.getElementById('heartbeatCanvas');
    Object.values(SEQS).forEach((sq) => {
      sq.ctx = sq.canvas.getContext('2d', { alpha: false });
      sq.imgs = new Array(sq.count);
    });
    resizeCanvases();

    const calStage = document.getElementById('calibreStage');
    let drag = false, dx0 = 0;
    calStage.addEventListener('pointerdown', (e) => { drag = true; dx0 = e.clientX; calStage.setPointerCapture(e.pointerId); });
    calStage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      calibreDragOffset = clamp(calibreDragOffset + (e.clientX - dx0) / (window.innerWidth * 1.2), -0.40, 0.40);
      dx0 = e.clientX;
    });
    calStage.addEventListener('pointerup', () => { drag = false; });

    Object.values(SEQS).forEach((sq) => {
      const pri = [], rest = [];
      for (let i = 0; i < sq.count; i++) {
        if (i === 0 || i % 3 === 0) pri.push(i);
        else rest.push(i);
      }
      let done = 0;
      pri.forEach((idx) => {
        const im = new Image();
        im.onload = () => {
          if (idx === 0) drawHDFrame(sq.ctx, im, sq.canvas.width, sq.canvas.height);
          done++;
          if (done === pri.length) {
            rest.forEach((ri) => {
              const rim = new Image();
              rim.src = `${sq.dir}/f_${pad3(ri + 1)}.webp`;
              sq.imgs[ri] = rim;
            });
          }
        };
        im.src = `${sq.dir}/f_${pad3(idx + 1)}.webp`;
        sq.imgs[idx] = im;
      });
    });
  }

  function tickSeq(sq, smoothRate = 0.18) {
    sq.cur = lerp(sq.cur, sq.target, smoothRate);
    const idx = clamp(Math.round(sq.cur * (sq.count - 1)), 0, sq.count - 1);
    if (idx === sq.last) return;
    let img = sq.imgs[idx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let d = 1; d < 10; d++) {
        if (sq.imgs[idx - d]?.complete && sq.imgs[idx - d].naturalWidth > 0) { img = sq.imgs[idx - d]; break; }
        if (sq.imgs[idx + d]?.complete && sq.imgs[idx + d].naturalWidth > 0) { img = sq.imgs[idx + d]; break; }
      }
    }
    if (img && img.complete && img.naturalWidth > 0) {
      drawHDFrame(sq.ctx, img, sq.canvas.width, sq.canvas.height);
      sq.last = idx;
    }
  }

  const calSec = document.getElementById('calibre');
  const alchSec = document.getElementById('alchemy');
  const alchLiveBg = document.getElementById('alchemyLiveBg');
  const hbSec = document.getElementById('heartbeat');
  const hbFlanks = hbSec.querySelector('.heartbeat-side-flanks');
  const colSec = document.getElementById('collection');
  const circlePedestalStage = document.getElementById('circlePedestalStage');
  const handoffWatchLayer = document.getElementById('handoffWatchLayer');
  const handoffWatchGlow = document.getElementById('handoffWatchGlow');
  const handoffWatchImg = document.getElementById('handoffWatchImg');

  let handoffActive = false;
  let handoffLanded = false;
  let nextAutoLegendAt = 0;

  function updatePureCinema() {
    const r1 = calSec.getBoundingClientRect();
    const p1 = clamp(-r1.top / Math.max(1, calSec.offsetHeight - window.innerHeight), 0, 1);
    SEQS.calibre.target = clamp(p1 + calibreDragOffset, 0, 1);
    if (p1 <= 0.01 || p1 >= 0.99) calibreDragOffset = lerp(calibreDragOffset, 0, 0.08);

    const r2 = alchSec.getBoundingClientRect();
    const p2 = clamp(-r2.top / Math.max(1, alchSec.offsetHeight - window.innerHeight), 0, 1);
    SEQS.morph.target = clamp(p2 / 0.90, 0, 1);
    alchLiveBg.classList.toggle('alch-emerald', p2 >= 0.30 && p2 < 0.62);
    alchLiveBg.classList.toggle('alch-gold', p2 >= 0.62);

    const r3 = hbSec.getBoundingClientRect();
    const hbP = clamp(-r3.top / Math.max(1, hbSec.offsetHeight - window.innerHeight), 0, 1);
    SEQS.heartbeat.target = clamp(hbP / 0.88, 0, 1);
  }

  /* --------------------------------------------------------------------------
     5B. SEAMLESS SCROLL HANDOFF: ACT 6 (HEARTBEAT ZOOM-OUT) -> ACT 7 CIRCLE!
         1. As Heartbeat zooms back out onto the upright Daytona (hbP 0.79->0.94),
            the video crossfades pixel-for-pixel into the sharp transparent watch
            cutout right over the exact bezel center & diameter.
         2. As the user keeps scrolling down into Five Legends, the floating
            Platinum Daytona glides gracefully down-left along a 3D curved arc
            and docks pixel-exact inside the empty glowing circle pedestal.
         3. On touchdown, fires the luminous pulse wave + light sweep and hands
            off cleanly to Five Legends' automatic showcase rotation!
         Works identically forward, backward (reverse scroll!), and in AUTO mode.
     -------------------------------------------------------------------------- */
  function updateHeartbeatToLegendHandoff() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const hbRect = hbSec.getBoundingClientRect();
    const colRect = colSec.getBoundingClientRect();
    const hbCanvas = SEQS.heartbeat.canvas;

    const hbMaxS = Math.max(1, hbSec.offsetHeight - vh);
    const hbP = clamp(-hbRect.top / hbMaxS, 0, 1);
    const landTop = Math.min(36, vh * 0.04);

    // Zone 0: Far above Heartbeat handoff OR scrolled past Five Legends completely
    if (hbP < 0.78 || colRect.bottom < 0) {
      if (hbCanvas) hbCanvas.style.opacity = '1';
      if (hbFlanks) hbFlanks.style.opacity = '1';
      handoffWatchLayer.style.opacity = '0';
      handoffWatchLayer.style.visibility = 'hidden';
      iconsSpotImg.style.visibility = 'visible';
      circlePedestalStage.classList.remove('handoff-docking');
      if (hbP < 0.78) handoffLanded = false;
      handoffActive = false;
      return;
    }

    // Compute exact drawHDFrame(1600x900 cover) bounds in CSS viewport pixels
    const ir = 16 / 9;
    const cr = vw / vh;
    const dw = cr > ir ? vw : vh * ir;
    const dh = cr > ir ? vw / ir : vh;
    const dx = (vw - dw) / 2;
    const dy = (vh - dh) / 2;

    // Measured exact bezel-locked alignment between f_084.webp & watch_01_daytona.webp
    const startSize = dh * 0.892;
    const startCX = dx + 0.494 * dw + 0.032 * startSize;
    const startCY = dy + 0.491 * dh + 0.090 * startSize;

    // Zone 1: Morph takeover right at the end of Heartbeat zoom-out (before #collection enters)
    if (colRect.top >= vh) {
      handoffActive = true;
      handoffLanded = false;

      const morphT = smoothstep(0.83, 0.91, hbP);
      if (hbCanvas) hbCanvas.style.opacity = String((1 - morphT).toFixed(3));
      if (hbFlanks) hbFlanks.style.opacity = String((1 - morphT * 0.85).toFixed(3));

      // Pre-lock Five Legends silently to Daytona Platinum & clear the circle to welcome it
      if (morphT > 0.04) {
        if (activeIcon !== 0) selectLegend(0, true);
        iconsSpotImg.style.visibility = 'hidden';
      } else {
        iconsSpotImg.style.visibility = 'visible';
      }
      circlePedestalStage.classList.remove('handoff-docking');

      const sz = startSize;
      handoffWatchLayer.style.width = `${sz.toFixed(1)}px`;
      handoffWatchLayer.style.height = `${sz.toFixed(1)}px`;
      handoffWatchLayer.style.transform = `translate3d(${(startCX - sz / 2).toFixed(1)}px, ${(startCY - sz / 2).toFixed(1)}px, 0)`;
      handoffWatchLayer.style.opacity = String(morphT.toFixed(3));
      handoffWatchLayer.style.visibility = morphT > 0.005 ? 'visible' : 'hidden';

      const bright = lerp(0.85, 0.93, morphT);
      const contr = lerp(1.06, 1.03, morphT);
      handoffWatchImg.style.transform = 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)';
      handoffWatchImg.style.filter = `brightness(${bright.toFixed(3)}) contrast(${contr.toFixed(3)}) drop-shadow(0 28px 46px rgba(0, 0, 0, 0.8))`;
      handoffWatchGlow.style.background = 'radial-gradient(circle, rgba(236, 184, 58, 0.34) 0%, transparent 66%)';
      handoffWatchGlow.style.opacity = String((morphT * 0.65).toFixed(3));
      return;
    }

    // Zone 2: Mid-flight glide down from center Heartbeat directly into Five Legends Circle Pedestal!
    if (colRect.top > landTop) {
      handoffActive = true;
      handoffLanded = false;

      if (hbCanvas) hbCanvas.style.opacity = '0';
      if (hbFlanks) hbFlanks.style.opacity = '0.12';
      if (activeIcon !== 0) selectLegend(0, true);
      iconsSpotImg.style.visibility = 'hidden';

      const rawFlight = clamp((vh - colRect.top) / Math.max(1, vh - landTop), 0, 1);
      const e = smoothstep(0, 1, rawFlight);
      const sizeEase = Math.pow(e, 0.72);
      const xEase = Math.pow(e, 0.78);
      const arc = Math.sin(e * Math.PI);

      // Live target coordinates measured directly from the circle pedestal stage
      const pedRect = circlePedestalStage.getBoundingClientRect();
      const targetCX = pedRect.left + pedRect.width / 2;
      const targetCY = pedRect.top + pedRect.height / 2;
      const targetSize = iconsSpotImg.offsetWidth || 316;

      const curCX = lerp(startCX, targetCX, xEase) - arc * Math.min(26, vw * 0.018);
      const curCY = lerp(startCY, targetCY, e) - arc * Math.min(34, vh * 0.038);
      const curSize = lerp(startSize, targetSize, sizeEase);

      const rotZ = -arc * 8.5;
      const rotY = arc * 22;
      const rotX = arc * 8;

      handoffWatchLayer.style.width = `${curSize.toFixed(1)}px`;
      handoffWatchLayer.style.height = `${curSize.toFixed(1)}px`;
      handoffWatchLayer.style.transform = `translate3d(${(curCX - curSize / 2).toFixed(1)}px, ${(curCY - curSize / 2).toFixed(1)}px, 0)`;
      handoffWatchLayer.style.opacity = '1';
      handoffWatchLayer.style.visibility = 'visible';

      const bright = lerp(0.93, 1.0, e);
      const contr = lerp(1.03, 1.0, e);
      handoffWatchImg.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
      handoffWatchImg.style.filter = `brightness(${bright.toFixed(3)}) contrast(${contr.toFixed(3)}) drop-shadow(0 28px 46px rgba(0, 0, 0, 0.8))`;

      // Smoothly transition aura from champagne gold to Glacier Ice Blue as it docks!
      const gr = Math.round(lerp(236, 125, e));
      const gg = Math.round(lerp(184, 211, e));
      const gb = Math.round(lerp(58, 252, e));
      handoffWatchGlow.style.background = `radial-gradient(circle, rgba(${gr}, ${gg}, ${gb}, 0.38) 0%, transparent 66%)`;
      handoffWatchGlow.style.opacity = String(lerp(0.65, 0.42, e).toFixed(3));

      circlePedestalStage.classList.toggle('handoff-docking', rawFlight > 0.56);
      return;
    }

    // Zone 3: Touchdown inside the circle pedestal!
    handoffActive = false;
    if (hbCanvas) hbCanvas.style.opacity = '0';
    if (hbFlanks) hbFlanks.style.opacity = '0.12';
    handoffWatchLayer.style.opacity = '0';
    handoffWatchLayer.style.visibility = 'hidden';
    circlePedestalStage.classList.remove('handoff-docking');
    iconsSpotImg.style.visibility = 'visible';

    if (!handoffLanded) {
      handoffLanded = true;
      if (activeIcon !== 0) selectLegend(0, true);
      iconsSpotImg.style.transform = 'translateY(0px) rotateY(0deg)';
      triggerLegendFX();
      nextAutoLegendAt = performance.now() + 2400;
      tickStep = 0;
    }
  }

  /* --------------------------------------------------------------------------
     6. ACT 7: FIVE LEGENDS — SEAMLESS LUMINOUS STUDIO + ENHANCED MOTION FX
     -------------------------------------------------------------------------- */
  const iconsPills = document.getElementById('iconsPills');
  const iconsMegaWm = document.getElementById('iconsMegaWm');
  const iconsAccentTitle = document.getElementById('iconsAccentTitle');
  const iconsSpotImg = document.getElementById('iconsSpotImg');
  const tickOrbitRing = document.getElementById('tickOrbitRing');
  const pedestalPulseWave = document.getElementById('pedestalPulseWave');
  const iconsLightSweep = document.getElementById('iconsLightSweep');
  const iconsRef = document.getElementById('iconsRef');
  const iconsName = document.getElementById('iconsName');
  const iconsDesc = document.getElementById('iconsDesc');
  const iCal = document.getElementById('iCal');
  const iCase = document.getElementById('iCase');
  const iDepth = document.getElementById('iDepth');
  const iRes = document.getElementById('iRes');
  const iconsPrice = document.getElementById('iconsPrice');
  const runwayViewport = document.getElementById('runwayViewport');
  const runwayTrack = document.getElementById('runwayTrack');

  let activeIcon = 0, iconPillEls = [], rwCards = [];
  let rwOffset = 0, rwSpeed = 2.1, rwTargetSpeed = 2.1;
  const rwCycleWidth = (226 + 20) * WATCHES.length;
  let tickStep = 0, iconsHovered = false;

  function initFiveLegends() {
    WATCHES.forEach((w, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ip-btn';
      btn.style.setProperty('--sw', w.accent);
      btn.innerHTML = `<span class="ip-dot"></span><span>${w.swatch}</span>`;
      btn.addEventListener('click', () => selectLegend(i));
      iconsPills.appendChild(btn);
      iconPillEls.push(btn);
    });

    for (let rep = 0; rep < 3; rep++) {
      WATCHES.forEach((w, i) => {
        const card = document.createElement('div');
        card.className = 'circle-rw-pod';
        card.dataset.idx = String(i);
        card.style.setProperty('--rc', w.accent);
        card.innerHTML = `
          <div class="circle-thumb"><img src="${w.img}" alt="Rolex ${w.shortName}" draggable="false" /></div>
          <span class="cr-tag">${w.swatch}</span>
          <strong class="cr-name">${w.shortName}</strong>
          <span class="cr-price">${w.price}</span>
        `;
        card.addEventListener('click', () => selectLegend(i));
        runwayTrack.appendChild(card);
        rwCards.push(card);
      });
    }

    const colSection = document.getElementById('collection');
    colSection.addEventListener('mouseenter', () => { iconsHovered = true; });
    colSection.addEventListener('mouseleave', () => { iconsHovered = false; });

    runwayViewport.addEventListener('mouseenter', () => { rwTargetSpeed = 0.34; });
    runwayViewport.addEventListener('mouseleave', () => { rwTargetSpeed = 2.1; });

    document.getElementById('reserveBtn').addEventListener('click', () => {
      const w = WATCHES[activeIcon];
      showToast(`Private Vault Allocation Requested — ROLEX ${w.name} (${w.price})`);
    });

    setInterval(() => {
      tickStep++;
      tickOrbitRing.style.transform = `rotate(${tickStep * 6}deg)`;
      const cr = colSec.getBoundingClientRect();
      const now = performance.now();
      const inView = !handoffActive && cr.top <= Math.min(36, window.innerHeight * 0.04) && cr.bottom > 120;
      if (!handoffActive && !iconsSpotImg.classList.contains('flowing-in')) {
        const swing = (tickStep % 2 === 0) ? 7 : -7;
        iconsSpotImg.style.transform = `translateY(${tickStep % 2 === 0 ? -7 : 2}px) rotateY(${swing}deg)`;
      }
      if (!autoDirectorActive && !iconsHovered && inView && now >= nextAutoLegendAt) {
        selectLegend((activeIcon + 1) % WATCHES.length);
        nextAutoLegendAt = now + 3000;
      }
    }, 1000);

    selectLegend(0, true);
  }

  function triggerLegendFX() {
    pedestalPulseWave.classList.remove('ring-pop');
    iconsLightSweep.classList.remove('flash');
    void pedestalPulseWave.offsetWidth;
    pedestalPulseWave.classList.add('ring-pop');
    iconsLightSweep.classList.add('flash');
  }

  function selectLegend(idx, immediate = false) {
    activeIcon = idx;
    const w = WATCHES[idx];
    const rs = document.documentElement.style;
    rs.setProperty('--col-accent', w.accent);
    rs.setProperty('--col-bg-a', w.bgA);
    rs.setProperty('--col-bg-b', w.bgB);

    iconPillEls.forEach((b, i) => b.classList.toggle('active', i === idx));
    rwCards.forEach((c) => c.classList.toggle('is-active', Number(c.dataset.idx) === idx));

    if (immediate) {
      iconsSpotImg.src = w.img;
    } else {
      triggerLegendFX();
      iconsSpotImg.classList.add('flowing-in');
      setTimeout(() => {
        iconsSpotImg.src = w.img;
        iconsSpotImg.classList.remove('flowing-in');
      }, 210);
    }

    iconsMegaWm.textContent = w.wm;
    iconsAccentTitle.textContent = w.accentTitle;
    iconsRef.textContent = w.ref;
    iconsName.textContent = w.name;
    iconsDesc.textContent = w.desc;
    iCal.textContent = w.calibre;
    iCase.textContent = w.caseSpec;
    iDepth.textContent = w.depth;
    iRes.textContent = w.reserve;
    iconsPrice.textContent = w.price;
  }

  function tickRunway() {
    rwSpeed = lerp(rwSpeed, rwTargetSpeed, 0.06);
    rwOffset += rwSpeed;
    if (rwOffset >= rwCycleWidth) rwOffset -= rwCycleWidth;
    runwayTrack.style.transform = `translate3d(${-rwOffset.toFixed(2)}px, 0, 0)`;
  }

  /* --------------------------------------------------------------------------
     7. ACT 8: FULL-WIDTH DAY & NIGHT ROOM-DIMMING CHROMALIGHT CURTAIN
     -------------------------------------------------------------------------- */
  const lumeBox = document.getElementById('lumeSliderBox');
  const lsClip = document.getElementById('lsClip');
  const lsDivider = document.getElementById('lsDivider');
  const dnRoomBg = document.getElementById('daynightRoomBg');
  const dnLuxReadout = document.getElementById('dnLuxReadout');
  const dnLuxFill = document.getElementById('dnLuxFill');
  const dnPills = Array.from(document.querySelectorAll('.dn-pill'));
  let dnAutoSweep = true;

  function setDayNightSplit(pct) {
    const p = clamp(pct, 0, 100);
    lsClip.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    lsDivider.style.left = `${p}%`;
    dnLuxFill.style.width = `${p}%`;

    const lux = Math.round((p / 100) * 5600);
    if (p > 75) {
      dnLuxReadout.textContent = `${lux.toLocaleString()} LUX · GENEVA DAYLIGHT`;
      dnRoomBg.style.background = 'radial-gradient(circle at 68% 50%, rgba(230, 195, 106, 0.26) 0%, rgba(16, 38, 52, 0.94) 54%, #020508 100%)';
    } else if (p < 25) {
      dnLuxReadout.textContent = `${lux.toLocaleString()} LUX · CHROMALIGHT ZERO LUX`;
      dnRoomBg.style.background = 'radial-gradient(circle at 68% 50%, rgba(56, 217, 255, 0.34) 0%, rgba(2, 12, 22, 0.97) 48%, #020508 100%)';
    } else {
      dnLuxReadout.textContent = `${lux.toLocaleString()} LUX · TWILIGHT TRANSITION`;
      dnRoomBg.style.background = 'radial-gradient(circle at 68% 50%, rgba(56, 217, 255, 0.22) 0%, rgba(6, 22, 34, 0.94) 52%, #020508 100%)';
    }
    dnPills.forEach((b) => b.classList.toggle('active', Math.abs(Number(b.dataset.split) - p) < 6));
  }

  function initDayNight() {
    let drag = false;
    const fromX = (cx) => {
      dnAutoSweep = false;
      const r = lumeBox.getBoundingClientRect();
      setDayNightSplit(((cx - r.left) / r.width) * 100);
    };
    lumeBox.addEventListener('pointerdown', (e) => { drag = true; lumeBox.setPointerCapture(e.pointerId); fromX(e.clientX); });
    lumeBox.addEventListener('pointermove', (e) => { if (drag) fromX(e.clientX); });
    lumeBox.addEventListener('pointerup', () => { drag = false; });
    dnPills.forEach((b) => b.addEventListener('click', () => { dnAutoSweep = false; setDayNightSplit(Number(b.dataset.split)); }));
    setDayNightSplit(50);
  }

  /* --------------------------------------------------------------------------
     8. ONE-CLICK LIQUID-GLASS "AUTO" CINEMA DIRECTOR MODE!
        Silky slow choreographed full-site tour:
        Hero live switches -> Specs -> Everose -> 3D Exploded Calibre ->
        3-Circle Orbit live rotations -> Liquid 100% Gold Morph -> Mastery ->
        Gold Gears Dive -> Five Legends live switches -> Day/Night Lume wipe ->
        Basalt Finale -> Smooth return to Top Hero!
     -------------------------------------------------------------------------- */
  const autoBtn = document.getElementById('autoDirectorBtn');
  const autoBtnLabel = document.getElementById('autoBtnLabel');
  let autoDirectorActive = false;
  let autoAbort = null;

  function secScrollY(id, frac = 0) {
    const el = document.getElementById(id);
    if (!el) return 0;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const maxS = Math.max(0, el.offsetHeight - window.innerHeight);
    return top + maxS * frac;
  }

  function waitAbortable(ms, signal) {
    return new Promise((resolve) => {
      if (signal.aborted) return resolve(false);
      const t = setTimeout(() => resolve(true), ms);
      signal.addEventListener('abort', () => { clearTimeout(t); resolve(false); }, { once: true });
    });
  }

  function glideScrollTo(targetY, durationMs, signal, easeMode = 'io') {
    return new Promise((resolve) => {
      if (signal.aborted) return resolve(false);
      const startY = window.scrollY;
      const delta = targetY - startY;
      const t0 = performance.now();
      function step(now) {
        if (signal.aborted) return resolve(false);
        const raw = clamp((now - t0) / durationMs, 0, 1);
        const k = easeMode === 'linear' ? raw : easeInOut(raw);
        window.scrollTo({ top: startY + delta * k, behavior: 'instant' });
        if (raw < 1) requestAnimationFrame(step);
        else resolve(true);
      }
      requestAnimationFrame(step);
    });
  }

  function animateDayNightWipe(fromPct, toPct, durationMs, signal) {
    return new Promise((resolve) => {
      if (signal.aborted) return resolve(false);
      dnAutoSweep = false;
      const t0 = performance.now();
      function step(now) {
        if (signal.aborted) return resolve(false);
        const raw = clamp((now - t0) / durationMs, 0, 1);
        setDayNightSplit(lerp(fromPct, toPct, easeInOut(raw)));
        if (raw < 1) requestAnimationFrame(step);
        else resolve(true);
      }
      requestAnimationFrame(step);
    });
  }

  function stopAutoDirector(showNote = false) {
    if (!autoDirectorActive) return;
    autoDirectorActive = false;
    if (autoAbort) autoAbort.abort();
    autoBtn.classList.remove('running');
    autoBtnLabel.textContent = 'AUTO';
    dnAutoSweep = true;
    if (showNote) showToast('Auto Showcase Paused');
  }

  async function runAutoDirector() {
    autoDirectorActive = true;
    autoAbort = new AbortController();
    const sig = autoAbort.signal;
    autoBtn.classList.add('running');
    autoBtnLabel.textContent = 'STOP';
    showToast('AUTO Cinema Showcase Started — Hands-Free Tour');

    // 1. Top Hero: immediate crisp Platinum -> Emerald live hero morph (1.4s), then smoothly starts gliding!
    if (window.scrollY > 40) {
      if (!(await glideScrollTo(0, 800, sig))) return;
    }
    applyHeroWatch(1, true);
    if (!(await waitAbortable(1400, sig))) return;
    applyHeroWatch(0, true);
    if (!(await waitAbortable(700, sig))) return;

    // 2. Smooth glide to Stop 2 (40MM / -2 +2 Liquid Glass) + admire
    if (!(await glideScrollTo(secScrollY('journey', 0.40), 2200, sig))) return;
    if (!(await waitAbortable(1500, sig))) return;

    // 3. Smooth glide to Stop 3 (Coffee-Gold Everose) + admire
    if (!(await glideScrollTo(secScrollY('journey', 0.86), 2400, sig))) return;
    if (!(await waitAbortable(1600, sig))) return;

    // 4. Slow cinema glide through Act 2 (360° & Exploded 3D Calibre 4131)
    if (!(await glideScrollTo(secScrollY('calibre', 0.0), 1500, sig))) return;
    if (!(await glideScrollTo(secScrollY('calibre', 1.0), 6800, sig, 'linear'))) return;

    // 5. Arrive at Act 3 (3-Circle Orbital Stage) -> auto-rotate 3 icons live!
    if (!(await glideScrollTo(secScrollY('orbit-stage', 0.0), 1700, sig))) return;
    setOrbitCenter(0);
    if (!(await waitAbortable(1300, sig))) return;
    setOrbitCenter(1);
    if (!(await waitAbortable(1500, sig))) return;
    setOrbitCenter(2);
    if (!(await waitAbortable(1500, sig))) return;
    setOrbitCenter(4);
    if (!(await waitAbortable(1400, sig))) return;

    // 6. Slow cinema glide through Act 4 (Liquid Platinum -> Emerald -> 100% Molten Gold)
    if (!(await glideScrollTo(secScrollY('alchemy', 0.0), 1500, sig))) return;
    if (!(await glideScrollTo(secScrollY('alchemy', 1.0), 6200, sig, 'linear'))) return;
    if (!(await waitAbortable(700, sig))) return;

    // 7. Smooth glide through Act 5 (Swiss Mastery)
    if (!(await glideScrollTo(secScrollY('mastery', 0.0), 1800, sig))) return;
    if (!(await waitAbortable(1700, sig))) return;

    // 8. Slow cinema glide through Act 6 (Sapphire Crystal Dive Into 18K Gold Gears)
    if (!(await glideScrollTo(secScrollY('heartbeat', 0.0), 1500, sig))) return;
    if (!(await glideScrollTo(secScrollY('heartbeat', 1.0), 5400, sig, 'linear'))) return;

    // 9. Silky Watch Flight from Heartbeat -> Touchdown Inside Five Legends Circle Pedestal!
    if (!(await glideScrollTo(secScrollY('collection', 0.0), 2300, sig))) return;
    if (!(await waitAbortable(1800, sig))) return;
    selectLegend(1);
    if (!(await waitAbortable(1600, sig))) return;
    selectLegend(2);
    if (!(await waitAbortable(1600, sig))) return;
    selectLegend(4);
    if (!(await waitAbortable(1500, sig))) return;

    // 10. Arrive at Act 8 (Day & Night Chromalight) -> live Daylight -> Midnight -> 50/50 wipe!
    if (!(await glideScrollTo(secScrollY('daynight', 0.0), 1700, sig))) return;
    if (!(await animateDayNightWipe(95, 5, 2200, sig))) return;
    if (!(await waitAbortable(900, sig))) return;
    if (!(await animateDayNightWipe(5, 50, 1400, sig))) return;

    // 11. Exploded Blueprint & Volcanic Basalt Finale hold
    const maxDoc = document.documentElement.scrollHeight - window.innerHeight;
    if (!(await glideScrollTo(maxDoc, 2800, sig))) return;
    if (!(await waitAbortable(2200, sig))) return;

    // 12. Graceful cinema glide all the way back to the Top Hero!
    if (!(await glideScrollTo(0, 3200, sig))) return;
    applyHeroWatch(0, true);
    stopAutoDirector(false);
    showToast('AUTO Cinema Showcase Complete');
  }

  autoBtn.addEventListener('click', () => {
    if (autoDirectorActive) stopAutoDirector(true);
    else runAutoDirector();
  });

  // Stop AUTO cleanly if user manually scrolls wheel or presses Escape
  window.addEventListener('wheel', () => { if (autoDirectorActive) stopAutoDirector(true); }, { passive: true });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && autoDirectorActive) stopAutoDirector(true); });

  /* --------------------------------------------------------------------------
     9. TOAST & 60FPS MASTER LOOP
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let toastT = null;
  function showToast(msg) {
    toastText.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function loop(now) {
    updateJourney();
    updatePureCinema();

    tickSeq(SEQS.calibre);
    tickSeq(SEQS.morph);
    tickSeq(SEQS.heartbeat, SEQS.heartbeat.target > 0.85 ? 0.36 : 0.18);
    updateHeartbeatToLegendHandoff();

    tickRunway();
    tickDust();

    if (dnAutoSweep && !autoDirectorActive) {
      setDayNightSplit(50 + Math.sin(now * 0.0011) * 32);
    }

    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resizeCanvases);
  initNavPill();
  initDust();
  initHeroSwitcher();
  initOrbitStage();
  initSequences();
  initFiveLegends();
  initDayNight();
  requestAnimationFrame(loop);
})();
