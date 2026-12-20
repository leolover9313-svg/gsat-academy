#!/usr/bin/env node
// 上線前檢查：node tools/preflight.mjs [--strict]
// 預設只擋「真的會出事」的問題；--strict 時警告也視為失敗（正式上線前用）。
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const strict = process.argv.includes('--strict');
const errors = [], warnings = [], ok = [];
const err = m => errors.push(m), warn = m => warnings.push(m), pass = m => ok.push(m);

const required = ['index.html','vercel.json','manifest.webmanifest','sw.js',
  'firestore.rules','firebase.json','api/ai-feedback.js','.gitignore','.env.example',
  'data/past-exams/manifest.json','data/past-exams/schema.json',
  'tools/validate-past-exams.mjs','tools/scoring.mjs'];
for (const f of required) existsSync(join(root, f)) ? pass(`檔案在：${f}`) : err(`缺檔案：${f}`);

for (const f of ['vercel.json','manifest.webmanifest','firebase.json',
  'data/past-exams/manifest.json','data/past-exams/schema.json']) {
  try { JSON.parse(readFileSync(join(root, f), 'utf8')); pass(`JSON 可解析：${f}`); }
  catch (e) { err(`JSON 壞掉：${f}（${e.message}）`); }
}

const index = readFileSync(join(root, 'index.html'), 'utf8');
if (/ZHIZHI|QINGKONG/.test(index)) warn('index.html 仍含示範邀請碼，正式上線前移除或改掉');
else pass('示範邀請碼已移除');
if (index.length > 600_000) warn(`index.html ${(index.length/1024).toFixed(0)}KB 偏大，手機首次載入可能慢`);
else pass(`index.html ${(index.length/1024).toFixed(0)}KB`);

const rules = readFileSync(join(root, 'firestore.rules'), 'utf8');
if (rules.includes('REPLACE_WITH_ADMIN_EMAIL')) warn('firestore.rules 管理員信箱仍是佔位值，發布前換成掌門人信箱');
else pass('firestore.rules 管理員信箱已設定');

const webmanifest = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'));
if (!webmanifest.icons?.length) warn('manifest.webmanifest 沒有 icons，加入主畫面會缺圖示');
else pass('PWA icons 已設定');

// 掃描疑似真金鑰（只報檔名，不印出內容）
const secretPatterns = [/AIza[0-9A-Za-z_-]{20,}/, /sk-[0-9A-Za-z]{20,}/,
  /-----BEGIN (RSA |EC )?PRIVATE KEY-----/];
const skipDirs = new Set(['release', 'node_modules', '.git', '.vercel']);
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|js|mjs|json|md|rules|example)$/.test(name) && name !== '.env.example') {
      const text = readFileSync(p, 'utf8');
      if (secretPatterns.some(re => re.test(text))) err(`疑似真金鑰寫在檔案裡：${relative(root, p)}（立刻移除並換鑰）`);
    }
  }
}
walk(root);
if (!errors.some(e => e.includes('金鑰'))) pass('未掃到疑似真金鑰');

const manifest = JSON.parse(readFileSync(join(root, 'data/past-exams/manifest.json'), 'utf8'));
const ready = manifest.papers.filter(p => p.status === 'ready').length;
pass(`歷屆卷 ${manifest.papers.length} 卷，ready ${ready} 卷（誠實標示，不假裝）`);
if (ready === 0) warn('尚無 ready 歷屆卷：站內整卷仍是原創組卷，上線文案不要宣稱已收錄歷屆');

for (const m of ok) console.log('✓', m);
for (const m of warnings) console.log('⚠', m);
for (const m of errors) console.log('✗', m);
console.log(`\n上線前檢查：通過 ${ok.length}、警告 ${warnings.length}、錯誤 ${errors.length}${strict ? '（strict：警告也擋）' : ''}`);
process.exit(errors.length || (strict && warnings.length) ? 1 : 0);
