// Diş kliniği v3: çok sayfa, çok dil. İşletme JSON'u + derlenmiş varlıklar -> [{ yol, html }].
// Metinler metin/<dil>.json'da (her sitede aynı, tıbben gözden geçirilmiş); işletmeye özel cümle yalnız veriden kurulur.
import fs from 'node:fs';
import { TEDAVILER, GRUPLAR, ILGILI, diller } from './tedaviler.mjs';
import { GLIF } from './glifler.mjs';

const TUM = ['tr', 'en', 'ar', 'ru', 'de'];
const MT = Object.fromEntries(TUM.map((d) => [d, JSON.parse(fs.readFileSync(new URL(`./metin/${d}.json`, import.meta.url), 'utf8'))]));
// Arapçada Batı rakamları: telefon, saat ve puan aynı biçimde okunur
const LOCALE = { tr: 'tr-TR', en: 'en-GB', ar: 'ar-u-nu-latn', ru: 'ru-RU', de: 'de-DE' };
const OG = { tr: 'tr_TR', en: 'en_GB', ar: 'ar_AR', ru: 'ru_RU', de: 'de_DE' };
const SITE = 'https://www.galzura.online';
const TZ = { TR: 'Europe/Istanbul', AT: 'Europe/Vienna', DE: 'Europe/Berlin', CH: 'Europe/Zurich' };
// metin JSON'unda olmayan birkaç kısa satır
const EK = {
  tr: { vakaBaslik: 'Kliniğin paylaştığı vakalar', vakaNot: 'Bu fotoğrafları klinik Google profilinde paylaşmıştır.', kaynak: 'Kaynak: Google, {t}', dilSayisi: 'dilde bilgi', menu: 'Menü' },
  en: { vakaBaslik: 'Cases shared by the clinic', vakaNot: 'These photos were shared by the clinic on its Google profile.', kaynak: 'Source: Google, {t}', dilSayisi: 'languages', menu: 'Menu' },
  de: { vakaBaslik: 'Von der Praxis geteilte Fälle', vakaNot: 'Diese Fotos hat die Praxis in ihrem Google-Profil veröffentlicht.', kaynak: 'Quelle: Google, {t}', dilSayisi: 'Sprachen', menu: 'Menü' },
  ru: { vakaBaslik: 'Случаи, опубликованные клиникой', vakaNot: 'Эти фотографии клиника опубликовала в своём профиле Google.', kaynak: 'Источник: Google, {t}', dilSayisi: 'языка', menu: 'Меню' },
  ar: { vakaBaslik: 'حالات نشرتها العيادة', vakaNot: 'نشرت العيادة هذه الصور في ملفها على Google.', kaynak: 'المصدر: Google، {t}', dilSayisi: 'لغات', menu: 'القائمة' },
};
// WhatsApp numarası olmayan klinikte WhatsApp'tan söz eden şablon cümlelerinin yerine geçer
const WASIZ = {
  tr: { ctaGiris: 'Arayın; size uygun muayene saatini birlikte belirleyelim.', randevuAdim1: 'Arayın; şikâyetinizi ve uygun günlerinizi söyleyin.', iletisimGiris: 'Randevu için kliniği arayabilirsiniz. Adres, çalışma saatleri ve yol tarifi bu sayfada.', klinikSayfaGiris: 'Bu sayfada kliniğin içinden fotoğrafları ve ilk muayenede neler olduğunu bulacaksınız. Aklınıza takılan bir şey olursa randevudan önce telefonla sorabilirsiniz.' },
  en: { ctaGiris: 'Call the clinic, and it will suggest a time for your first examination.', randevuAdim1: 'Call the clinic; describe your concern and the days that suit you.', iletisimGiris: 'Call the clinic to request an appointment. The address, opening hours and directions are on this page as well.' },
  ar: { ctaGiris: 'اتصلوا بالعيادة لاختيار موعد يناسبكم.', randevuAdim1: 'اتصلوا بالعيادة، واذكروا شكواكم والأيام التي تناسبكم.', iletisimGiris: 'يمكنكم الاتصال بالعيادة لحجز موعد، والوصول إليها بالاستعانة بالخريطة أدناه.' },
  ru: { ctaGiris: 'Позвоните, и клиника предложит удобное время.', randevuAdim1: 'Позвоните: коротко опишите, что вас беспокоит, и укажите удобные дни.', iletisimGiris: 'Позвоните, чтобы договориться о времени осмотра. Ниже указаны адрес, часы работы и маршрут до клиники.' },
  de: { randevuAdim1: 'Rufen Sie an; nennen Sie Ihr Anliegen und die Tage, die Ihnen passen.' },
};
// shortcut: Apify şehri tek dilde veriyor; yaygın şehirler elle, ötekiler olduğu gibi kalır.
const SEHIR = {
  İstanbul: { en: 'Istanbul', de: 'Istanbul', ru: 'Стамбул', ar: 'إسطنبول' },
  Ankara: { ru: 'Анкара', ar: 'أنقرة' },
  İzmir: { en: 'Izmir', de: 'Izmir', ru: 'Измир', ar: 'إزمير' },
  Antalya: { ru: 'Анталья', ar: 'أنطاليا' },
  Vienna: { de: 'Wien', tr: 'Viyana', ru: 'Вена', ar: 'فيينا' },
  Wien: { en: 'Vienna', tr: 'Viyana', ru: 'Вена', ar: 'فيينا' },
  Berlin: { ru: 'Берлин', ar: 'برلين' },
  München: { en: 'Munich', tr: 'Münih', ru: 'Мюнхен', ar: 'ميونخ' },
  Zürich: { en: 'Zurich', tr: 'Zürih', ru: 'Цюрих', ar: 'زيورخ' },
};
const EXONIM_DE = { Vienna: 'Wien', Munich: 'München', Cologne: 'Köln', Nuremberg: 'Nürnberg', Zurich: 'Zürich', Geneva: 'Genf', Hanover: 'Hannover' };
const yerlilestir = (s, dil) => (s && dil === 'de' ? Object.entries(EXONIM_DE).reduce((t, [en, y]) => t.replace(new RegExp('\\b' + en + '\\b', 'g'), y), s) : s);

const e = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v[k] ?? m));
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const OK = '<svg class="ok" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DIS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TEL = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 1.8 6.9 5 5.6 6.4a8.6 8.6 0 0 0 4 4l1.4-1.3 3.2 1.7-.6 2.6c-.1.5-.6.8-1.1.8C7 14 2 9 2 3.5c0-.5.3-1 .8-1.1z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
const TIK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const UYARI = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.6v4.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".9" fill="currentColor"/></svg>';
const DIS_HAT = '<svg class="yer__cizim" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 26c-9-7-27-9-33 5-5 12 0 26 4 38 3 10 4 25 11 25 8 0 7-22 18-22s10 22 18 22c7 0 8-15 11-25 4-12 9-26 4-38-6-14-24-12-33-5z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';

// --- görsel ---
function resim(g, { alt = '', sizes = '100vw', oncelik = false, sinif = '', odak = '' } = {}) {
  if (!g) return '';
  const son = g.genislikler[g.genislikler.length - 1];
  const src = `${g.yol}-${g.genislikler.find((w) => w >= 1200) || son}.webp`;
  const ss = g.genislikler.length > 1 ? ` srcset="${g.genislikler.map((w) => `${g.yol}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}"` : '';
  const stil = [g.bulanik ? `background-image:url(${g.bulanik})` : '', odak ? `object-position:${odak}` : ''].filter(Boolean).join(';');
  return `<img${sinif ? ` class="${sinif}"` : ''} src="${src}"${ss} width="${g.w}" height="${g.h}" alt="${e(alt)}" ${oncelik ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}${stil ? ` style="${stil}"` : ''}>`;
}
const enBuyuk = (g) => `${g.yol}-${g.genislikler[g.genislikler.length - 1]}.webp`;

// Şablonun sabit görselleri (her sitede aynı). Dosya adlarında Türkçe büyük harf var: diskteki adla NFC eşleştir.
export function sablonGorselleri() {
  const dir = new URL('../../assets/ba/', import.meta.url);
  const ad = Object.fromEntries(fs.readdirSync(dir).map((x) => [x.normalize('NFC'), x]));
  const bul = (x) => 'assets/ba/' + (ad[x.normalize('NFC')] || x);
  const g = { bakim: bul('agiz_bakimi.jpg') };
  for (const t of TEDAVILER) {
    if (t.ba) { g[`${t.k}-once`] = bul(t.ba[0]); g[`${t.k}-sonra`] = bul(t.ba[1]); }
    if (t.ba2) { g[`${t.k}-once-2`] = bul(t.ba2[0]); g[`${t.k}-sonra-2`] = bul(t.ba2[1]); }
    if (t.tek) g[`${t.k}-tek`] = bul(t.tek);
    for (const u of ['jpg', 'webp', 'png']) { const yol = new URL(`../../assets/tedavi/${t.k}.${u}`, import.meta.url); if (fs.existsSync(yol)) { g[`${t.k}-kart`] = `assets/tedavi/${t.k}.${u}`; break; } }
  }
  return g;
}

// --- Krone iletişim çarkı (geometri sunucuda; davranış istemci.js) ---
const R_IN = 86; const R_OUT = 172;
const rad = (d) => (d * Math.PI) / 180;
const pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
function segmentYolu(orta, yari) {
  const ro = R_OUT - 2; const ri = R_IN + 2; const bos = 5;
  const oo = (Math.asin(bos / ro) * 180) / Math.PI; const oi = (Math.asin(bos / ri) * 180) / Math.PI;
  return `M${pt(ro, rad(orta - yari + oo))}A${ro} ${ro} 0 0 1 ${pt(ro, rad(orta + yari - oo))}L${pt(ri, rad(orta + yari - oi))}A${ri} ${ri} 0 0 0 ${pt(ri, rad(orta - yari + oi))}Z`;
}
const RENK = { whatsapp: '#25D366', instagram: 'url(#rad-ig)', yol: '#2F5E7A', ara: '#B5483A', randevu: '#1E4A45' };
const IKON = {
  ara: '<path d="M-6.8 -11.6h3.5l1.8 4.9-2.4 1.7a14.4 14.4 0 0 0 7.3 7.3l1.7-2.4 4.9 1.8v3.5a2.3 2.3 0 0 1-2.4 2.3A19.6 19.6 0 0 1-9.1 -9.2a2.3 2.3 0 0 1 2.3-2.4z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>',
  yol: '<g fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><circle cx="-7.5" cy="8.8" r="2.4"/><path d="M-5.1 8.8h7.8a3.9 3.9 0 0 0 0-7.8h-5.4a3.9 3.9 0 0 1 0-7.8h2.3"/><path d="M6.9 -12.2a3.9 3.9 0 0 1 3.9 3.9c0 2.9-3.9 6.3-3.9 6.3s-3.9-3.4-3.9-6.3a3.9 3.9 0 0 1 3.9-3.9z"/></g>',
  randevu: '<g fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><rect x="-10.5" y="-8.5" width="21" height="19" rx="2.5"/><path d="M-10.5 -2.5h21M-5.5 -12v6M5.5 -12v6M-4.5 4l3 3 6-6"/></g>',
  whatsapp: `<path d="${GLIF.whatsapp}" transform="translate(-14.4 -14.4) scale(1.2)" fill="#fff"/>`,
  instagram: `<path d="${GLIF.instagram}" transform="translate(-14.4 -14.4) scale(1.2)" fill="#fff"/>`,
};
function cark(c) {
  const { T, rtl } = c;
  const ogeler = [
    c.wa && { id: 'whatsapp', ad: T.whatsapp, eylem: T.tekerWaEylem, href: c.wa },
    c.tel && { id: 'ara', ad: T.ara, eylem: T.tekerAraEylem, href: c.tel },
    c.i.instagram && { id: 'instagram', ad: T.instagram, eylem: T.tekerIgEylem, href: c.i.instagram },
    c.i.haritaUrl && { id: 'yol', ad: T.yol, eylem: T.tekerYolEylem, href: c.i.haritaUrl },
    { id: 'randevu', ad: T.randevu, eylem: T.tekerRandevuEylem, href: c.href('contact/'), ic: true },
  ].filter(Boolean);
  const n = ogeler.length;
  // Segment ortaları (0° sağ, saat yönü). İlk segment düğmenin durduğu köşeye bakar; RTL'de ayna.
  const ortalar = ogeler.map((_, k) => { const m = (90 + 180 / n + (k * 360) / n) % 360; return rtl ? (540 - m) % 360 : m; });
  return `<div class="rad" data-rad data-open="false" data-mode="hover" data-ortalar="${ortalar.map((m) => m.toFixed(2)).join(',')}">
  <div class="rad__perde" aria-hidden="true"></div>
  <div class="rad__sahne" id="iletisim-carki" role="group" aria-label="${e(T.tekerBaslik)}" inert>
    <svg class="rad__svg" viewBox="-200 -200 400 400" width="400" height="400" focusable="false">
      <defs><radialGradient id="rad-ig" cx="0.18" cy="1.06" r="1.28"><stop offset="0" stop-color="#FFDC80"/><stop offset="0.24" stop-color="#F77737"/><stop offset="0.46" stop-color="#FD1D1D"/><stop offset="0.68" stop-color="#C13584"/><stop offset="0.9" stop-color="#5851DB"/></radialGradient></defs>
      ${ogeler.map((o, k) => {
        const a = rad(ortalar[k]); const d = segmentYolu(ortalar[k], 180 / n); const dis = !o.ic && !o.href.startsWith('tel:');
        return `<a class="rad__seg" href="${e(o.href)}"${dis ? ' target="_blank" rel="noopener noreferrer"' : ''} tabindex="-1" data-ad="${e(o.ad)}" data-eylem="${e(o.eylem)}" aria-label="${e(`${o.ad}: ${o.eylem}${dis ? ` (${T.yeniSekme})` : ''}`)}" style="--ux:${Math.cos(a).toFixed(4)};--uy:${Math.sin(a).toFixed(4)};--i:${k}"><g class="rad__seg-ic"><path class="rad__hale" d="${d}"/><path class="rad__taban" d="${d}"/><path class="rad__renk" d="${d}" style="fill:${RENK[o.id]};stroke:${RENK[o.id]}"/><g transform="translate(${(129 * Math.cos(a)).toFixed(2)} ${(129 * Math.sin(a)).toFixed(2)})">${IKON[o.id]}</g></g></a>`;
      }).join('\n      ')}
    </svg>
    <p class="rad__etiket" aria-hidden="true"><span class="rad__ipucu" data-baslik="${e(T.tekerBaslik)}" data-ipucu="${e(T.tekerIpucu)}">${e(T.tekerBaslik)}</span></p>
  </div>
  <button type="button" class="rad__dugme" aria-label="${e(T.tekerAc)}" aria-expanded="false" aria-controls="iletisim-carki" data-ac="${e(T.tekerAc)}" data-kapat="${e(T.tekerKapat)}"><span class="rad__nabiz" aria-hidden="true"></span><span class="rad__disk"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="M16 5.5c-6.3 0-11.3 4.2-11.3 9.5 0 2.8 1.4 5.3 3.7 7.1l-.9 4.6 5-2.6c1.1.3 2.3.5 3.5.5 6.3 0 11.3-4.2 11.3-9.6S22.3 5.5 16 5.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="11" cy="15.1" r="1.35" fill="currentColor"/><circle cx="16" cy="15.1" r="1.35" fill="currentColor"/><circle cx="21" cy="15.1" r="1.35" fill="currentColor"/></svg></span></button>
</div>`;
}

// --- bileşenler ---
const dugme = (href, metin, sinif = '', ic = '', dis = false) => (href ? `<a class="dg ${sinif}" href="${e(href)}"${dis ? ' target="_blank" rel="noopener"' : ''}>${ic === OK ? '' : ic}<span>${e(metin)}</span>${ic === OK ? ic : ''}</a>` : '');
const bolumBas = (no, ust, baslik, id, giris = '') => `<div class="bb"><p class="ust-etiket">${no ? `<span>${no}</span>` : ''}${e(ust)}</p><h2 class="h2" id="${id}">${e(baslik)}</h2>${giris ? `<p class="bb__giris">${e(giris)}</p>` : ''}</div>`;

function karsilastir(c, once, sonra, adi, oncelik = false) {
  const { T } = c;
  return `<figure class="ba" data-ba style="--k:50%">
  <div class="ba__alan" data-ba-alan>
    ${resim(once, { alt: `${adi} — ${T.oncesi}`, sizes: '(max-width:900px) 100vw, 50vw', oncelik, sinif: 'ba__once' })}
    <div class="ba__sonra">${resim(sonra, { alt: `${adi} — ${T.sonrasi}`, sizes: '(max-width:900px) 100vw, 50vw', oncelik })}</div>
    <span class="ba__et ba__et--once" aria-hidden="true">${e(T.oncesi)}</span><span class="ba__et ba__et--sonra" aria-hidden="true">${e(T.sonrasi)}</span>
    <span class="ba__tutamak" aria-hidden="true"><i><svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i></span>
    <input class="ba__girdi" type="range" min="0" max="100" value="50" aria-label="${e(`${adi}: ${T.karsilastir}`)}" data-ba-girdi>
  </div>
  <figcaption><span>${e(adi)}</span><span class="temsili">${e(T.temsili)}</span></figcaption>
</figure>`;
}
function yerTutucu(c, adi) {
  return `<figure class="yer"><div class="yer__alan">${DIS_HAT}<span>${e(c.T.hazirlaniyor)}</span></div><figcaption><span>${e(adi)}</span></figcaption></figure>`;
}
// Tedavinin kart görseli: çiftin "sonrası", tek görsel ya da yer tutucu
function kartGorseli(c, t, sizes) {
  const g = c.S[`${t.k}-kart`] || c.S[`${t.k}-sonra`] || c.S[`${t.k}-tek`];
  return g ? resim(g, { alt: c.TD[t.k].gorselAlt, sizes }) : `<span class="kart__yer">${DIS_HAT}</span>`;
}
function tedaviKarti(c, t, h = 'h3') {
  const TD = c.TD[t.k];
  return `<a class="kart" href="${c.href(`treatments/${t.url}/`)}">
  <span class="kart__gorsel">${kartGorseli(c, t, '(max-width:700px) 100vw, (max-width:1100px) 50vw, 380px')}</span>
  <span class="kart__ic"><${h} class="kart__ad">${e(TD.ad)}</${h}><span class="kart__ozet">${e(TD.ozet)}</span><span class="kart__git">${e(c.T.detay)} ${OK}</span></span>
</a>`;
}

function saatSatirlari(c) {
  const { i, T } = c;
  return (i.saatler || []).map((g) => `<tr data-gun="${g.gun}"><th scope="row">${e(T.gunler[g.gun - 1])}</th><td>${g.tumGun ? e(T.tumGun) : g.araliklar?.length ? `<span dir="ltr">${g.araliklar.map(([a, b]) => `${a}–${b}`).join(', ')}</span>` : e(T.kapaliGun)}</td></tr>`).join('');
}

function ziyaretBolumu(c, no = '') {
  const { i, T } = c;
  const saatVar = (i.saatler || []).length === 7;
  const q = encodeURIComponent([i.ad, i.adres?.satir1, i.adres?.satir2].filter(Boolean).join(', '));
  return `<section class="bolum ziyaret" aria-labelledby="ziyaret-b"><div class="kap">
  ${bolumBas(no, T.ziyaretBaslik, T.ziyaretBaslik, 'ziyaret-b')}
  <div class="ziyaret__izgara">
    <div class="bilgi-kol">
    <dl class="bilgi">
      ${i.adres ? `<div><dt>${e(T.adres)}</dt><dd>${[i.adres.satir1, i.adres.satir2].filter(Boolean).map(e).join('<br>')}</dd></div>` : ''}
      ${i.telefon ? `<div><dt>${e(T.telefon)}</dt><dd><a href="${c.tel}" dir="ltr">${e(i.telefon.goruntu)}</a></dd></div>` : ''}
      ${saatVar ? `<div><dt>${e(T.saatler)}</dt><dd><table class="saatler"><tbody>${saatSatirlari(c)}</tbody></table></dd></div>` : ''}
    </dl>
    <div class="bilgi__dugmeler">${dugme(i.haritaUrl, T.yol, 'dg--vurgu', DIS, true)}${dugme(c.tel, T.ara, 'dg--cizgi', TEL)}</div>
    </div>
    <div class="harita" data-harita-src="https://maps.google.com/maps?q=${q}&amp;z=16&amp;hl=${c.dil}&amp;output=embed" data-harita-baslik="${e(f(T.haritaAlt, { ad: i.ad }))}"><span class="harita__pin" aria-hidden="true"></span><a class="harita__etiket" href="${e(i.haritaUrl)}" target="_blank" rel="noopener">${e(T.haritadaAc)} ${DIS}</a></div>
  </div>
</div></section>`;
}

function cagri(c) {
  const { T } = c;
  return `<section class="cagri koyu" aria-labelledby="cagri-b"><div class="kap cagri__ic">
  <div><h2 class="h2" id="cagri-b">${e(T.ctaBaslik)}</h2><p>${e(T.ctaGiris)}</p></div>
  <div class="dugmeler">${dugme(c.href('contact/'), T.randevu, 'dg--acik')}${dugme(c.tel, T.ara, 'dg--hat', TEL)}${dugme(c.i.haritaUrl, T.yol, 'dg--hat', DIS, true)}</div>
</div></section>`;
}

function sss(c, liste, id = 'sss') {
  return `<div class="sss">${liste.map((x, k) => `<details${k === 0 ? ' open' : ''}><summary><span>${e(x.s)}</span><i aria-hidden="true"></i></summary><div class="sss__cevap"><p>${e(x.c)}</p></div></details>`).join('')}</div>`;
}
const sssLd = (liste) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: liste.map((x) => ({ '@type': 'Question', name: x.s, acceptedAnswer: { '@type': 'Answer', text: x.c } })) });

function kirinti(c, parcalar) {
  const { T } = c;
  const hepsi = [[T.kirintiAnasayfa, c.href('')], ...parcalar];
  return {
    html: `<nav class="kirinti" aria-label="breadcrumb"><ol>${hepsi.map(([ad, h], k) => `<li>${k < hepsi.length - 1 ? `<a href="${h}">${e(ad)}</a>` : `<span aria-current="page">${e(ad)}</span>`}</li>`).join('')}</ol></nav>`,
    ld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: hepsi.map(([ad, h], k) => ({ '@type': 'ListItem', position: k + 1, name: ad, item: SITE + h })) },
  };
}

function vitrin(c, fotolar, { izgara = false, sinif = '' } = {}) {
  const { T, i } = c;
  const etiket = { dis: T.fotoDis, resepsiyon: T.fotoResepsiyon, muayene: T.fotoMuayene, ekipman: T.fotoEkipman, ekip: T.fotoEkip, diger: T.fotoDiger };
  return `<ul class="${izgara ? 'galeri' : 'vitrin'}${sinif ? ' ' + sinif : ''}" role="list" ${izgara ? '' : 'data-vitrin'}>${fotolar.map((g, k) => {
    const cap = etiket[g.tur] || T.fotoDiger;
    const alt = `${i.ad} — ${cap}`;
    return `<li><button type="button" class="foto" data-isik="${k}" data-src="${enBuyuk(g)}" data-alt="${e(alt)}" data-cap="${e(cap)}" aria-label="${e(`${T.buyut}: ${cap}`)}">${resim(g, { alt, sizes: izgara ? '(max-width:700px) 100vw, (max-width:1100px) 50vw, 400px' : '(max-width:700px) 82vw, 440px', odak: g.odak || '' })}</button><p class="foto__alt"><span>${String(k + 1).padStart(2, '0')}</span>${e(cap)}</p></li>`;
  }).join('')}</ul>`;
}
const isikKutusu = (c) => `<dialog class="isik" data-isik-kutu aria-label="${e(c.T.buyut)}"><figure><img alt="" data-isik-img><figcaption data-isik-cap></figcaption></figure><button type="button" class="isik__kapat" data-isik-kapat aria-label="${e(c.T.kapat)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><button type="button" class="isik__ok isik__ok--onceki" data-isik-yon="-1" aria-label="${e(c.T.onceki)}">${OK}</button><button type="button" class="isik__ok isik__ok--sonraki" data-isik-yon="1" aria-label="${e(c.T.sonraki)}">${OK}</button></dialog>`;

function yorumlar(c, adet) {
  const { i, T, sayi } = c;
  if (!i.puan && !(i.yorumlar || []).length) return '';
  // Yorumlar işletmenin kendi dilinde; başka dil sayfasında yalnız puan özeti (sayfada tek dil kuralı)
  const liste = c.dil === i.dil ? (i.yorumlar || []).slice(0, adet) : [];
  const yildiz = (n) => `<span class="yildiz" role="img" aria-label="${e(f(T.yildiz, { n }))}">${'★'.repeat(n)}<span class="yildiz__bos">${'★'.repeat(5 - n)}</span></span>`;
  const tarih = (t) => (t ? new Intl.DateTimeFormat(LOCALE[c.dil], { month: 'long', year: 'numeric' }).format(new Date(t)) : '');
  return `<section class="bolum yorumlar" aria-labelledby="yorum-b"><div class="kap">
  ${bolumBas('', T.puanEtiket, T.yorumlarBaslik, 'yorum-b')}
  <div class="yorumlar__izgara${liste.length ? '' : ' yorumlar__izgara--tek'}">
    ${i.puan ? `<div class="puan"><p class="puan__sayi">${sayi(i.puan, 1)}<small>/5</small></p><p class="puan__alt">${e(T.puanEtiket)}${i.yorumSayisi ? ` · ${e(f(T.googleYorum, { n: sayi(i.yorumSayisi) }))}` : ''}</p>${dugme(i.haritaUrl, T.tumYorumlar, 'dg--cizgi', DIS, true)}</div>` : ''}
    ${liste.length ? `<div class="yorum-kartlar">${liste.map((y) => `<figure class="yorum"><blockquote lang="${e(i.dil)}"><p>${e(y.metin.length > 420 ? y.metin.slice(0, 420).replace(/\s+\S*$/, '') + '…' : y.metin)}</p></blockquote><figcaption><span><b>${e(y.yazar)}</b>${y.tarih ? ` · ${e(tarih(y.tarih))}` : ''}</span>${yildiz(y.puan || 5)}</figcaption></figure>`).join('')}</div>` : ''}
  </div>
  ${liste.length ? `<p class="kucuk-not">${e(T.yorumKaynak)}</p>` : ''}
</div></section>`;
}

// --- sayfa kabuğu ---
function kabuk(c, { p, baslik, aciklama, govde, jsonld = [], og, ana = false, sinif = '', isik = false }) {
  const { i, T, dil } = c;
  const menu = [['treatments/', T.menuTedaviler], ['before-after/', T.menuOncesonra], ['clinic/', T.menuKlinik], ['international-patients/', T.menuUluslararasi], ['contact/', T.menuIletisim]];
  const aktif = (h) => (p === h || (h === 'treatments/' && p.startsWith('treatments/')) ? ' aria-current="page"' : '');
  const dilBag = (d) => `<a href="${c.href(p, d)}" hreflang="${d}" lang="${d}"${d === dil ? ' aria-current="true"' : ''}><b>${d.toUpperCase()}</b><span>${e(MT[d].ui.dilAdi)}</span></a>`;
  const ogG = og || c.heroGorsel;
  const fontOn = dil === 'ar' ? ['naskh-arabic', 'sans-arabic'] : dil === 'ru' ? ['onest-cyrillic', 'serif-cyrillic'] : ['onest-latin', 'serif-latin'];
  return `<!doctype html>
<html lang="${dil}" dir="${c.rtl ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(baslik)}</title>
<meta name="description" content="${e(aciklama)}">
<meta name="robots" content="noindex, nofollow">
<meta name="googlebot" content="noindex, nofollow">
<meta name="generator" content="galzura-v2">
<meta name="galzura-v2" content="${e(i.tur)}:${e(i.placeId || '')}">
<meta name="theme-color" content="#F5F2EC">
<link rel="canonical" href="${SITE}${c.href(p)}">
${c.diller.map((d) => `<link rel="alternate" hreflang="${d}" href="${SITE}${c.href(p, d)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}${c.href(p, i.dil)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${e(i.ad)}">
<meta property="og:title" content="${e(baslik)}">
<meta property="og:description" content="${e(aciklama)}">
<meta property="og:locale" content="${OG[dil]}">
${c.diller.filter((d) => d !== dil).map((d) => `<meta property="og:locale:alternate" content="${OG[d]}">`).join('\n')}
<meta property="og:url" content="${SITE}${c.href(p)}">
${ogG ? `<meta property="og:image" content="${SITE}${ogG.yol}-${ogG.genislikler.find((w) => w >= 1200) || ogG.genislikler[ogG.genislikler.length - 1]}.webp">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#1E4A45'/><text x='32' y='43' font-family='Georgia,serif' font-size='32' text-anchor='middle' fill='#F5F2EC'>${e((i.ad.match(/\p{Lu}/u) || i.ad.match(/\p{L}/u) || ['G'])[0])}</text></svg>`)}">
${fontOn.map((ad) => `<link rel="preload" href="/_v2/ortak/${ad}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
<style>${c.css}</style>
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="${c.js}"></script>
${jsonld.map(ld).join('\n')}
</head>
<body class="${sinif}">
<a class="atla" href="#icerik">${e(T.atla)}</a>
<div class="bant" data-demo-bant role="note">${e(f(T.bant, { ad: i.ad }))}</div>
<header class="ust" data-ust>
  <div class="kap ust__ic">
    <a class="ust__ad" href="${c.href('')}"${ana ? ' aria-current="page"' : ''}>${e(i.ad)}</a>
    <nav class="ust__nav" aria-label="${e(T.menuAnasayfa)}">${menu.map(([h, m]) => `<a href="${c.href(h)}"${aktif(h)}>${e(m)}</a>`).join('')}</nav>
    <div class="ust__sag">
      <details class="dil" data-dil><summary aria-label="${e(`${dil.toUpperCase()} — ${T.dilSecici}`)}"><span>${dil.toUpperCase()}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><div class="dil__liste">${c.diller.map(dilBag).join('')}</div></details>
      ${dugme(c.href('contact/'), T.randevu, 'dg--vurgu ust__randevu')}
      <button type="button" class="ust__menu" aria-haspopup="dialog" aria-controls="cekmece" aria-label="${e(EK[dil].menu)}" aria-expanded="false" data-menu-ac><span>${e(EK[dil].menu)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    </div>
  </div>
</header>
<dialog class="cekmece" id="cekmece" aria-label="${e(T.menuAnasayfa)}" data-cekmece>
  <div class="cekmece__bas"><a class="ust__ad" href="${c.href('')}">${e(i.ad)}</a><button type="button" class="cekmece__kapat" autofocus data-menu-kapat aria-label="${e(T.menuKapat)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div>
  <nav class="cekmece__nav" aria-label="${e(T.menuAnasayfa)}">
    <a href="${c.href('')}">${e(T.menuAnasayfa)}</a>
    <a href="${c.href('treatments/')}">${e(T.menuTedaviler)}</a>
    <div class="cekmece__alt">${TEDAVILER.map((t) => `<a href="${c.href(`treatments/${t.url}/`)}">${e(c.TD[t.k].ad)}</a>`).join('')}</div>
    ${menu.slice(1).map(([h, m]) => `<a href="${c.href(h)}">${e(m)}</a>`).join('')}
  </nav>
  <div class="cekmece__dil" aria-label="${e(T.dilSecici)}" role="group">${c.diller.map(dilBag).join('')}</div>
  <div class="cekmece__dugmeler">${dugme(c.href('contact/'), T.randevu, 'dg--vurgu')}${dugme(c.tel, T.ara, 'dg--cizgi', TEL)}</div>
</dialog>
<main id="icerik">
${govde}
</main>
<footer class="alt koyu">
  <div class="kap alt__izgara">
    <div class="alt__kimlik"><p class="alt__ad">${e(i.ad)}</p>${i.adres ? `<p>${[i.adres.satir1, i.adres.satir2].filter(Boolean).map(e).join('<br>')}</p>` : ''}${i.telefon ? `<p><a href="${c.tel}" dir="ltr">${e(i.telefon.goruntu)}</a></p>` : ''}</div>
    <nav aria-label="${e(T.menuTedaviler)}"><p class="alt__baslik">${e(T.menuTedaviler)}</p><ul>${TEDAVILER.map((t) => `<li><a href="${c.href(`treatments/${t.url}/`)}">${e(c.TD[t.k].ad)}</a></li>`).join('')}</ul></nav>
    <nav aria-label="${e(T.menuAnasayfa)}"><p class="alt__baslik">${e(T.menuKlinik)}</p><ul>${menu.map(([h, m]) => `<li><a href="${c.href(h)}">${e(m)}</a></li>`).join('')}</ul></nav>
    <div><p class="alt__baslik">${e(T.dilSecici)}</p><ul class="alt__dil">${c.diller.map((d) => `<li><a href="${c.href(p, d)}" hreflang="${d}" lang="${d}">${e(MT[d].ui.dilAdi)}</a></li>`).join('')}</ul></div>
  </div>
  <div class="kap alt__not"><span>${e(T.altNot)}</span><span>${e(T.tasarim)}: <a href="https://www.galzura.com/" rel="noopener">Galzura</a></span></div>
</footer>
${cark(c)}
${isik ? isikKutusu(c) : ''}
<script type="application/json" id="veri">${JSON.stringify({ saatler: i.saatler || [], tz: TZ[i.ulke] || null, acik: T.acik, kapali: T.kapali, kadar: T.kadar }).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
}

// --- sayfalar ---
function anaSayfa(c) {
  const { i, T, sayi } = c;
  const hero = c.heroGorsel;
  const galeri = c.galeri;
  const yer = [i.semt, c.sehir].filter(Boolean).join(', ');
  const h1Boy = i.ad.length <= 18 ? 'xl' : i.ad.length <= 32 ? 'l' : 'm';
  const one = ['gulus-tasarimi', 'implant'].map((k) => TEDAVILER.find((t) => t.k === k)).filter((t) => c.S[`${t.k}-once`]);
  const ay = new Intl.DateTimeFormat(LOCALE[c.dil], { month: 'long', year: 'numeric' }).format(new Date(i.kaynak?.cekim || Date.now()));
  const guven = [
    i.puan && [sayi(i.puan, 1), T.puanEtiket],
    i.yorumSayisi && [sayi(i.yorumSayisi), f(T.googleYorum, { n: '' }).replace(/[:：]\s*$/, '').trim()],
    [sayi(TEDAVILER.length), T.menuTedaviler],
    [sayi(c.diller.length), EK[c.dil].dilSayisi],
  ].filter(Boolean);
  const govde = `
<section class="kahraman" aria-labelledby="ad">
  <div class="kap kahraman__ic">
    <div class="kahraman__metin">
      <p class="ust-etiket">${e(f(T.heroUst, { sehir: yer || c.sehir || '' }).replace(/\s·\s*$/, ''))}</p>
      <h1 id="ad" class="h1 h1--${h1Boy}">${e(i.ad)}</h1>
      <p class="kahraman__alt">${e(T.heroAlt)}</p>
      <div class="dugmeler">${dugme(c.href('contact/'), T.randevu, 'dg--vurgu')}${dugme(c.tel, T.ara, 'dg--cizgi', TEL)}</div>
      <p class="kahraman__veri">${i.puan ? `<a href="${e(i.haritaUrl)}" target="_blank" rel="noopener"><span class="yildiz" aria-hidden="true">★</span> <b>${sayi(i.puan, 1)}</b> · ${e(f(T.googleYorum, { n: sayi(i.yorumSayisi || 0) }))}</a>` : ''}${(i.saatler || []).length === 7 ? '<span class="durum" data-durum hidden><i></i><span></span></span>' : ''}</p>
    </div>
    <div class="kahraman__gorsel">${resim(hero, { alt: f(T.fotoAlt, { ad: i.ad }), sizes: '(max-width:900px) 100vw, 46vw', oncelik: true, odak: hero?.odak || '' })}</div>
  </div>
</section>
<section class="guven" aria-label="${e(T.puanEtiket)}"><div class="kap">
  <dl class="guven__liste">${guven.map(([s, et]) => `<div><dt>${e(et)}</dt><dd>${e(s)}</dd></div>`).join('')}</dl>
  ${i.puan ? `<p class="kucuk-not">${e(f(EK[c.dil].kaynak, { t: ay }))}</p>` : ''}
</div></section>
<section class="bolum giris-bolum"><div class="kap"><p class="giris-metin">${e(i.puan && i.yorumSayisi ? f(T.giris, { n: sayi(i.yorumSayisi), ad: i.ad, puan: sayi(i.puan, 1) }) : f(T.girisVerisiz, { ad: i.ad }))}</p></div></section>
<section class="bolum" aria-labelledby="ted-b"><div class="kap">
  ${bolumBas('01', T.menuTedaviler, T.tedavilerBaslik, 'ted-b', T.tedavilerGiris)}
  <div class="kartlar kartlar--on">${TEDAVILER.map((t) => tedaviKarti(c, t)).join('')}</div>
</div></section>
${one.length ? `<section class="bolum bolum--ton" aria-labelledby="ba-b"><div class="kap">
  ${bolumBas('02', T.menuOncesonra, T.oncesonraBaslik, 'ba-b', T.oncesonraGiris)}
  <div class="ba-izgara">${one.map((t) => karsilastir(c, c.S[`${t.k}-once`], c.S[`${t.k}-sonra`], c.TD[t.k].ad)).join('')}</div>
  <p class="kucuk-not">${e(T.temsiliUzun)}</p>
  <p class="bolum__son">${dugme(c.href('before-after/'), T.tumu, 'dg--cizgi', OK)}</p>
</div></section>` : ''}
${galeri.length ? `<section class="bolum" aria-labelledby="klinik-b"><div class="kap">
  ${bolumBas('03', T.menuKlinik, T.klinikBaslik, 'klinik-b', T.klinikGiris)}
</div>
<div class="vitrin-kap">${vitrin(c, galeri)}<div class="kap vitrin__oklar"><button type="button" class="ok-dugme" data-vitrin-yon="-1" aria-label="${e(T.onceki)}">${OK}</button><button type="button" class="ok-dugme" data-vitrin-yon="1" aria-label="${e(T.sonraki)}">${OK}</button>${dugme(c.href('clinic/'), T.klinikSayfaBaslik, 'dg--cizgi', OK)}</div></div>
</section>` : ''}
${yorumlar(c, 3)}
<section class="bolum koyu uluslar" aria-labelledby="ul-b"><div class="kap uluslar__ic">
  <div>${bolumBas('04', T.menuUluslararasi, T.uluslararasiKisa, 'ul-b', T.uluslararasiKisaGiris)}${dugme(c.href('international-patients/'), T.menuUluslararasi, 'dg--acik', OK)}</div>
  <ol class="uluslar__adim">${c.U.adimlar.slice(0, 4).map((a, k) => `<li><span>${String(k + 1).padStart(2, '0')}</span><b>${e(a.baslik)}</b></li>`).join('')}</ol>
</div></section>
${ziyaretBolumu(c, '05')}
${cagri(c)}`;
  const adresLd = i.adres ? { '@type': 'PostalAddress', streetAddress: i.adres.satir1, addressLocality: [i.adres.satir2, c.sehir].filter(Boolean).join(', '), addressCountry: i.ulke } : undefined;
  const gunAd = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const dentist = {
    '@context': 'https://schema.org', '@type': 'Dentist', name: i.ad, url: SITE + c.href(''), telephone: i.telefon?.e164, address: adresLd,
    geo: i.koordinat ? { '@type': 'GeoCoordinates', latitude: i.koordinat.lat, longitude: i.koordinat.lng } : undefined,
    hasMap: i.haritaUrl, image: hero ? SITE + enBuyuk(hero) : undefined,
    openingHoursSpecification: (i.saatler || []).flatMap((g) => (g.araliklar || []).map(([a, b]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: gunAd[g.gun - 1], opens: a, closes: b }))),
    aggregateRating: i.puan && i.yorumSayisi ? { '@type': 'AggregateRating', ratingValue: i.puan, reviewCount: i.yorumSayisi } : undefined,
    availableLanguage: c.diller,
  };
  return { p: '', ana: true, isik: galeri.length > 0, baslik: `${i.ad} — ${T.tur}${c.sehir ? `, ${c.sehir}` : ''}`, aciklama: f(T.aciklama, { ad: i.ad, sehir: c.sehir ? `, ${c.sehir}` : '' }), govde, jsonld: [dentist] };
}

function tedavilerSayfasi(c) {
  const { T, i } = c;
  const k = kirinti(c, [[T.menuTedaviler, c.href('treatments/')]]);
  const grupAd = { estetik: T.grupEstetik, restoratif: T.grupRestoratif, ortodonti: T.grupOrtodonti, cocuk: T.grupCocuk };
  const govde = `
<section class="sayfa-bas"><div class="kap sayfa-bas__ic">
  <div>${k.html}<h1 class="h1 h1--s">${e(T.tedavilerSayfaBaslik)}</h1><p class="sayfa-bas__giris">${e(T.tedavilerSayfaGiris)}</p><p class="kucuk-not">${e(T.fiyatNotu)}</p></div>
  ${c.S.bakim ? `<div class="sayfa-bas__gorsel">${resim(c.S.bakim, { alt: T.tedavilerBaslik, sizes: '(max-width:900px) 100vw, 40vw', oncelik: true, odak: '60% 30%' })}</div>` : ''}
</div></section>
${GRUPLAR.map((g, n) => {
  const liste = TEDAVILER.filter((t) => t.grup === g);
  return liste.length ? `<section class="bolum bolum--sik" aria-labelledby="g-${g}"><div class="kap">
  <div class="grup-bas"><span>${String(n + 1).padStart(2, '0')}</span><h2 class="h3" id="g-${g}">${e(grupAd[g])}</h2></div>
  <div class="kartlar">${liste.map((t) => tedaviKarti(c, t)).join('')}</div>
</div></section>` : '';
}).join('')}
${cagri(c)}`;
  return { p: 'treatments/', baslik: `${T.tedavilerSayfaBaslik} — ${i.ad}`, aciklama: T.tedavilerSayfaGiris.slice(0, 300), govde, jsonld: [k.ld], og: c.S.bakim };
}

function tedaviSayfasi(c, t) {
  const { T, i } = c;
  const TD = c.TD[t.k];
  const k = kirinti(c, [[T.menuTedaviler, c.href('treatments/')], [TD.ad, c.href(`treatments/${t.url}/`)]]);
  const grupAd = { estetik: T.grupEstetik, restoratif: T.grupRestoratif, ortodonti: T.grupOrtodonti, cocuk: T.grupCocuk }[t.grup];
  const gorsel = c.S[`${t.k}-once`] ? karsilastir(c, c.S[`${t.k}-once`], c.S[`${t.k}-sonra`], TD.ad, true)
    : c.S[`${t.k}-tek`] ? `<figure class="tek">${resim(c.S[`${t.k}-tek`], { alt: TD.gorselAlt, sizes: '(max-width:900px) 100vw, 50vw', oncelik: true })}<figcaption><span>${e(TD.ad)}</span><span class="temsili">${e(T.temsili)}</span></figcaption></figure>`
      : yerTutucu(c, TD.ad);
  const icindekiler = [['nedir', f(T.nedirBaslik, { tedavi: TD.ad })], ['kimler', T.kimlerBaslik], ['surec', T.surecBaslik], ['sure', T.sureBaslik], ['sonrasi', T.sonrasiBaslik], ['sss', T.sssBaslik]];
  const ozet = [[T.seansEtiket, TD.seans], [T.toplamEtiket, TD.toplam], [T.anesteziEtiket, TD.anestezi], [T.isBasiEtiket, TD.isBasi]];
  const ikinci = c.S[`${t.k}-once-2`] ? karsilastir(c, c.S[`${t.k}-once-2`], c.S[`${t.k}-sonra-2`], TD.ad) : '';
  const govde = `
<section class="sayfa-bas sayfa-bas--tedavi"><div class="kap sayfa-bas__ic">
  <div>${k.html}<p class="ust-etiket">${e(grupAd)}</p><h1 class="h1 h1--s">${e(TD.baslik)}</h1><p class="sayfa-bas__giris">${e(TD.giris)}</p><div class="dugmeler">${dugme(c.href('contact/'), T.randevu, 'dg--vurgu')}${dugme(c.tel, T.ara, 'dg--cizgi', TEL)}</div></div>
  <div class="sayfa-bas__gorsel">${gorsel}</div>
</div></section>
<section class="ozet-serit" aria-label="${e(T.sureBaslik)}"><div class="kap"><dl>${ozet.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl></div></section>
<div class="kap tedavi">
  <nav class="tedavi__yan" aria-label="${e(TD.ad)}"><ol>${icindekiler.map(([id, ad]) => `<li><a href="#${id}">${e(ad)}</a></li>`).join('')}</ol><div class="yan-kart"><p>${e(T.fiyatNotu)}</p>${dugme(c.href('contact/'), T.randevu, 'dg--vurgu')}</div></nav>
  <div class="tedavi__icerik">
    <section aria-labelledby="nedir" class="t-bolum"><h2 class="h2" id="nedir">${e(f(T.nedirBaslik, { tedavi: TD.ad }))}</h2>${TD.nedir.map((x) => `<p>${e(x)}</p>`).join('')}</section>
    <section aria-labelledby="kimler" class="t-bolum"><h2 class="h2" id="kimler">${e(T.kimlerBaslik)}</h2>
      <div class="iki-liste"><div><h3 class="h4">${e(T.kimlerUygun)}</h3><ul class="isaretli">${TD.uygun.map((x) => `<li>${TIK}<span>${e(x)}</span></li>`).join('')}</ul></div>
      <div><h3 class="h4">${e(T.kimlerDikkat)}</h3><ul class="isaretli isaretli--dikkat">${TD.dikkat.map((x) => `<li>${UYARI}<span>${e(x)}</span></li>`).join('')}</ul></div></div></section>
    <section aria-labelledby="surec" class="t-bolum"><h2 class="h2" id="surec">${e(T.surecBaslik)}</h2>
      <ol class="zaman">${TD.adimlar.map((a, n) => `<li><span class="zaman__no">${String(n + 1).padStart(2, '0')}</span><div><p class="zaman__ust">${e(a.zaman)}</p><h3 class="h4">${e(a.baslik)}</h3><p>${e(a.metin)}</p></div></li>`).join('')}</ol></section>
    <section aria-labelledby="sure" class="t-bolum"><h2 class="h2" id="sure">${e(T.sureBaslik)}</h2>
      <dl class="sure-tablo">${ozet.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>
      <div class="not-kutu"><p class="not-kutu__bas">${e(T.seyahatEtiket)}</p><p>${e(TD.seyahat)}</p><p>${dugme(c.href('international-patients/'), T.menuUluslararasi, 'bag', OK)}</p></div>
      <p class="kucuk-not">${e(T.planNotu)} ${e(T.fiyatNotu)}</p></section>
    ${ikinci ? `<section aria-label="${e(T.oncesonraBaslik)}" class="t-bolum"><h2 class="h2">${e(T.oncesonraBaslik)}</h2>${ikinci}<p class="kucuk-not">${e(T.temsiliUzun)}</p></section>` : ''}
    <section aria-labelledby="sonrasi" class="t-bolum"><h2 class="h2" id="sonrasi">${e(T.sonrasiBaslik)}</h2><ul class="isaretli">${TD.sonrasi.map((x) => `<li>${TIK}<span>${e(x)}</span></li>`).join('')}</ul></section>
    <section aria-labelledby="sss" class="t-bolum"><h2 class="h2" id="sss">${e(T.sssBaslik)}</h2>${sss(c, TD.sss)}</section>
  </div>
</div>
<section class="bolum bolum--ton" aria-labelledby="ilgili-b"><div class="kap">
  <h2 class="h2" id="ilgili-b">${e(T.ilgiliBaslik)}</h2>
  <div class="kartlar kartlar--uc">${ILGILI[t.k].map((x) => tedaviKarti(c, TEDAVILER.find((y) => y.k === x))).join('')}</div>
</div></section>
${cagri(c)}`;
  const og = c.S[`${t.k}-sonra`] || c.S[`${t.k}-tek`] || null;
  return { p: `treatments/${t.url}/`, baslik: `${TD.baslik} — ${i.ad}`, aciklama: TD.ozet, govde, jsonld: [sssLd(TD.sss), k.ld], og };
}

function onceSonraSayfasi(c) {
  const { T, i } = c;
  const k = kirinti(c, [[T.menuOncesonra, c.href('before-after/')]]);
  const ciftler = TEDAVILER.flatMap((t) => [c.S[`${t.k}-once`] && [t, ''], c.S[`${t.k}-once-2`] && [t, '-2']].filter(Boolean));
  const vaka = c.vaka;
  const govde = `
<section class="sayfa-bas sayfa-bas--dar"><div class="kap">
  ${k.html}<h1 class="h1 h1--s">${e(T.oncesonraSayfaBaslik)}</h1><p class="sayfa-bas__giris">${e(T.oncesonraGiris)}</p>
  <p class="temsili-uyari">${UYARI}<span>${e(T.temsiliUzun)}</span></p>
</div></section>
<section class="bolum bolum--sik"><div class="kap">
  <div class="ba-izgara">${ciftler.map(([t, s]) => `<div class="ba-oge">${karsilastir(c, c.S[`${t.k}-once${s}`], c.S[`${t.k}-sonra${s}`], c.TD[t.k].ad)}<a class="bag" href="${c.href(`treatments/${t.url}/`)}">${e(c.TD[t.k].ad)} ${OK}</a></div>`).join('')}</div>
</div></section>
${vaka.length ? `<section class="bolum bolum--ton" aria-labelledby="vaka-b"><div class="kap">
  ${bolumBas('', i.ad, EK[c.dil].vakaBaslik, 'vaka-b', EK[c.dil].vakaNot)}
  ${vitrin(c, vaka.map((g) => ({ ...g, tur: 'diger' })), { izgara: true, sinif: 'galeri--vaka' })}
</div></section>` : ''}
${cagri(c)}`;
  return { p: 'before-after/', isik: vaka.length > 0, baslik: `${T.oncesonraSayfaBaslik} — ${i.ad}`, aciklama: T.oncesonraGiris.slice(0, 300), govde, jsonld: [k.ld], og: c.S['gulus-tasarimi-sonra'] };
}

function klinikSayfasi(c) {
  const { T, i } = c;
  const k = kirinti(c, [[T.klinikSayfaBaslik, c.href('clinic/')]]);
  // Sıra: dış cephe → karşılama → klinikten → muayene → ekipman → ekip (kahraman fotoğrafı da yerine oturur)
  const SIRA = ['dis', 'resepsiyon', 'diger', 'muayene', 'ekipman', 'ekip'];
  const hepsi = [c.heroGorsel && c.fotolarHero ? { ...c.heroGorsel, tur: c.heroGorsel.tur || 'diger' } : null, ...c.galeri].filter(Boolean)
    .map((g, k) => [g, k]).sort(([a, i], [b, j]) => (SIRA.indexOf(a.tur) - SIRA.indexOf(b.tur)) || i - j).map(([g]) => g);
  const govde = `
<section class="sayfa-bas sayfa-bas--dar"><div class="kap">
  ${k.html}<h1 class="h1 h1--s">${e(T.klinikSayfaBaslik)}</h1><p class="sayfa-bas__giris">${e(T.klinikSayfaGiris)}</p>
</div></section>
${hepsi.length ? `<section class="bolum bolum--sik" aria-label="${e(T.klinikBaslik)}"><div class="kap">${vitrin(c, hepsi, { izgara: true })}</div></section>` : ''}
<section class="bolum bolum--ton" aria-labelledby="ilk-b"><div class="kap">
  ${bolumBas('', T.klinikSayfaBaslik, c.IZ.baslik, 'ilk-b')}
  <ol class="adim-izgara">${c.IZ.adimlar.map((a, n) => `<li><span class="adim-no">${String(n + 1).padStart(2, '0')}</span><h3 class="h4">${e(a.baslik)}</h3><p>${e(a.metin)}</p></li>`).join('')}</ol>
</div></section>
${yorumlar(c, 6)}
${ziyaretBolumu(c)}
${cagri(c)}`;
  return { p: 'clinic/', isik: hepsi.length > 0, baslik: `${T.klinikSayfaBaslik} — ${i.ad}`, aciklama: T.klinikSayfaGiris.slice(0, 300), govde, jsonld: [k.ld] };
}

function uluslararasiSayfasi(c) {
  const { T, i, U } = c;
  const k = kirinti(c, [[T.menuUluslararasi, c.href('international-patients/')]]);
  const govde = `
<section class="sayfa-bas sayfa-bas--dar"><div class="kap">
  ${k.html}<h1 class="h1 h1--s">${e(U.baslik)}</h1><p class="sayfa-bas__giris">${e(U.giris)}</p>
</div></section>
<section class="bolum bolum--sik" aria-labelledby="ul-adim"><div class="kap dar">
  <h2 class="h2" id="ul-adim">${e(T.surecBaslik)}</h2>
  <ol class="zaman">${U.adimlar.map((a, n) => `<li><span class="zaman__no">${String(n + 1).padStart(2, '0')}</span><div><h3 class="h4">${e(a.baslik)}</h3><p>${e(a.metin)}</p></div></li>`).join('')}</ol>
</div></section>
<section class="bolum bolum--ton" aria-labelledby="ul-sure"><div class="kap dar">
  <h2 class="h2" id="ul-sure">${e(U.sureBaslik)}</h2>
  <table class="kalis"><tbody>${U.sureler.map((s) => { const t = TEDAVILER.find((x) => x.k === s.tedavi); return t ? `<tr><th scope="row"><a href="${c.href(`treatments/${t.url}/`)}">${e(c.TD[t.k].ad)}</a></th><td>${e(s.metin)}</td></tr>` : ''; }).join('')}</tbody></table>
  <div class="not-kutu"><p class="not-kutu__bas">${e(U.tekSeyahatBaslik)}</p><p>${e(U.tekSeyahat)}</p></div>
  <p class="temsili-uyari">${UYARI}<span>${e(U.uyari)}</span></p>
</div></section>
<section class="bolum" aria-labelledby="ul-sor"><div class="kap dar">
  <h2 class="h2" id="ul-sor">${e(U.hizmetlerBaslik)}</h2>
  <ul class="isaretli isaretli--soru">${U.hizmetler.map((x) => `<li>${TIK}<span>${e(x)}</span></li>`).join('')}</ul>
</div></section>
<section class="bolum bolum--ton" aria-labelledby="ul-sss"><div class="kap dar">
  <h2 class="h2" id="ul-sss">${e(T.sssBaslik)}</h2>${sss(c, U.sss)}
</div></section>
${cagri(c)}`;
  return { p: 'international-patients/', baslik: `${U.baslik} — ${i.ad}`, aciklama: U.giris.slice(0, 300), govde, jsonld: [sssLd(U.sss), k.ld] };
}

function iletisimSayfasi(c) {
  const { T, i } = c;
  const k = kirinti(c, [[T.iletisimSayfaBaslik, c.href('contact/')]]);
  const kanallar = [
    c.tel && [T.ara, T.tekerAraEylem, c.tel, TEL, i.telefon.goruntu],
    c.wa && [T.whatsapp, T.tekerWaEylem, c.wa, DIS, ''],
    i.instagram && [T.instagram, T.tekerIgEylem, i.instagram, DIS, ''],
    i.haritaUrl && [T.yol, T.tekerYolEylem, i.haritaUrl, DIS, ''],
  ].filter(Boolean);
  const govde = `
<section class="sayfa-bas sayfa-bas--dar"><div class="kap">
  ${k.html}<h1 class="h1 h1--s">${e(T.iletisimSayfaBaslik)}</h1><p class="sayfa-bas__giris">${e(T.iletisimGiris)}</p>
</div></section>
<section class="bolum bolum--sik" aria-label="${e(T.tekerBaslik)}"><div class="kap">
  <ul class="kanal" role="list">${kanallar.map(([ad, eylem, h, ik, alt]) => `<li><a href="${e(h)}"${h.startsWith('tel:') ? '' : ' target="_blank" rel="noopener"'}><span class="kanal__ad">${e(ad)}</span>${alt ? `<span class="kanal__deger" dir="ltr">${e(alt)}</span>` : ''}<span class="kanal__eylem">${e(eylem)} ${ik}</span></a></li>`).join('')}</ul>
</div></section>
<section class="bolum bolum--ton" aria-labelledby="nasil-b"><div class="kap">
  <h2 class="h2" id="nasil-b">${e(T.randevuNasil)}</h2>
  <ol class="adim-izgara adim-izgara--uc">${[T.randevuAdim1, T.randevuAdim2, T.randevuAdim3].map((a, n) => `<li><span class="adim-no">${String(n + 1).padStart(2, '0')}</span><p>${e(a)}</p></li>`).join('')}</ol>
  <p class="kucuk-not">${e(T.fiyatNotu)}</p>
</div></section>
${ziyaretBolumu(c)}`;
  return { p: 'contact/', baslik: `${T.iletisimSayfaBaslik} — ${i.ad}`, aciklama: T.iletisimGiris.slice(0, 300), govde, jsonld: [k.ld] };
}

export function sayfalar(ham, v) {
  // Görünen ad: Google'daki ' | Veneers | ...' eklerini at; yorumlardaki <br> artığını temizle
  ham = JSON.parse(JSON.stringify(ham).normalize('NFC')); // ayrışık (NFD) harf işaretleri tek glif olsun
  const ad = ham.ad.split(/\s+\|\s+/)[0].trim() || ham.ad;
  const yorum = (ham.yorumlar || []).map((y) => ({ ...y, metin: String(y.metin).replace(/<br\s*\/?>/gi, ' ').replace(/\s+/g, ' ').trim() })).filter((y) => y.metin);
  const i = { ...ham, ad, yorumlar: yorum, semt: yerlilestir(ham.semt, ham.dil), adres: ham.adres && { satir1: yerlilestir(ham.adres.satir1, ham.dil), satir2: yerlilestir(ham.adres.satir2, ham.dil) } };
  const fotolar = v.fotolar || [];
  const heroF = fotolar.find((x) => x.rol === 'hero') || null;
  const ortak = {
    i, css: v.css, js: v.js, S: v.sablon || {},
    tel: i.telefon?.e164 ? `tel:${i.telefon.e164}` : null,
    wa: i.whatsapp ? `https://wa.me/${String(i.whatsapp).replace(/\D/g, '')}` : null,
    diller: diller(TUM.includes(i.dil) ? i.dil : 'en'),
    heroGorsel: heroF || (v.sablon || {}).bakim || null,
    fotolarHero: !!heroF,
    galeri: fotolar.filter((x) => x.rol === 'galeri'),
    vaka: fotolar.filter((x) => x.rol === 'vaka'),
  };
  const cikti = [];
  for (const dil of ortak.diller) {
    const m = MT[dil];
    const c = {
      ...ortak, dil, rtl: dil === 'ar', T: ortak.wa ? m.ui : { ...m.ui, ...WASIZ[dil] }, TD: m.tedaviler, U: m.uluslararasi, IZ: m.ilkZiyaret,
      sehir: (SEHIR[yerlilestir(i.sehir, i.dil)] || SEHIR[i.sehir] || {})[dil] || yerlilestir(i.sehir, i.dil) || '',
      sayi: (n, k = 0) => new Intl.NumberFormat(LOCALE[dil], { minimumFractionDigits: k, maximumFractionDigits: k }).format(n),
      href: (p, d = dil) => `/${i.slug}/${d === i.dil ? '' : d + '/'}${p}`,
    };
    const onek = dil === i.dil ? '' : dil + '/';
    for (const s of [anaSayfa(c), tedavilerSayfasi(c), ...TEDAVILER.map((t) => tedaviSayfasi(c, t)), onceSonraSayfasi(c), klinikSayfasi(c), uluslararasiSayfasi(c), iletisimSayfasi(c)]) {
      cikti.push({ yol: onek + s.p, html: kabuk(c, s) });
    }
  }
  return cikti;
}

export function kaldirildi(i) {
  const T = (MT[i.dil] || MT.en).ui;
  return `<!doctype html><html lang="${e(i.dil)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="generator" content="galzura-v2"><title>${e(T.kaldirildi)}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:500 18px/1.5 system-ui,sans-serif;background:#F5F2EC;color:#121716}</style></head><body><p>${e(T.kaldirildi)}</p></body></html>\n`;
}
