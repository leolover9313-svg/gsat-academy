#!/usr/bin/env node
// 用法：node tools/scaffold-past-paper.mjs 115 mathA
// 產生 data/past-exams/papers/115-mathA.json 空卷骨架（不覆蓋既有檔）
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [year, subject] = [Number(process.argv[2]), process.argv[3]];
const manifest = JSON.parse(readFileSync(join(root,'data/past-exams/manifest.json'),'utf8'));
const spec = manifest.subjects.find(s => s.id === subject);
if (!(year >= 111 && year <= 115) || !spec) {
  console.error('用法：node tools/scaffold-past-paper.mjs <111-115> <chinese-comprehensive|chinese-writing|english|mathA|mathB|science|social>');
  process.exit(1);
}
const id = `${year}-${subject}`;
const out = join(root, 'data/past-exams/papers', id + '.json');
if (existsSync(out)) { console.error(`已存在，不覆蓋：${out}`); process.exit(1); }
const paper = { id, year, subject, minutes: spec.minutes, fullMarks: spec.fullMarks, status: 'importing',
  source: { publisher: '大學入學考試中心', title: `${year}學年度學科能力測驗${spec.label}試題（匯入時核對正式標題）`,
    url: 'https://www.ceec.edu.tw/', accessed: new Date().toISOString().slice(0,10),
    answerSource: '大考中心公布之答案／評分原則', note: '逐題核對試題本；解析自寫；圖表原創重繪。' },
  groups: [], questions: [] };
writeFileSync(out, JSON.stringify(paper, null, 2) + '\n');
console.log(`已建立 ${out}\n下一步：逐題填入 questions，跑 node tools/validate-past-exams.mjs ${out}`);
