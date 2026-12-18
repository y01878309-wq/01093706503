// يتشغل قبل كل build على Vercel: بيحط نفس رقم النسخة (وقت البناء) في index.html وفي public/version.json،
// فأي نشر جديد يظهر للطالب شاشة "تحديث إجباري" تلقائياً من غير ما حد يفتكر يغيّر الرقم بإيده.
import fs from 'node:fs';
const v = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
let html = fs.readFileSync('index.html', 'utf8');
const re = /window\.APP_BUILD_VERSION\s*=\s*"[^"]*"/;
if (!re.test(html)) { console.error('APP_BUILD_VERSION not found in index.html'); process.exit(1); }
fs.writeFileSync('index.html', html.replace(re, 'window.APP_BUILD_VERSION = "' + v + '"'));
fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/version.json', JSON.stringify({ v }) + '\n');
console.log('stamped version', v);
