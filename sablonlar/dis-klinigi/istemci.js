// Galzura v2 — dis klinigi istemcisi. Hareket: GSAP + ScrollTrigger + SplitText + Lenis.
// Kurallar: power3.out / cubic-bezier(.25,.1,.25,1), 0,3 sn altı yok, bounce/elastic yok; reduced-motion'da hareket yok.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

const kok = document.documentElement;
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
const veri = JSON.parse($('#veri')?.textContent || '{}');

// --- Hareketten bağımsız: açık/kapalı durumu, bugünün satırı ---
function simdi(tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz || undefined, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { gun: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday) + 1, dk: Number(p.hour) * 60 + Number(p.minute) };
}
const dakika = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
function durum() {
  const s = veri.saatler || [];
  if (s.length !== 7) return;
  let n;
  try { n = simdi(veri.tz); } catch { n = simdi(); }
  $$(`tr[data-gun="${n.gun}"]`).forEach((tr) => tr.classList.add('bugun'));
  const g = s.find((x) => x.gun === n.gun);
  let acik = false; let kadar = null;
  if (g?.tumGun) acik = true;
  for (const [a, b] of g?.araliklar || []) {
    const bas = dakika(a); let son = dakika(b); if (son <= bas) son += 1440;
    if (n.dk >= bas && n.dk < son) { acik = true; kadar = b; }
  }
  const el = $('[data-durum]');
  if (!el) return;
  el.dataset.acik = acik ? '1' : '0';
  $('span', el).textContent = acik ? (kadar ? `${veri.acik} · ${veri.kadar.replace('{s}', kadar)}` : veri.acik) : veri.kapali;
  el.hidden = false;
}
durum();

// Harita: görünüme yaklaşınca yüklenir (Lighthouse kaydırmadığı için ilk yükte üçüncü taraf yok)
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

// Sabit çağrı çubuğu: hero geçince görünür, kapanışta gizlenir
const cubuk = $('[data-cubuk-nav]');
if (cubuk) {
  const gor = { hero: true, son: false };
  const guncelle = () => cubuk.classList.toggle('gorunur', !gor.hero && !gor.son);
  new IntersectionObserver(([g]) => { gor.hero = g.isIntersecting; guncelle(); }, { threshold: 0.05 }).observe($('.hero'));
  const kap = $('.kapanis');
  if (kap) new IntersectionObserver(([g]) => { gor.son = g.isIntersecting; guncelle(); }).observe(kap);
}

if (azHareket) {
  kok.classList.add('js-hazir', 'hareketsiz');
} else {
  hareket();
}

function hareket() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: 'power3.out', duration: 1 });
  kok.classList.add('js-hazir');

  const lenis = new Lenis({ lerp: 0.09, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // --- 1. Sinematik açılış: yükleyici adı → perde yukarı → hero görseli ve başlık ---
  const yk = $('[data-yukleyici]');
  const h1 = $('[data-hero-baslik]');
  const ykAd = new SplitText('[data-yukleyici-ad]', { type: 'lines', mask: 'lines' });
  const hAd = new SplitText(h1, { type: 'lines,words', mask: 'lines' });
  const acilis = gsap.timeline({ defaults: { ease: 'power3.out' } });
  acilis
    .from(ykAd.lines, { yPercent: 110, duration: 0.9, stagger: 0.08 })
    .to(yk, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power3.inOut' }, '+=0.25')
    .from('[data-hero-gorsel] img', { scale: 1.16, duration: 2.2 }, '<')
    .from(hAd.words, { yPercent: 105, duration: 1.1, stagger: 0.045 }, '-=0.75')
    .from(['[data-hero-etiket]', '[data-hero-alt]', '.ust'], { y: 18, opacity: 0, duration: 0.9, stagger: 0.08 }, '-=0.8')
    .set(yk, { display: 'none' });

  // Hero kaydırma: görsel yavaş, başlık hızlı (derinlik)
  gsap.to('[data-hero-gorsel]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero .kap', { y: -80, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });

  const mm = gsap.matchMedia();

  // --- 2. Alıntı: kelimeler kaydırdıkça yanar (masaüstünde sabitlenir) ---
  const kelimeler = $$('[data-alinti] blockquote .k');
  if (kelimeler.length) {
    mm.add('(min-width: 901px)', () => {
      gsap.timeline({ scrollTrigger: { trigger: '[data-alinti]', start: 'top top', end: '+=110%', pin: true, scrub: 0.6 } })
        .fromTo(kelimeler, { opacity: 0.5 }, { opacity: 1, stagger: 0.12, ease: 'none' });
    });
    mm.add('(max-width: 900px)', () => {
      gsap.to(kelimeler, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '[data-alinti] blockquote', start: 'top 85%', end: 'bottom 45%', scrub: 0.6 } });
    });
  }

  // --- 3. Tedavi sahnesi: sabitlenir, kartlar yatay ilerler, ilerleme çizgisi dolar ---
  const sahne = $('[data-sahne]');
  if (sahne) {
    const serit = $('[data-serit]', sahne);
    mm.add('(min-width: 901px)', () => {
      const mesafe = () => Math.max(0, serit.scrollWidth - serit.parentElement.clientWidth);
      const tl = gsap.timeline({ scrollTrigger: { trigger: sahne, start: 'top top', end: () => '+=' + (mesafe() + innerHeight * 0.4), pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      tl.to(serit, { x: () => -mesafe(), ease: 'none' }, 0)
        .to('[data-ilerleme]', { scaleX: 1, ease: 'none' }, 0)
        .fromTo('.sahne__atmosfer', { scale: 1.12 }, { scale: 1, ease: 'none' }, 0);
      gsap.from($$('.kart', serit), { opacity: 0, y: 60, duration: 1.1, stagger: 0.08, scrollTrigger: { trigger: sahne, start: 'top 70%' } });
    });
    mm.add('(max-width: 900px)', () => {
      $$('.kart', serit).forEach((k) => gsap.from(k, { opacity: 0, y: 40, duration: 0.9, scrollTrigger: { trigger: k, start: 'top 88%' } }));
      gsap.fromTo('[data-ilerleme]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: serit, start: 'top 80%', end: 'bottom 60%', scrub: true } });
    });
  }

  // --- 4. Başlıklar: satır satır maskeden yükselir ---
  $$('.h2').forEach((b) => {
    const s = new SplitText(b, { type: 'lines', mask: 'lines' });
    gsap.from(s.lines, { yPercent: 105, duration: 1.1, stagger: 0.08, scrollTrigger: { trigger: b, start: 'top 88%' } });
  });

  // --- 5. Galeri: perde açılır, görsel içinde yavaş kayar ---
  $$('[data-foto]').forEach((f, k) => {
    const cer = $('.foto__cerceve', f) || f;
    gsap.fromTo(cer, { clipPath: 'inset(14% 6% 0 6% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.4, scrollTrigger: { trigger: f, start: 'top 90%' } });
    const img = $('img', cer);
    if (img) gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.06, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    mm.add('(min-width: 901px)', () => {
      gsap.to(f, { y: k % 2 ? -70 : -20, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  // --- 6. Yorumlar ve puan dağılımı ---
  ScrollTrigger.batch('[data-yorum]', { start: 'top 90%', once: true, onEnter: (g) => gsap.from(g, { opacity: 0, y: 50, duration: 1, stagger: 0.09 }) });
  const cubuklar = $$('[data-cubuk]');
  if (cubuklar.length) gsap.from(cubuklar, { scaleX: 0, duration: 1.4, stagger: 0.07, scrollTrigger: { trigger: '.dagilim', start: 'top 85%' } });
  const puanSayi = $('.puan__sayi');
  if (puanSayi) gsap.from(puanSayi, { yPercent: 30, opacity: 0, duration: 1.2, scrollTrigger: { trigger: puanSayi, start: 'top 85%' } });

  // --- 7. Ziyaret ve kapanış ---
  gsap.from('.bilgi > div', { opacity: 0, y: 30, duration: 1, stagger: 0.08, scrollTrigger: { trigger: '.bilgi', start: 'top 85%' } });
  const tel = $('.kapanis__tel span');
  if (tel) {
    const s = new SplitText(tel, { type: 'chars', mask: 'chars' });
    gsap.from(s.chars, { yPercent: 110, duration: 1, stagger: 0.025, scrollTrigger: { trigger: '.kapanis', start: 'top 70%' } });
  }
  const atm2 = $('.kapanis__atmosfer img');
  if (atm2) gsap.fromTo(atm2, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.kapanis', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // --- 8. Mıknatıslı düğmeler (yalnız ince imleçli cihazlarda) ---
  mm.add('(hover: hover) and (pointer: fine)', () => {
    const temizle = [];
    $$('[data-miknatis]').forEach((d) => {
      const ic = d.firstElementChild;
      const xd = gsap.quickTo(d, 'x', { duration: 0.6, ease: 'power3.out' });
      const yd = gsap.quickTo(d, 'y', { duration: 0.6, ease: 'power3.out' });
      const xi = gsap.quickTo(ic, 'x', { duration: 0.6, ease: 'power3.out' });
      const yi = gsap.quickTo(ic, 'y', { duration: 0.6, ease: 'power3.out' });
      const hareket = (e) => {
        const r = d.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height / 2);
        xd(dx * 0.28); yd(dy * 0.38); xi(dx * 0.12); yi(dy * 0.16);
      };
      const birak = () => { xd(0); yd(0); xi(0); yi(0); };
      d.addEventListener('pointermove', hareket); d.addEventListener('pointerleave', birak);
      temizle.push(() => { d.removeEventListener('pointermove', hareket); d.removeEventListener('pointerleave', birak); });
    });
    return () => temizle.forEach((f) => f());
  });

  // Yazı tipi ve görseller oturunca ölçüleri tazele
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
