// Entry make.fun "Make the best household budget site" — situs budget rumah tangga
// statis (app/index.html + style.css + app.js, tanpa build step, tanpa network).
// Program ini HANYA menyalin app/ + screenshots/ ke direktori output
// (MAKEFUN_OUTPUT_DIR bila diset, kalau tidak /output) dan menulis
// dossier.json di sana via buildDossier dari ./vendor/makefun-frontend.ts.
// Jalankan:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail-fast: jangan hasilkan output setengah jadi bila sumber tidak lengkap.
for (const dir of ['app', 'screenshots']) {
  if (!existsSync(join(here, dir))) {
    console.error(`main.ts: direktori ${dir}/ tidak ditemukan di ${here} — batal.`);
    process.exit(1);
  }
}
if (!existsSync(join(here, 'app', 'index.html'))) {
  console.error('main.ts: app/index.html tidak ditemukan — batal.');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Caps dari scorer (lihat starter kit): maks 3 screenshot @ 256 KiB, app/ maks
// 993 file dan 16 MiB.
const dossier = buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 3, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 });
writeFileSync(join(out, 'dossier.json'), dossier);

// Ringkasan output untuk log build.
const shots = readdirSync(join(out, 'screenshots')).sort();
console.log(`DompetKeluarga: app/ + ${shots.length} screenshot (${shots.join(', ')}) disalin ke ${out}; dossier.json ${Buffer.byteLength(dossier)} byte.`);
