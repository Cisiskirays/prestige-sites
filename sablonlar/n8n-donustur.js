// URETILDI: sablonlar/n8n-kod.mjs — elle degistirme, kaynak sablonlar/donustur.js + turler.json
const TURLER = [{"tur":"dis-klinigi","no":1,"hazir":true,"desen":"di(s|ş) (klini|hekim|polikli)|a(ğ|g)(ı|i)z ve di(s|ş)|ortodont|endodont|periodont|implant|zahnarzt|zahnklinik|kieferorthop|zahnmedizin|dentist|dental|orthodont|odontolog"},{"tur":"oto-galeri","no":2,"hazir":false,"desen":"oto galeri|otomobil bayi|araba bayi|ikinci el (ara(ç|c)|oto)|autohaus|autohändler|gebrauchtwagen|car dealer|used car"},{"tur":"emlak-ofisi","no":3,"hazir":false,"desen":"emlak|gayrimenkul|immobilien|makler|real estate"},{"tur":"muteahhit-insaat","no":4,"hazir":false,"desen":"müteahhit|muteahhit|inşaat|insaat|yapı (firma|şirket)|bauunternehm|baumeister|baufirma|bauträger|construction|general contractor|builder"},{"tur":"estetik-guzellik","no":5,"hazir":false,"desen":"estetik|güzellik|guzellik|cilt bakım|lazer epilasyon|plastik cerrah|kosmetik|schönheit|ästhetik|beauty|aesthetic|medical spa|skin care|cosmetic surgeon|plastic surgeon"},{"tur":"avukatlik","no":6,"hazir":false,"desen":"avukat|hukuk bürosu|hukuk burosu|rechtsanwalt|anwalt|kanzlei|law firm|lawyer|attorney"},{"tur":"restoran","no":7,"hazir":false,"desen":"restoran|lokanta|steakhouse|fine dining|restaurant|bistro|brasserie"},{"tur":"butik-otel","no":8,"hazir":false,"desen":"otel|pansiyon|hotel|boutique hotel|gasthof|inn\\b|resort"},{"tur":"kuyumcu","no":9,"hazir":false,"desen":"kuyumcu|mücevher|mucevher|pırlanta|juwelier|schmuck|jewel"},{"tur":"mimarlik","no":10,"hazir":false,"desen":"mimar|iç mimar|ic mimar|architekt|innenarchitekt|architect|interior design"}];
// Apify compass/crawler-google-places ogesi -> isletmeler/<slug>.json (sozlesme: sablonlar/SOZLESME.md).
// Ayni kod n8n "Donustur" Code node'unda calisir (sablonlar/n8n-kod.mjs ile uretilir). Uydurma alan yok: veri yoksa null/[] doner.

const DIL_ULKE = { TR: 'tr', AT: 'de', DE: 'de', CH: 'de' };

const HIZMET_DESEN = {
  implant: /implant/i,
  kanal: /kanal tedavi|kanal ted|endodont|wurzelbehandl|wurzelkanal|root canal/i,
  ortodonti: /ortodont|diş teli|dis teli|şeffaf plak|seffaf plak|invisalign|kieferorthop|zahnspange|aligner|orthodont|braces/i,
  estetik: /lamina|veneer|zirkon|gülüş tasarım|gulus tasarim|smile design|ästhetisch|kosmetische zahn|cosmetic dent|kozmetik diş|estetik diş/i,
  beyazlatma: /beyazlat|bleaching|zahnaufhell|whitening/i,
  cocuk: /pedodont|çocuk diş|cocuk dis|kinderzahn|kinderzahnarzt|pediatric dent|paediatric|children's dent|kids dent/i,
  cerrahi: /yirmilik|20 ?lik|diş çek|dis cek|cerrah|kieferchirurg|oralchirurg|weisheitszahn|extraction|wisdom tooth|oral surg/i,
  periodonti: /diş eti|dis eti|periodont|parodont|zahnfleisch|gum disease|gum treatment/i,
  protez: /protez|köprü|kopru|\bkron|prothes|krone|brücke|crown|bridge|denture/i,
  profilaksi: /diş taşı|dis tasi|diş temizli|dis temizli|prophylax|mundhygiene|zahnreinigung|teeth cleaning|dental cleaning|hygienist/i,
};

const GUNLER = {
  pazartesi: 1, salı: 2, sali: 2, çarşamba: 3, carsamba: 3, perşembe: 4, persembe: 4, cuma: 5, cumartesi: 6, pazar: 7,
  monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6, sunday: 7,
  montag: 1, dienstag: 2, mittwoch: 3, donnerstag: 4, freitag: 5, samstag: 6, sonntag: 7,
};

function slugYap(ad) {
  const s = String(ad || '')
    .replace(/ı/g, 'i').replace(/İ/g, 'i').replace(/ß/g, 'ss')
    .normalize('NFD').replace(/\p{M}/gu, '')
    .toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (s.length <= 60) return s;
  return s.slice(0, 60).replace(/-[^-]*$/, '');
}

function turBul(item, turler) {
  const metin = [item.categoryName, ...(item.categories || [])].filter(Boolean).join(' | ').toLowerCase();
  for (const t of turler) if (new RegExp(t.desen, 'i').test(metin)) return t;
  return null;
}

function yazarKisalt(ad) {
  const p = String(ad || '').trim().split(/\s+/).filter((x) => /\p{L}/u.test(x));
  if (!p.length) return null;
  const buyuk = (x) => x.charAt(0).toLocaleUpperCase() + x.slice(1);
  return p.length === 1 ? buyuk(p[0]) : `${buyuk(p[0])} ${p[p.length - 1].charAt(0).toLocaleUpperCase()}.`;
}

function saatCoz(openingHours) {
  if (!Array.isArray(openingHours) || !openingHours.length) return [];
  const out = [];
  for (const o of openingHours) {
    const gun = GUNLER[String(o.day || '').toLocaleLowerCase('tr').trim()];
    if (!gun) return []; // bilinmeyen gun adi: tabloyu hic gosterme (yanlis tablo gostermekten iyi)
    const h = String(o.hours || '');
    if (/24 saat|24 hours|24 stunden/i.test(h)) { out.push({ gun, tumGun: true, araliklar: [] }); continue; }
    const araliklar = [...h.matchAll(/(\d{1,2})[:.](\d{2})\s*(?:to|–|-|—|bis)\s*(\d{1,2})[:.](\d{2})/g)]
      .map((m) => [`${m[1].padStart(2, '0')}:${m[2]}`, `${m[3].padStart(2, '0')}:${m[4]}`]);
    if (!araliklar.length && !/kapal|closed|geschlossen/i.test(h)) return [];
    out.push({ gun, araliklar });
  }
  return out.sort((a, b) => a.gun - b.gun);
}

function yorumSec(reviews, dil) {
  const aday = (reviews || [])
    .filter((r) => (r.stars || 0) >= 4 && r.text && String(r.originalLanguage || '').slice(0, 2) === dil)
    .map((r) => ({ ...r, text: String(r.text).replace(/\(Translated by Google\)[\s\S]*$/i, '').replace(/<br\s*\/?>/gi, ' ').replace(/\s+/g, ' ').trim() }))
    .filter((r) => r.text.length >= 60 && r.text.length <= 700 && yazarKisalt(r.name));
  aday.sort((a, b) => (b.stars - a.stars) || (Math.min(b.likesCount || 0, 20) - Math.min(a.likesCount || 0, 20)) || (Math.abs(a.text.length - 260) - Math.abs(b.text.length - 260)));
  return aday.slice(0, 6).map((r) => ({
    yazar: yazarKisalt(r.name), puan: r.stars, metin: r.text,
    tarih: r.publishedAtDate ? String(r.publishedAtDate).slice(0, 10) : null,
  }));
}

function hizmetBul(item) {
  const kat = [item.categoryName, ...(item.categories || [])].filter(Boolean).join(' | ');
  const yorumlar = (item.reviews || []).map((r) => `${r.text || ''} ${r.textTranslated || ''}`);
  const out = [];
  for (const [k, re] of Object.entries(HIZMET_DESEN)) {
    const kategoride = re.test(kat);
    const yorumda = yorumlar.filter((t) => re.test(t)).length;
    if (kategoride || yorumda) out.push({ anahtar: k, kanit: kategoride ? 'kategori' : `${yorumda} yorum`, agirlik: (kategoride ? 100 : 0) + yorumda });
  }
  return out.sort((a, b) => b.agirlik - a.agirlik).slice(0, 6).map(({ anahtar, kanit }) => ({ anahtar, kanit }));
}

function fotoSec(item) {
  const ham = [...(item.imageUrls || []), item.imageUrl].filter((u) => typeof u === 'string' && /^https:\/\/[a-z0-9.-]*googleusercontent\.com\//.test(u));
  const tek = [...new Set(ham.map((u) => (/=[^/]*$/.test(u) ? u.replace(/=[^/]*$/, '=s2400') : `${u}=s2400`)))];
  return tek.slice(0, 12).map((url) => ({ url }));
}

function donustur(item, { turler, girdiUrl, simdi }) {
  if (!item || !item.title) return { durum: 'veri-yok', mesaj: 'Apify bos sonuc dondu' };
  const tur = turBul(item, turler);
  if (!tur) return { durum: 'desteklenmiyor', mesaj: `Kategori 10 ture eslesmedi: ${item.categoryName || '-'}`, ad: item.title };
  if (!tur.hazir) return { durum: 'desteklenmiyor', mesaj: `Tur "${tur.tur}" icin sablon henuz yok`, ad: item.title, tur: tur.tur };
  if (item.permanentlyClosed) return { durum: 'desteklenmiyor', mesaj: 'Isletme kalici olarak kapali', ad: item.title };
  const ulke = item.countryCode || null;
  const dil = DIL_ULKE[ulke] || 'en';
  const site = typeof item.website === 'string' && /^https?:\/\//.test(item.website) ? item.website : null;
  const wa = site && /wa\.me\/|api\.whatsapp\.com/.test(site) ? (site.match(/(\d{8,15})/) || [])[1] || null : null;
  const loc = item.location && typeof item.location.lat === 'number' ? { lat: item.location.lat, lng: item.location.lng } : null;
  const sehir = ulke === 'TR' ? (item.state || item.city || null) : (item.city || null);
  const satir2 = [item.postalCode, ulke === 'TR' && item.state && item.city && item.state !== item.city ? `${item.city}/${item.state}` : item.city].filter(Boolean).join(' ');
  const dag = item.reviewsDistribution || null;
  return {
    durum: 'tamam',
    isletme: {
      surum: 1,
      yayinda: true,
      slug: slugYap(item.title),
      tur: tur.tur,
      dil,
      ad: item.title.trim(),
      kategori: item.categoryName || null,
      ulke,
      sehir,
      semt: ulke === 'TR' ? (item.city && item.city !== sehir ? item.city : null) : (item.neighborhood || null),
      adres: item.street || satir2 ? { satir1: item.street || null, satir2: satir2 || null } : null,
      koordinat: loc,
      telefon: item.phoneUnformatted ? { goruntu: item.phone || item.phoneUnformatted, e164: item.phoneUnformatted.replace(/[^\d+]/g, '') } : null,
      whatsapp: wa,
      web: wa ? null : site,
      saatler: saatCoz(item.openingHours),
      puan: typeof item.totalScore === 'number' ? item.totalScore : null,
      yorumSayisi: typeof item.reviewsCount === 'number' ? item.reviewsCount : null,
      puanDagilimi: dag ? { 5: dag.fiveStar || 0, 4: dag.fourStar || 0, 3: dag.threeStar || 0, 2: dag.twoStar || 0, 1: dag.oneStar || 0 } : null,
      yorumlar: yorumSec(item.reviews, dil),
      fotograflar: fotoSec(item),
      hizmetler: hizmetBul(item),
      haritaUrl: item.url || (item.placeId ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title)}&query_place_id=${item.placeId}` : null),
      placeId: item.placeId || null,
      kaynak: { girdi: girdiUrl || null, cekim: item.scrapedAt || simdi || null },
    },
  };
}


const item = $input.first().json;
const girdiUrl = $('Girdi').first().json.url;
return [{ json: donustur(Array.isArray(item) ? item[0] : item, { turler: TURLER, girdiUrl, simdi: new Date().toISOString() }) }];
