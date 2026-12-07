// donustur.js + turler.json -> n8n "Donustur" Code node metni (n8n-donustur.js). Kaynak degisince yeniden calistir.
import fs from 'node:fs';
const d = new URL('.', import.meta.url);
const turler = JSON.parse(fs.readFileSync(new URL('turler.json', d), 'utf8')).turler;
const kod = fs.readFileSync(new URL('donustur.js', d), 'utf8').replace(/\nif \(typeof module[^\n]*\n?$/, '\n');
const govde = `// URETILDI: sablonlar/n8n-kod.mjs — elle degistirme, kaynak sablonlar/donustur.js + turler.json
const TURLER = ${JSON.stringify(turler)};
${kod}
const item = $input.first().json;
const girdiUrl = $('Girdi').first().json.url;
return [{ json: donustur(Array.isArray(item) ? item[0] : item, { turler: TURLER, girdiUrl, simdi: new Date().toISOString() }) }];
`;
fs.writeFileSync(new URL('n8n-donustur.js', d), govde);
console.log('n8n-donustur.js', govde.length, 'karakter');
