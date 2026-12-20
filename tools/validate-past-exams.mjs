#!/usr/bin/env node
// 用法：node tools/validate-past-exams.mjs [paper.json ...]
// 不帶參數：驗 manifest + template + papers/ 下所有 .json
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scoreQuestion } from './scoring.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SUBJECTS = ['chinese-comprehensive','chinese-writing','english','mathA','mathB','science','social'];
const TYPES = ['single','multiple','fill','mixed-choice','mixed-written','translation','writing'];
let errors = [], warnings = [];
const err = m => errors.push(m), warn = m => warnings.push(m);

function validatePaper(p, label) {
  const at = s => `${label}: ${s}`;
  if (!p || typeof p !== 'object') return err(at('不是 JSON 物件'));
  if (!SUBJECTS.includes(p.subject)) err(at(`subject 不合法：${p.subject}`));
  if (!(p.year >= 111 && p.year <= 115)) err(at(`year 應為 111–115：${p.year}`));
  if (p.id !== `${p.year}-${p.subject}`) err(at(`id 應為 ${p.year}-${p.subject}，實際 ${p.id}`));
  if (!(p.minutes > 0) || !(p.fullMarks > 0)) err(at('minutes/fullMarks 須大於 0'));
  if (!p.source || p.source.publisher !== '大學入學考試中心') err(at('source.publisher 須為大學入學考試中心'));
  if (!p.source?.url?.startsWith('https://')) err(at('source.url 須為 https 官方連結'));
  if (!Array.isArray(p.questions) || !p.questions.length) { err(at('questions 不可為空')); return; }
  const ids = new Set(), nos = new Set(); let sum = 0;
  for (const q of p.questions) {
    const qa = s => at(`題 ${q.id || q.no || '?'} ${s}`);
    if (!q.id || !q.id.startsWith(p.id + '-')) err(qa('id 須以卷 id 開頭'));
    if (ids.has(q.id)) err(qa('id 重複')); ids.add(q.id);
    if (nos.has(String(q.no))) warn(qa('題號重複（混合小題請用 18-1 形式）')); nos.add(String(q.no));
    if (!TYPES.includes(q.type)) err(qa(`type 不合法：${q.type}`));
    if (!q.unit) err(qa('缺 unit 單元'));
    if (!(q.points > 0)) err(qa('points 須大於 0')); sum += Number(q.points) || 0;
    if (!q.stem) err(qa('缺 stem 題幹'));
    if (!q.explanation || q.explanation.length < 10) err(qa('解析太短或缺漏'));
    if (q.explanationSelfWritten !== true) err(qa('explanationSelfWritten 須為 true（解析自寫）'));
    if (['single','multiple','mixed-choice'].includes(q.type)) {
      if (!Array.isArray(q.options) || q.options.length < 2) err(qa('選擇題須有 options'));
    }
    if (q.type === 'single' || q.type === 'mixed-choice') {
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options||[]).length) err(qa('單選 answer 須為選項 index'));
    }
    if (q.type === 'multiple') {
      if (!Array.isArray(q.answer) || !q.answer.length) err(qa('多選 answer 須為非空 index 陣列'));
      else if (q.answer.some(a => !Number.isInteger(a) || a < 0 || a >= (q.options||[]).length)) err(qa('多選 answer 超出選項範圍'));
    }
    if (q.type === 'fill' && !(Array.isArray(q.answer) && q.answer.length)) err(qa('選填 answer 須為字串陣列'));
    for (const a of q.assets || []) if (a.original !== true || !a.alt) err(qa('圖表須原創重繪且有 alt'));
    if (p.status === 'ready' && q.review?.answerChecked !== true) err(qa('ready 卷每題須 review.answerChecked=true'));
  }
  if (p.status === 'ready' && Math.abs(sum - p.fullMarks) > 0.01)
    err(at(`ready 卷配分總和 ${sum} ≠ fullMarks ${p.fullMarks}`));
  else if (Math.abs(sum - p.fullMarks) > 0.01)
    warn(at(`配分總和 ${sum}／滿分 ${p.fullMarks}（匯入中可接受，ready 前須補齊）`));
  return { questions: p.questions.length, sum };
}

// 計分引擎自測
const mq = { type:'multiple', points:5, options:['A','B','C','D','E'], answer:[0,3] };
const cases = [[mq,[0,3],5],[mq,[0,2,3],3],[mq,[0,2],1],[mq,[1,3,4],0],[mq,[],0],
  [{type:'fill',points:5,answer:['3']},['3'],5],[{type:'fill',points:5,answer:['3']},['4'],0],
  [{type:'single',points:5,answer:1},1,5],[{type:'single',points:5,answer:1},0,0]];
for (const [q,a,want] of cases) {
  const got = scoreQuestion(q,a);
  if (Math.abs(got-want) > 1e-9) err(`計分自測失敗：${JSON.stringify(a)} 得 ${got}，應 ${want}`);
}

const manifest = JSON.parse(readFileSync(join(root,'data/past-exams/manifest.json'),'utf8'));
if (manifest.papers.length !== 35) err(`manifest 應有 35 份（國綜國寫分開，7 份×5 年），實際 ${manifest.papers.length}`);
const mids = new Set(manifest.papers.map(p=>p.id));
if (mids.size !== manifest.papers.length) err('manifest 卷 id 重複');

let files = process.argv.slice(2);
if (!files.length) {
  files = [join(root,'data/past-exams/template-paper.json')];
  const dir = join(root,'data/past-exams/papers');
  if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith('.json')) files.push(join(dir,f));
}
for (const f of files) {
  try { const r = validatePaper(JSON.parse(readFileSync(f,'utf8')), f.split('/').pop());
    if (r) console.log(`✓ ${f.split('/').pop()}：${r.questions} 題，配分 ${r.sum}`); }
  catch (e) { err(`${f}: JSON 解析失敗 ${e.message}`); }
}
const ready = manifest.papers.filter(p=>p.status==='ready').length;
console.log(`manifest：${manifest.papers.length} 卷，ready ${ready} 卷，已匯入題數 ${manifest.papers.reduce((s,p)=>s+(p.importedQuestions||0),0)}`);
for (const w of warnings) console.log('⚠ ' + w);
if (errors.length) { for (const e of errors) console.error('✗ ' + e); process.exit(1); }
console.log('驗證通過（警告不擋匯入中卷；ready 卷錯誤會擋）');
