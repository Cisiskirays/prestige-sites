// Galzura v2 derleyici (Vercel derlemesi: `node sablonlar/derle.mjs`, çıktı `cikti/`).
// 1) Depodaki statik her şeyi (eski demolar dahil, DOKUNMADAN) cikti/'ya kopyalar.
// 2) isletmeler/*.json -> cikti/<slug>/index.html + cikti/<slug>/g/*.webp (sharp; node_modules/.cache'te önbellekli).
// Tek işletmenin hatası derlemeyi durdurmaz: o sayfa üretilmez, öteki demolar yayında kalır.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import * as esbuild from 'esbuild';

const SAB = path.dirname(fileURLToPath(import.meta.url));
const KOK = path.resolve(SAB, '..');
const CIKTI = path.join(KOK, 'cikti');
const ONBELLEK = path.join(KOK, 'node_modules', '.cache', 'galzura-v2');
const HARIC = new Set(['.git', '.github', 'node_modules', 'sablonlar', 'isletmeler', 'cikti', '.vercel', 'package.json', 'package-lock.json', 'vercel.json', '.gitignore', '.vercelignore']);
const yalniz = process.argv.slice(2); // yerel deneme: yalnız verilen slug'lar
const t0 = Date.now();

fs.mkdirSync(CIKTI, { recursive: true });
fs.mkdirSync(ONBELLEK, { recursive: true });

// 1) statik kopya
for (const ad of fs.readdirSync(KOK)) {
  if (HARIC.has(ad)) continue;
  fs.cpSync(path.join(KOK, ad), path.join(CIKTI, ad), { recursive: true, force: true });
}

// 2) ortak varlıklar: yazı tipi + tür başına JS demeti (içerik özetli ad) + satır içi CSS
const ORTAK = path.join(CIKTI, '_v2', 'ortak');
fs.mkdirSync(ORTAK, { recursive: true });
const font = path.join(KOK, 'node_modules', '@fontsource-variable', 'host-grotesk', 'files');
fs.copyFileSync(path.join(font, 'host-grotesk-latin-wght-normal.woff2'), path.join(ORTAK, 'host-grotesk-latin.woff2'));
fs.copyFileSync(path.join(font, 'host-grotesk-latin-ext-wght-normal.woff2'), path.join(ORTAK, 'host-grotesk-latin-ext.woff2'));

const varlik = {};
async function turVarligi(tur) {
  if (varlik[tur]) return varlik[tur];
  const dir = path.join(SAB, tur);
  const js = await esbuild.build({ entryPoints: [path.join(dir, 'istemci.js')], bundle: true, minify: true, format: 'esm', target: 'es2020', write: false, legalComments: 'none' });
  const kod = js.outputFiles[0].contents;
  const ad = `${tur}.${createHash('sha1').update(kod).digest('hex').slice(0, 10)}.js`;
  fs.writeFileSync(path.join(CIKTI, '_v2', ad), kod);
  const css = (await esbuild.transform(fs.readFileSync(path.join(dir, 'stil.css'), 'utf8'), { loader: 'css', minify: true })).code;
  const { sayfa, kaldirildi } = await import(path.join(dir, 'sayfa.mjs').replace(/\\/g, '/').replace(/^([A-Z]):/, 'file:///$1:'));
  return (varlik[tur] = { js: '/_v2/' + ad, css, sayfa, kaldirildi, dir });
}

// --- görsel işleme ---
const ozet = (s) => createHash('sha1').update(s).digest('hex').slice(0, 16);
async function indir(url) {
  const dosya = path.join(ONBELLEK, ozet(url) + '.orj');
  if (fs.existsSync(dosya)) return fs.readFileSync(dosya);
  const r = await fetch(url, { signal: AbortSignal.timeout(25000), headers: { 'user-agent': 'Mozilla/5.0 galzura-v2' } });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const b = Buffer.from(await r.arrayBuffer());
  fs.writeFileSync(dosya, b);
  return b;
}
async function onbellekli(anahtar, uret) {
  const dosya = path.join(ONBELLEK, ozet(anahtar) + '.webp');
  if (fs.existsSync(dosya)) return fs.readFileSync(dosya);
  const b = await uret();
  fs.writeFileSync(dosya, b);
  return b;
}

// Aday fotoğrafı ölç: en az 800 px, düz/logo değil (entropi), en-boy
async function aday(url) {
  try {
    const orj = await indir(url);
    const s = sharp(orj, { failOn: 'none' }).rotate();
    const m = await s.metadata();
    const w = m.autoOrient?.width || m.width; const h = m.autoOrient?.height || m.height;
    if (!w || !h || Math.max(w, h) < 800) return null;
    const { entropy } = await sharp(orj).resize(256).stats();
    if (entropy < 5) return null; // logo, düz renk, ekran görüntüsü
    return { url, orj, w, h, oran: w / h };
  } catch (e) {
    console.warn('  görsel atlandı:', e.message);
    return null;
  }
}

async function surumler(f, hedefDir, ad, genislikler, kalite) {
  const gs = genislikler.filter((g) => g <= f.w);
  if (!gs.length) gs.push(f.w);
  await Promise.all(gs.map(async (g) => {
    const b = await onbellekli(`${f.url}|${g}|${kalite}`, () => sharp(f.orj).rotate().resize({ width: g }).webp({ quality: kalite, effort: 4 }).toBuffer());
    fs.writeFileSync(path.join(hedefDir, `${ad}-${g}.webp`), b);
  }));
  const kucuk = await onbellekli(`${f.url}|bulanik`, () => sharp(f.orj).rotate().resize({ width: 24 }).webp({ quality: 40 }).toBuffer());
  return { genislikler: gs, w: f.w, h: f.h, bulanik: 'data:image/webp;base64,' + kucuk.toString('base64') };
}

// Atmosfer yuvası: elle üretilmiş görsel varsa o; yoksa işletme fotoğrafının bulanık-koyu varyantı
async function atmosfer(dir, yuva, f, hedefDir, slug) {
  const elle = ['jpg', 'jpeg', 'png', 'webp'].map((u) => path.join(dir, 'atmosfer', `${yuva}.${u}`)).find(fs.existsSync);
  const kaynak = elle ? fs.readFileSync(elle) : f?.orj;
  if (!kaynak) return null;
  const b = await onbellekli(`${elle || f.url}|${yuva}|${elle ? 'elle' : 'koyu'}`, () => {
    let s = sharp(kaynak).rotate().resize({ width: 1600 });
    if (!elle) s = s.blur(18).modulate({ brightness: 0.62, saturation: 0.55 });
    return s.webp({ quality: 60 }).toBuffer();
  });
  fs.writeFileSync(path.join(hedefDir, `${yuva}.webp`), b);
  const m = await sharp(b).metadata();
  return { yol: `/${slug}/g/${yuva}`, tek: true, genislikler: [m.width], w: m.width, h: m.height, bulanik: '' };
}

// 3) işletmeler
const sonuc = [];
const jsonlar = fs.existsSync(path.join(KOK, 'isletmeler')) ? fs.readdirSync(path.join(KOK, 'isletmeler')).filter((d) => d.endsWith('.json')) : [];
for (const dosya of jsonlar) {
  const t = Date.now();
  let i;
  try {
    i = JSON.parse(fs.readFileSync(path.join(KOK, 'isletmeler', dosya), 'utf8'));
    if (yalniz.length && !yalniz.includes(i.slug)) continue;
    if (i.slug + '.json' !== dosya) throw new Error('slug dosya adıyla aynı değil');
    if (!/^[a-z0-9-]{2,90}$/.test(i.slug)) throw new Error('geçersiz slug');
    const eski = path.join(KOK, i.slug, 'index.html');
    if (fs.existsSync(eski) && !fs.readFileSync(eski, 'utf8').includes('galzura-v2')) throw new Error('slug eski bir demoya ait; dokunulmadı');
    if (!fs.existsSync(path.join(SAB, i.tur, 'sayfa.mjs'))) throw new Error('şablon yok: ' + i.tur);
    const v = await turVarligi(i.tur);
    const hedef = path.join(CIKTI, i.slug);
    fs.mkdirSync(path.join(hedef, 'g'), { recursive: true });
    if (i.yayinda === false) {
      fs.writeFileSync(path.join(hedef, 'index.html'), v.kaldirildi(i));
      sonuc.push({ slug: i.slug, durum: 'kaldirildi' });
      continue;
    }
    const adaylar = (await Promise.all((i.fotograflar || []).slice(0, 12).map((f) => aday(f.url)))).filter(Boolean);
    // hero: en geniş yatay; ötekiler Google sırasıyla, en çok 8
    const yatay = adaylar.filter((a) => a.oran >= 1.2).sort((a, b) => b.w - a.w);
    const hero = yatay[0] || adaylar[0] || null;
    const secili = hero ? [hero, ...adaylar.filter((a) => a !== hero)].slice(0, 9) : [];
    const fotolar = await Promise.all(secili.map(async (f, k) => {
      const ad = 'f' + (k + 1);
      const s = await surumler(f, path.join(hedef, 'g'), ad, k === 0 ? [640, 960, 1440, 1920, 2400] : [480, 800, 1200, 1600], k === 0 ? 68 : 70);
      return { yol: `/${i.slug}/g/${ad}`, oran: f.oran, ...s };
    }));
    const atm1 = await atmosfer(v.dir, 'atmosfer-1', secili[1] || secili[0], path.join(hedef, 'g'), i.slug);
    const atm2 = await atmosfer(v.dir, 'atmosfer-2', secili[2] || secili[0], path.join(hedef, 'g'), i.slug);
    const heroYedek = hero ? null : await atmosfer(v.dir, 'hero-yedek', null, path.join(hedef, 'g'), i.slug);
    const html = v.sayfa(i, { fotolar, atmosfer: atm1, atmosfer2: atm2, heroYedek, css: v.css, js: v.js });
    fs.writeFileSync(path.join(hedef, 'index.html'), html);
    sonuc.push({ slug: i.slug, durum: 'tamam', foto: `${fotolar.length}/${(i.fotograflar || []).length}`, sn: ((Date.now() - t) / 1000).toFixed(1) });
  } catch (e) {
    sonuc.push({ slug: i?.slug || dosya, durum: 'HATA', mesaj: e.message });
  }
}
console.table(sonuc);
console.log(`galzura-v2 derleme: ${sonuc.filter((s) => s.durum === 'tamam').length} sayfa, ${((Date.now() - t0) / 1000).toFixed(1)} sn`);
