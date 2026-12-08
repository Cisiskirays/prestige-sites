// Galzura diş kliniği v3 istemcisi — bağımlılıksız. Çekmece menü, dil seçici, öncesi/sonrası kaydırıcı,
// ışık kutusu, açık/kapalı durumu, tembel harita ve Gasthaus Krone'deki iletişim çarkının sade JS hâli.
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const kok = document.documentElement;
const rtl = kok.dir === 'rtl';
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
const veri = JSON.parse($('#veri')?.textContent || '{}');

// --- Açık/kapalı durumu ve bugünün satırı (kliniğin saat diliminde) ---
function simdi(tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz || undefined, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { gun: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday) + 1, dk: Number(p.hour) * 60 + Number(p.minute) };
}
const dakika = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
(function durum() {
  const s = veri.saatler || [];
  if (s.length !== 7) return;
  let n;
  try { n = simdi(veri.tz); } catch { n = simdi(); }
  $$(`tr[data-gun="${n.gun}"]`).forEach((tr) => tr.classList.add('bugun'));
  const g = s.find((x) => x.gun === n.gun);
  let acik = !!g?.tumGun; let kadar = null;
  for (const [a, b] of g?.araliklar || []) {
    const bas = dakika(a); let son = dakika(b); if (son <= bas) son += 1440;
    if (n.dk >= bas && n.dk < son) { acik = true; kadar = b; }
  }
  const el = $('[data-durum]');
  if (!el) return;
  el.dataset.acik = acik ? '1' : '0';
  $('span', el).textContent = acik ? (kadar ? `${veri.acik} · ${veri.kadar.replace('{s}', kadar)}` : veri.acik) : veri.kapali;
  el.hidden = false;
})();

// --- Harita: görünüme yaklaşınca yüklenir (ilk yükte üçüncü taraf yok) ---
const harita = $('[data-harita-src]');
if (harita) {
  const io = new IntersectionObserver((g) => {
    if (!g[0].isIntersecting) return;
    io.disconnect();
    const f = document.createElement('iframe');
    f.src = harita.dataset.haritaSrc; f.title = harita.dataset.haritaBaslik || ''; f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.addEventListener('load', () => harita.classList.add('yuklendi'));
    harita.prepend(f);
  }, { rootMargin: '600px 0px' });
  io.observe(harita);
}

// --- Üst çubuk: kaydırınca ince çizgi ---
const ust = $('[data-ust]');
if (ust) {
  const bak = () => ust.classList.toggle('kaydi', scrollY > 8);
  addEventListener('scroll', bak, { passive: true }); bak();
}

// --- Çekmece menü (dialog: odak tuzağı ve Esc tarayıcıdan) ---
const cekmece = $('[data-cekmece]');
const menuAc = $('[data-menu-ac]');
if (cekmece && menuAc) {
  menuAc.addEventListener('click', () => { cekmece.showModal(); menuAc.setAttribute('aria-expanded', 'true'); });
  $('[data-menu-kapat]', cekmece)?.addEventListener('click', () => cekmece.close());
  cekmece.addEventListener('close', () => menuAc.setAttribute('aria-expanded', 'false'));
  $$('a', cekmece).forEach((a) => a.addEventListener('click', () => cekmece.close()));
}

// --- Dil seçici: dışarı tıklayınca ve Esc ile kapanır ---
const dil = $('[data-dil]');
if (dil) {
  document.addEventListener('click', (e) => { if (dil.open && !dil.contains(e.target)) dil.open = false; });
  dil.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dil.open) { dil.open = false; $('summary', dil).focus(); } });
}

// --- Öncesi/sonrası: yatay sürükleme kaydırır, dikey hareket sayfayı kaydırır (touch-action: pan-y) ---
$$('[data-ba]').forEach((ba) => {
  const alan = $('[data-ba-alan]', ba); const gir = $('[data-ba-girdi]', ba);
  const ayarla = (k) => { k = Math.max(0, Math.min(100, k)); ba.style.setProperty('--k', `${k}%`); gir.value = String(Math.round(k)); };
  const konum = (e) => { const r = alan.getBoundingClientRect(); return ((rtl ? r.right - e.clientX : e.clientX - r.left) / r.width) * 100; };
  let surukle = false;
  gir.addEventListener('input', () => ayarla(Number(gir.value)));
  alan.addEventListener('pointerdown', (e) => { surukle = true; alan.setPointerCapture(e.pointerId); ayarla(konum(e)); });
  alan.addEventListener('pointermove', (e) => { if (surukle) ayarla(konum(e)); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) alan.addEventListener(t, () => { surukle = false; });
});

// --- Klinik vitrini okları ---
const vitrin = $('[data-vitrin]');
$$('[data-vitrin-yon]').forEach((b) => b.addEventListener('click', () => {
  if (!vitrin?.firstElementChild) return;
  const w = vitrin.firstElementChild.getBoundingClientRect().width + 20;
  vitrin.scrollBy({ left: Number(b.dataset.vitrinYon) * w * (rtl ? -1 : 1), behavior: azHareket ? 'auto' : 'smooth' });
}));

// --- Işık kutusu ---
const kutu = $('[data-isik-kutu]');
if (kutu) {
  const ogeler = $$('[data-isik]'); const img = $('[data-isik-img]', kutu); const cap = $('[data-isik-cap]', kutu);
  let n = 0; let son = null;
  const goster = (k) => { n = (k + ogeler.length) % ogeler.length; const o = ogeler[n]; img.src = o.dataset.src; img.alt = o.dataset.alt; cap.textContent = o.dataset.cap; };
  ogeler.forEach((o, k) => o.addEventListener('click', () => { son = o; goster(k); kutu.showModal(); }));
  $('[data-isik-kapat]', kutu).addEventListener('click', () => kutu.close());
  $$('[data-isik-yon]', kutu).forEach((b) => b.addEventListener('click', () => goster(n + Number(b.dataset.isikYon))));
  kutu.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goster(n + (rtl ? -1 : 1));
    if (e.key === 'ArrowLeft') goster(n + (rtl ? 1 : -1));
  });
  kutu.addEventListener('click', (e) => { if (e.target === kutu || e.target.tagName === 'FIGURE') kutu.close(); });
  kutu.addEventListener('close', () => son?.focus({ preventScroll: true }));
  let x0 = null;
  kutu.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  kutu.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) goster(n + ((e.clientX < x0) !== rtl ? 1 : -1)); x0 = null; });
}

// --- Tedavi sayfası: içindekiler listesinde bulunulan bölüm ---
const yan = $$('.tedavi__yan a');
if (yan.length) {
  const io = new IntersectionObserver((g) => g.forEach((x) => {
    if (x.isIntersecting) yan.forEach((a) => a.classList.toggle('aktif', a.getAttribute('href') === `#${x.target.id}`));
  }), { rootMargin: '-30% 0px -60% 0px' });
  yan.forEach((a) => { const h = document.getElementById(a.getAttribute('href').slice(1)); if (h) io.observe(h); });
}

// --- İletişim çarkı (Gasthaus Krone ContactWheel) ---
// Seçim, imlecin halka merkezine göre AÇISIYLA yapılır. Fare: düğmeye gelince halka köşede açılır, tık seçileni açar.
// Parmak: dokununca halka ekran ortasında; parmağı kaydırıp bırakınca seçilen açılır. Klavye: Enter açar, oklar gezer, Esc kapatır.
const rad = $('[data-rad]');
if (rad) cark(rad);
function cark(rad) {
  const R_OUT = 172; const KENAR = 48; const OLU = 30; const MERKEZ = 54; const BTN = 64; const BTN_ACIK = 120;
  const KAYMA = { x: 130, y: 174 };
  const dugme = $('.rad__dugme', rad); const sahne = $('.rad__sahne', rad); const etiket = $('.rad__etiket', rad);
  const seg = $$('.rad__seg', rad);
  const ip = $('.rad__ipucu', rad); const baslikMetin = ip.dataset.baslik; const ipucuMetin = ip.dataset.ipucu;
  const ortalar = rad.dataset.ortalar.split(',').map(Number);
  const L = { acik: false, mod: 'hover', sec: -1, geo: { cx: 0, cy: 0, scale: 1 }, armed: false, tracking: false, rest: { x: 0, y: 0 }, son: 'mouse' };
  let zaman;
  const ulas = R_OUT + KENAR;
  const segAt = (dx, dy) => {
    const a = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
    let b = 0; let bd = 999;
    ortalar.forEach((m, i) => { const d = Math.abs(((a - m + 540) % 360) - 180); if (d < bd) { bd = d; b = i; } });
    return b;
  };
  const etiketYaz = () => {
    etiket.textContent = '';
    const s = L.sec >= 0 ? seg[L.sec] : null;
    if (s) {
      const b = document.createElement('b'); b.textContent = s.dataset.ad;
      const d = document.createElement('span'); d.className = 'rad__nokta'; d.textContent = '·';
      etiket.append(b, d, document.createTextNode(s.dataset.eylem));
    } else {
      const h = document.createElement('span'); h.className = 'rad__ipucu'; h.textContent = L.mod === 'touch' ? ipucuMetin : baslikMetin;
      etiket.append(h);
    }
  };
  const sec = (i) => { if (L.sec === i) return; L.sec = i; seg.forEach((s, k) => { s.dataset.secili = String(k === i); }); etiketYaz(); };
  const kapat = (odak = false) => {
    if (!L.acik) return;
    clearTimeout(zaman);
    L.acik = false; L.tracking = false; L.armed = false;
    rad.dataset.open = 'false'; sahne.inert = true; seg.forEach((s) => { s.tabIndex = -1; });
    sec(-1);
    dugme.setAttribute('aria-expanded', 'false'); dugme.setAttribute('aria-label', dugme.dataset.ac);
    kok.classList.remove('rad-kilit');
    if (odak) dugme.focus({ preventScroll: true });
  };
  const ac = (m) => {
    if (L.acik) return;
    const vw = innerWidth; const vh = innerHeight; const r = dugme.getBoundingClientRect();
    L.rest = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    const kose = m !== 'touch' && vw >= 560 && vh >= 560;
    const tam = 2 * (R_OUT * 1.06 + 6);
    const scale = kose ? 1 : Math.min(1, (vw - 16) / tam, (vh - 150) / tam);
    const cx = kose ? L.rest.x + (rtl ? -KAYMA.x : KAYMA.x) : vw / 2;
    const cy = kose ? L.rest.y - KAYMA.y : Math.round(vh / 2 - 18);
    L.geo = { cx, cy, scale };
    for (const [k, v] of [['--rad-cx', `${cx}px`], ['--rad-cy', `${cy}px`], ['--rad-scale', scale], ['--rad-dx', `${cx - L.rest.x}px`], ['--rad-dy', `${cy - L.rest.y}px`], ['--rad-s', (BTN_ACIK / BTN) * scale]]) rad.style.setProperty(k, v);
    L.armed = false; L.mod = m; rad.dataset.mode = m;
    L.acik = true; rad.dataset.open = 'true'; sahne.inert = false; seg.forEach((s) => { s.tabIndex = 0; });
    dugme.setAttribute('aria-expanded', 'true'); dugme.setAttribute('aria-label', dugme.dataset.kapat);
    L.sec = -2; sec(m === 'keys' ? 0 : m === 'hover' ? segAt(L.rest.x - cx, L.rest.y - cy) : -1);
    if (m === 'touch') kok.classList.add('rad-kilit');
    if (m === 'keys') seg[0]?.focus();
  };
  const git = (i) => {
    const s = seg[i]; if (!s) return;
    kapat();
    const h = s.getAttribute('href');
    if (s.hasAttribute('target')) window.open(h, '_blank', 'noopener,noreferrer'); else location.href = h;
  };
  const polar = (e) => { const dx = e.clientX - L.geo.cx; const dy = e.clientY - L.geo.cy; return { dx, dy, dist: Math.hypot(dx, dy) / L.geo.scale }; };

  addEventListener('pointermove', (e) => {
    if (!L.acik) return;
    const p = polar(e);
    if (e.pointerType === 'touch') { if (L.tracking && p.dist > OLU) sec(segAt(p.dx, p.dy)); return; }
    if (p.dist > OLU && p.dist <= ulas + 40) sec(segAt(p.dx, p.dy));
    if (L.mod !== 'hover') return;
    if (p.dist <= ulas - 14) L.armed = true;
    const uz = Math.hypot(e.clientX - L.rest.x, e.clientY - L.rest.y);
    if (L.armed ? p.dist > ulas : p.dist > ulas && uz > 70) kapat();
  });
  addEventListener('pointerdown', (e) => {
    L.son = e.pointerType;
    if (!L.acik || e.pointerType !== 'touch') return;
    const p = polar(e);
    if (p.dist <= MERKEZ) return; // ortadaki düğme kendi tıkıyla kapatır
    if (p.dist <= R_OUT + 36) { L.tracking = true; sec(segAt(p.dx, p.dy)); return; }
    kapat(); // boşluğa dokunma: aynı dokunuşun tıkı alttaki bağlantıya gitmesin
    const yut = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
    addEventListener('click', yut, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', yut, true), 600);
  }, true);
  addEventListener('pointerup', (e) => {
    if (!L.acik || e.pointerType !== 'touch' || !L.tracking) return;
    L.tracking = false;
    const p = polar(e);
    if (p.dist > OLU && p.dist <= ulas) git(segAt(p.dx, p.dy)); else sec(-1);
  });
  addEventListener('click', (e) => {
    if (!L.acik || e.detail === 0 || L.son === 'touch') return; // klavye ve parmak kendi yolundan
    e.preventDefault(); e.stopPropagation();
    const p = polar(e);
    if (p.dist <= MERKEZ) kapat();
    else if (p.dist <= ulas + 40 && L.sec >= 0) git(L.sec);
    else kapat();
  }, true);
  addEventListener('keydown', (e) => {
    if (!L.acik) return;
    if (e.key === 'Escape') { e.preventDefault(); kapat(true); return; }
    if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) {
      e.preventDefault();
      const yon = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
      seg[((L.sec < 0 ? 0 : L.sec + yon) + seg.length) % seg.length].focus();
    }
  });
  kok.addEventListener('pointerleave', () => { if (L.acik && L.mod === 'hover') kapat(); });
  rad.addEventListener('focusout', (e) => { if (L.acik && L.mod === 'keys' && e.relatedTarget && !rad.contains(e.relatedTarget)) kapat(); });
  addEventListener('resize', () => kapat());
  seg.forEach((s, i) => { s.addEventListener('focus', () => sec(i)); s.addEventListener('click', () => kapat()); });

  dugme.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch' || L.acik) return; clearTimeout(zaman); zaman = setTimeout(() => ac('hover'), 70); });
  dugme.addEventListener('pointerleave', () => clearTimeout(zaman));
  dugme.addEventListener('pointerdown', (e) => { L.son = e.pointerType; });
  dugme.addEventListener('click', (e) => {
    if (e.detail === 0) { if (L.acik) kapat(true); else ac('keys'); } else if (L.son === 'touch' || L.son === 'pen') { if (L.acik) kapat(); else ac('touch'); } else if (!L.acik) ac('hover');
  });

  // Düğmenin altında küçük bir bağlantı ya da düğme kalırsa çark geri çekilir; hiçbir zaman bir denetimi örtmez.
  const DENETIM = 'a[href], button, input, textarea, select, label, summary';
  let raf = 0;
  const bak = () => {
    raf = 0;
    if (L.acik) return;
    const r = dugme.getBoundingClientRect();
    const noktalar = [[r.left + r.width / 2, r.top + r.height / 2], [r.right - 8, r.top + r.height / 2], [r.left + 8, r.top + r.height / 2], [r.left + r.width / 2, r.top + 8]];
    const ortu = noktalar.some(([x, y]) => document.elementsFromPoint(x, y).some((el) => {
      if (rad.contains(el)) return false;
      const d = el.closest(DENETIM); if (!d) return false;
      const b = d.getBoundingClientRect(); return b.width * b.height < 48000;
    }));
    if ((rad.dataset.shy === 'true') !== ortu) rad.dataset.shy = String(ortu);
  };
  const sira = () => { if (!raf) raf = requestAnimationFrame(bak); };
  sira();
  addEventListener('scroll', sira, { passive: true });
  addEventListener('resize', sira);
  setInterval(sira, 700);
}
