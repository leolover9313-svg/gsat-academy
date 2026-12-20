#!/usr/bin/env node
// 真題匯入進度：node tools/import-status.mjs
// 讀 manifest＋sources，列每卷狀態、官方來源是否登記、下一卷建議。
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'data/past-exams/manifest.json'), 'utf8'));
const sourcesPath = join(root, 'data/past-exams/sources.json');
const sources = existsSync(sourcesPath)
  ? JSON.parse(readFileSync(sourcesPath, 'utf8')).papers : {};

const byStatus = {};
for (const p of manifest.papers) byStatus[p.status] = (byStatus[p.status] || 0) + 1;
console.log(`歷屆卷共 ${manifest.papers.length} 卷：` +
  Object.entries(byStatus).map(([k, v]) => `${k} ${v}`).join('、'));
console.log(`真題已匯入 ${manifest.papers.reduce((s, p) => s + (p.importedQuestions || 0), 0)} 題\n`);

for (const p of manifest.papers.filter(p => p.priority === 1)) {
  const src = sources[p.id];
  const srcState = !src ? '官方來源未登記'
    : [src.paperUrl && '試題', src.answerUrl && '答案', src.scoringUrl && '評分原則']
        .filter(Boolean).join('＋') || '官方來源未登記';
  console.log(`${p.id}　${p.status}　真題 ${p.importedQuestions || 0} 題　來源：${srcState}`);
}

const next = manifest.papers
  .filter(p => p.status !== 'ready')
  .sort((a, b) => (b.status==='importing')-(a.status==='importing') || a.priority - b.priority || b.year - a.year)[0];
if (next) console.log(`\n下一卷建議：${next.id}（priority ${next.priority}，目前 ${next.status}）`);
console.log('流程：登記官方來源 → 逐題轉錄題幹 → 自寫解析 → 核答案 → validate → review → ready');
