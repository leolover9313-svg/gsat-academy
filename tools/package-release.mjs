#!/usr/bin/env node
// 上線打包：node tools/package-release.mjs
// 產生 release/gsat-academy-release.zip（只含上線需要的檔案）
// 與 release/RELEASE-MANIFEST.json（每檔大小＋SHA-256，可核對沒漏檔）。
// 注意：正式部署仍以 GitHub repo → Vercel 為主；zip 是備份／手動上傳用。
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// 上線檔案清單：執行期需要的才進包；內容原始檔 content-*.js 已整合進
// index.html，不進包（保留在 repo 當內容來源）。
const include = [
  'index.html', 'vercel.json', 'manifest.webmanifest', 'sw.js', 'icons/icon-192.png', 'icons/icon-512.png',
  'firebase.json', 'firestore.rules', '.gitignore', '.env.example',
  'api/ai-feedback.js',
  'data/past-exams/manifest.json', 'data/past-exams/schema.json',
  'data/past-exams/template-paper.json',
  'data/past-exams/papers/115-mathA.json',
  'data/past-exams/sources.json',
  'tools/validate-past-exams.mjs', 'tools/scoring.mjs',
  'tools/scaffold-past-paper.mjs', 'tools/preflight.mjs',
  'tools/package-release.mjs', 'tools/import-status.mjs', 'tools/layout-audit.mjs',
  'README.md', '上線準備清單.md', '上線打包與真題匯入流程.md', '歷屆匯入架構.md',
];
const missing = include.filter(f => !existsSync(join(root, f)));
if (missing.length) { console.error('✗ 缺檔，先補齊再打包：', missing.join(', ')); process.exit(1); }

// 打包前先跑上線前檢查（錯誤擋下、警告提醒但可打包備份）
try { execFileSync('node', [join(root, 'tools/preflight.mjs')], { stdio: 'inherit' }); }
catch { console.error('✗ 上線前檢查有錯誤，修正後再打包'); process.exit(1); }

mkdirSync(join(root, 'release'), { recursive: true });
const manifest = {
  package: 'gsat-academy-release',
  generatedAt: new Date().toISOString(),
  note: '正式部署以 GitHub→Vercel 為主；此包為備份／手動上傳。真金鑰不在包內。',
  files: include.map(f => {
    const buf = readFileSync(join(root, f));
    return { path: f, bytes: buf.length,
      sha256: createHash('sha256').update(buf).digest('hex') };
  }),
};
manifest.totalBytes = manifest.files.reduce((s, f) => s + f.bytes, 0);
writeFileSync(join(root, 'release/RELEASE-MANIFEST.json'),
  JSON.stringify(manifest, null, 2) + '\n');

const zipPath = join(root, 'release/gsat-academy-release.zip');
execFileSync('zip', ['-q', '-X', zipPath, ...include], { cwd: root });
console.log(`✓ 已打包 release/gsat-academy-release.zip（${(statSync(zipPath).size/1024).toFixed(0)}KB，${include.length} 檔）`);
console.log('✓ release/RELEASE-MANIFEST.json 已產生（SHA-256 可核對）');
