// Dis klinigi sayfasi: isletme JSON + derlenmis varliklar -> tek HTML. Veri yoksa bolum hic basilmaz.
import { METIN } from './metin.mjs';

// shortcut: Apify 'tr' dilinde çekiyor ve AT/DE/CH şehirlerini İngilizce veriyor (Vienna); kalıcı çözüm Apify'ı ülke diliyle çağırmak.
const EXONIM = { de: { Vienna: 'Wien', Munich: 'München', Cologne: 'Köln', Nuremberg: 'Nürnberg', Zurich: 'Zürich', Geneva: 'Genf', Hanover: 'Hannover', Lucerne: 'Luzern', Brunswick: 'Braunschweig', Carinthia: 'Kärnten', Styria: 'Steiermark', Tyrol: 'Tirol', 'Lower Austria': 'Niederösterreich', 'Upper Austria': 'Oberösterreich', Bavaria: 'Bayern' } };
const yerlilestir = (s, dil) => (s && EXONIM[dil] ? Object.entries(EXONIM[dil]).reduce((t, [en, yerel]) => t.replace(new RegExp('\\b' + en + '\\b', 'g'), yerel), s) : s);
const TZ = { TR: 'Europe/Istanbul', AT: 'Europe/Vienna', DE: 'Europe/Berlin', CH: 'Europe/Zurich' };
const e = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ok = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
const telSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 1.8 6.9 5 5.6 6.4a8.6 8.6 0 0 0 4 4l1.4-1.3 3.2 1.7-.6 2.6c-.1.5-.6.8-1.1.8C7 14 2 9 2 3.5c0-.5.3-1 .8-1.1z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';

function resim(f, { alt, sizes, oncelik = false, sinif = '' }) {
  if (!f) return '';
  const src = f.tek ? `${f.yol}.webp` : `${f.yol}-${f.genislikler.find((w) => w >= 1200) || f.genislikler[f.genislikler.length - 1]}.webp`;
  const ss = f.tek ? '' : ` srcset="${f.genislikler.map((w) => `${f.yol}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}"`;
  const zemin = f.bulanik ? ` style="background:url(${f.bulanik}) center/cover"` : '';
  return `<img class="${sinif}" src="${src}"${ss} width="${f.w}" height="${f.h}" alt="${e(alt)}" ${oncelik ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}${zemin}>`;
}

function kisalt(metin, azami) {
  if (metin.length <= azami) return metin;
  const parca = metin.slice(0, azami);
  const nokta = Math.max(parca.lastIndexOf('. '), parca.lastIndexOf('! '), parca.lastIndexOf('? '));
  return nokta > azami * 0.45 ? parca.slice(0, nokta + 1) : `${parca.replace(/\s+\S*$/, '')}…`;
}

function yildiz(n, M) {
  return `<span class="yildizlar" role="img" aria-label="${e(M.yildiz(n))}">${'★'.repeat(n)}${'<span style="opacity:.25">★</span>'.repeat(5 - n)}</span>`;
}

function saatMetni(g, M) {
  if (!g) return M.kapaliGun;
  if (g.tumGun) return M.tumGun;
  return g.araliklar.length ? g.araliklar.map(([a, b]) => `${a}–${b}`).join(', ') : M.kapaliGun;
}

export function sayfa(i, v, { olcum = false } = {}) {
  // Görünen ad: Google'daki ' | Veneers | ...' gibi anahtar kelime eklerini at; yorumlardaki <br> artığını temizle
  const yl = (s) => yerlilestir(s, i.dil);
  i = { ...i, sehir: yl(i.sehir), semt: yl(i.semt), adres: i.adres && { satir1: yl(i.adres.satir1), satir2: yl(i.adres.satir2) } };
  i = { ...i, ad: i.ad.split(/\s+\|\s+/)[0].trim() || i.ad, yorumlar: (i.yorumlar || []).map((y) => ({ ...y, metin: String(y.metin).replace(/<br\s*\/?>/gi, ' ').replace(/\s+/g, ' ').trim() })) };
  const M = METIN[i.dil] || METIN.en;
  const sayi = (n, k = 0) => new Intl.NumberFormat(M.locale, { minimumFractionDigits: k, maximumFractionDigits: k }).format(n);
  const puan = i.puan ? sayi(i.puan, 1) : null;
  const yer = [i.semt, i.sehir].filter(Boolean).join(', ');
  const tel = i.telefon ? `tel:${i.telefon.e164}` : null;
  const wa = i.whatsapp ? `https://wa.me/${i.whatsapp}` : null;
  const fotolar = v.fotolar;
  const hero = fotolar[0] || v.heroYedek || null;
  const galeri = fotolar.slice(1, 9);
  const haritaQ = encodeURIComponent([i.ad, i.adres?.satir1, i.adres?.satir2].filter(Boolean).join(', '));
  const hizmetler = (i.hizmetler || []).filter((h) => M.hizmet[h.anahtar]);
  const yorumlar = i.yorumlar || [];
  const alinti = [...yorumlar].sort((a, b) => Math.abs(a.metin.length - 170) - Math.abs(b.metin.length - 170))[0] || null;
  const n = i.yorumSayisi;
  const h1Boy = i.ad.length <= 12 ? 'clamp(64px,13.5vw,220px)' : i.ad.length <= 20 ? 'clamp(52px,10.5vw,184px)' : i.ad.length <= 30 ? 'clamp(42px,8vw,148px)' : 'clamp(36px,6.4vw,116px)';
  const tarih = (t) => (t ? new Intl.DateTimeFormat(M.locale, { month: 'long', year: 'numeric' }).format(new Date(t)) : '');
  const saatVar = (i.saatler || []).length === 7;
  const menu = [
    hizmetler.length >= 2 && ['#tedaviler', M.menu.tedaviler],
    galeri.length >= 2 && ['#klinik', M.menu.klinik],
    (yorumlar.length || puan) && ['#yorumlar', M.menu.yorumlar],
    ['#ziyaret', M.menu.ziyaret],
  ].filter(Boolean);
  const dugme = (href, metin, sinif, ic = '', hedef = false) => (href ? `<a class="dg ${sinif}" data-miknatis href="${e(href)}"${hedef ? ' target="_blank" rel="noopener"' : ''}><span>${ic}${e(metin)}</span></a>` : '');
  const veri = { saatler: i.saatler || [], tz: TZ[i.ulke] || null, locale: M.locale, acik: M.acik, kapali: M.kapali, kadar: M.kadar('{s}') };

  const bolumAlinti = alinti || puan ? `
<section class="alinti" id="alinti" aria-label="${e(M.yorumlarBaslik)}">
  <div class="kap alinti__pin" data-alinti>
    ${alinti ? `<blockquote lang="${e(i.dil)}">${kisalt(alinti.metin, 260).split(/\s+/).map((k) => `<span class="k">${e(k)}</span>`).join(' ')}</blockquote>
    <div class="alinti__alt"><span><b>${e(alinti.yazar)}</b></span>${yildiz(alinti.puan, M)}${puan ? `<span>${e(M.puanEtiket)} <b>${puan}</b> / 5${n ? ` · ${e(M.googleYorum(sayi(n)))}` : ''}</span>` : ''}</div>` : ''}
    <div class="giris"><span class="etiket"><b>00</b> ${e(i.ad.length > 26 ? M.tur : i.ad)}</span><p>${e(M.giris({ ad: i.ad, n: n ? sayi(n) : null, puan }))}</p></div>
  </div>
</section>` : '';

  const bolumSahne = hizmetler.length >= 2 ? `
<section class="sahne koyu-bolum" id="tedaviler" aria-labelledby="tedaviler-b" data-sahne>
  <div class="sahne__atmosfer" data-yuva="atmosfer-1" aria-hidden="true">${v.atmosfer ? resim(v.atmosfer, { alt: '', sizes: '100vw' }) : ''}</div>
  <div class="kap sahne__ic">
    <div class="sahne__bas">
      <div><span class="etiket"><b>01</b> ${e(M.menu.tedaviler)}</span><h2 class="h2" id="tedaviler-b" style="margin-top:.4em">${e(M.tedavilerBaslik)}</h2></div>
      <p>${e(M.tedavilerAlt)}</p>
    </div>
    <div class="serit" data-serit>
      ${hizmetler.map((h, k) => `<article class="kart"><span class="kart__no">${String(k + 1).padStart(2, '0')} / ${String(hizmetler.length).padStart(2, '0')}</span><div><h3>${e(M.hizmet[h.anahtar][0])}</h3><p>${e(M.hizmet[h.anahtar][1])}</p></div></article>`).join('\n      ')}
    </div>
    <div class="ilerleme" aria-hidden="true"><i data-ilerleme></i></div>
  </div>
</section>` : '';

  const harfler = 'abcdefgh';
  const bolumGaleri = galeri.length >= 2 ? `
<section class="galeri" id="klinik" aria-labelledby="klinik-b">
  <div class="kap">
    <div class="galeri__bas"><div><span class="etiket"><b>02</b> ${e(M.menu.klinik)}</span><h2 class="h2" id="klinik-b" style="margin-top:.4em">${e(M.galeriBaslik)}</h2></div></div>
    <div class="izgara">
      ${galeri.map((f, k) => `<figure class="foto foto--${harfler[k]}" data-foto><div class="foto__cerceve">${resim(f, { alt: M.fotoAlt(i.ad), sizes: k % 2 ? '(max-width:900px) 50vw, 34vw' : '(max-width:900px) 100vw, 58vw' })}</div><figcaption>N°${String(k + 2).padStart(2, '0')}</figcaption></figure>`).join('\n      ')}
    </div>
  </div>
</section>` : '';

  const dagilim = i.puanDagilimi && n ? `<ul class="dagilim">${[5, 4, 3, 2, 1].map((s) => `<li><b>${s}</b><span><i data-cubuk style="transform:scaleX(${(i.puanDagilimi[s] || 0) / Math.max(1, ...Object.values(i.puanDagilimi))})"></i></span><b>${sayi(i.puanDagilimi[s] || 0)}</b></li>`).join('')}</ul>` : '';
  const bolumYorum = yorumlar.length || puan ? `
<section class="yorumlar" id="yorumlar" aria-labelledby="yorumlar-b">
  <div class="kap">
    <span class="etiket"><b>03</b> ${e(M.menu.yorumlar)}</span><h2 class="h2" id="yorumlar-b" style="margin-top:.4em;max-width:14ch">${e(M.yorumlarBaslik)}</h2>
    <div class="yorumlar__izgara">
      ${puan ? `<div class="puan"><div class="puan__sayi">${puan}<small>/5</small></div><p class="puan__alt">${e(M.puanEtiket)}${n ? ` · ${e(M.googleYorum(sayi(n)))}` : ''}</p>${dagilim}${dugme(i.haritaUrl, M.tumYorumlar, 'dg--cizgi', '', true)}</div>` : '<div></div>'}
      <div class="kartlar">
        ${yorumlar.map((y) => `<figure class="yorum" data-yorum><blockquote lang="${e(i.dil)}">${e(y.metin)}</blockquote><figcaption><span><b>${e(y.yazar)}</b>${y.tarih ? ` · ${e(tarih(y.tarih))}` : ''}</span>${yildiz(y.puan, M)}</figcaption></figure>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>` : '';

  const bugunSira = (g) => g; // gun 1..7, istemci bugun sinifini ekler
  const bolumZiyaret = `
<section class="ziyaret" id="ziyaret" aria-labelledby="ziyaret-b">
  <div class="kap">
    <span class="etiket"><b>04</b> ${e(M.menu.ziyaret)}</span><h2 class="h2" id="ziyaret-b" style="margin-top:.4em">${e(M.ziyaretBaslik)}</h2>
    <div class="ziyaret__izgara">
      <div class="bilgi-kol">
      <dl class="bilgi">
        ${i.adres ? `<div><dt class="etiket">${e(M.adres)}</dt><dd>${[i.adres.satir1, i.adres.satir2].filter(Boolean).map(e).join('<br>')}</dd></div>` : ''}
        ${i.telefon ? `<div><dt class="etiket">${e(M.telefon)}</dt><dd><a href="${tel}">${e(i.telefon.goruntu)}</a></dd></div>` : ''}
        ${saatVar ? `<div><dt class="etiket">${e(M.saatler)}</dt><dd><table class="saatler"><tbody>${i.saatler.map((g) => `<tr data-gun="${bugunSira(g.gun)}"><th scope="row">${e(M.gunler[g.gun - 1])}</th><td>${e(saatMetni(g, M))}</td></tr>`).join('')}</tbody></table></dd></div>` : ''}
      </dl>
        <div class="dugmeler">${dugme(i.haritaUrl, M.yol, 'dg--koyu', ok, true)}${dugme(tel, M.ara, 'dg--cizgi', telSvg)}${i.web ? dugme(i.web, M.web, 'dg--cizgi', ok, true) : ''}</div>
      </div>
      <div class="harita" data-harita-src="https://maps.google.com/maps?q=${haritaQ}&amp;z=16&amp;hl=${e(i.dil)}&amp;output=embed" data-harita-baslik="${e(M.haritaAlt(i.ad))}"><span class="harita__pin" aria-hidden="true"></span><a class="harita__etiket" href="${e(i.haritaUrl)}" target="_blank" rel="noopener">${e(M.haritadaAc)} ${ok}</a></div>
    </div>
  </div>
</section>`;

  const bolumKapanis = `
<footer class="kapanis koyu-bolum">
  ${v.atmosfer2 ? `<div class="kapanis__atmosfer" data-yuva="atmosfer-2" aria-hidden="true">${resim(v.atmosfer2, { alt: '', sizes: '100vw' })}</div>` : ''}
  <div class="kap">
    ${i.telefon ? `<span class="etiket">${e(M.kapanisUst)}</span><a class="kapanis__tel" href="${tel}" data-miknatis><span>${e(i.telefon.goruntu)}</span></a>` : `<span class="etiket">${e(M.ziyaretBaslik)}</span>`}
    <div class="dugmeler">${dugme(tel, M.ara, '', telSvg)}${dugme(wa, M.whatsapp, 'dg--hat')}${dugme(i.haritaUrl, M.yol, 'dg--hat', ok, true)}</div>
    <div class="alt"><span>${e(i.ad)}${i.adres ? ` · ${e([i.adres.satir1, i.adres.satir2].filter(Boolean).join(', '))}` : ''}</span><span>${e(M.altNot)} ${e(M.tasarim)}: <a href="https://www.galzura.com/" rel="noopener">Galzura</a></span></div>
  </div>
</footer>`;

  return `<!doctype html>
<html lang="${e(i.dil)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(`${i.ad} — ${M.tur}${i.sehir ? `, ${i.sehir}` : ''}`)}</title>
<meta name="description" content="${e(M.aciklama(i.ad, i.sehir))}">
${olcum ? '' : '<meta name="robots" content="noindex, nofollow">\n<meta name="googlebot" content="noindex, nofollow">'}
<meta name="generator" content="galzura-v2">
<meta name="theme-color" content="#0C0E0D">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='32' fill='#131614'/><text x='32' y='42' font-family='Arial,sans-serif' font-size='30' font-weight='600' text-anchor='middle' fill='#EEECE7'>${e((i.ad.match(/\p{L}|\d/u) || ['G'])[0].toUpperCase())}</text></svg>`)}">
<meta name="galzura-v2" content="${e(i.tur)}:${e(i.placeId || '')}">
<link rel="preload" href="/_v2/ortak/host-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
${hero && !hero.tek ? `<link rel="preload" as="image" type="image/webp" imagesrcset="${hero.genislikler.map((w) => `${hero.yol}-${w}.webp ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high">` : ''}
<style>${v.css}</style>
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="${v.js}"></script>
</head>
<body>
<a class="atla" href="#icerik">${e(M.atla)}</a>
<div class="bant" data-demo-bant role="note">${e(M.bant(i.ad))}</div>
<div class="yukleyici" aria-hidden="true" data-yukleyici><div class="yukleyici__ad"><span data-yukleyici-ad>${e(i.ad)}</span></div><div class="yukleyici__cizgi"><i></i></div></div>
<main id="icerik">
<section class="hero" aria-labelledby="ad" style="--h1:${h1Boy}">
  <div class="hero__gorsel" data-hero-gorsel>${resim(hero, { alt: M.fotoAlt(i.ad), sizes: '100vw', oncelik: true })}</div>
  <header class="ust"><div class="kap"><span class="ust__ad">${e(i.ad)}</span><nav aria-label="${e(M.menu.ziyaret)}">${menu.map(([h, m]) => `<a href="${h}">${e(m)}</a>`).join('')}</nav></div></header>
  <div class="kap">
    <span class="etiket" data-hero-etiket>${e(M.tur)}${yer ? ` — ${e(yer)}` : ''}</span>
    <h1 id="ad" data-hero-baslik>${e(i.ad)}</h1>
    <div class="hero__alt" data-hero-alt>
      <div class="veri">${puan ? `<span><b>${puan}</b> / 5 · ${e(M.googleYorum(sayi(n || 0)))}</span>` : ''}${saatVar ? '<span class="durum" data-durum hidden><i></i><span></span></span>' : ''}</div>
      <div class="dugmeler">${dugme(tel, M.ara, '', telSvg)}${dugme(wa, M.whatsapp, 'dg--hat')}${dugme(i.haritaUrl, M.yol, 'dg--hat', ok, true)}</div>
    </div>
  </div>
</section>
${bolumAlinti}${bolumSahne}${bolumGaleri}${bolumYorum}${bolumZiyaret}
</main>
${bolumKapanis}
<nav class="cubuk" aria-label="${e(M.ara)}" data-cubuk-nav>${dugme(tel, M.ara, '', telSvg)}${dugme(wa, M.whatsapp, 'dg--hat')}${dugme(i.haritaUrl, M.yol, 'dg--hat', '', true)}</nav>
<script type="application/json" id="veri">${JSON.stringify(veri).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
}

export function kaldirildi(i) {
  const M = METIN[i.dil] || METIN.en;
  return `<!doctype html><html lang="${e(i.dil)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="generator" content="galzura-v2"><title>${e(M.kaldirildi)}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:500 18px/1.4 system-ui,sans-serif;background:#EEECE7;color:#131614}</style></head><body><p>${e(M.kaldirildi)}</p></body></html>\n`;
}
