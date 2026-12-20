#!/usr/bin/env node
// 115 數學A 架構示範專項驗證：node tools/test-115-mathA-demo.mjs
// 示範題為原創題、非歷屆原題；本測試只驗匯入管線與計分，不代表真題已匯入。
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scorePaper, scoreQuestion } from './scoring.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const paper = JSON.parse(readFileSync(join(root, 'data/past-exams/papers/115-mathA.json'), 'utf8'));
const manifest = JSON.parse(readFileSync(join(root, 'data/past-exams/manifest.json'), 'utf8'));
let fail = 0;
const check = (name, ok, detail = '') => { console.log((ok ? '✓ ' : '✗ ') + name + (detail ? '：' + detail : '')); if (!ok) fail++; };
const byType = {};
for (const q of paper.questions) byType[q.type] = (byType[q.type] || 0) + 1;
check('卷別與狀態', paper.id === '115-mathA' && paper.status === 'importing' && paper.minutes === 100 && paper.fullMarks === 100);
check('20題位', paper.questions.length === 20 && paper.questions.every((q, i) => q.no === i + 1));
check('題型結構', byType.single === 6 && byType.multiple === 6 && byType.fill === 5 && byType['mixed-choice'] === 1 && byType['mixed-written'] === 2, JSON.stringify(byType));
check('每題5分共100分', paper.questions.every(q => q.points === 5) && paper.questions.reduce((s, q) => s + q.points, 0) === 100);
check('混合題組18-20', paper.groups.length === 1 && paper.questions.slice(17).every(q => q.groupId === paper.groups[0].id));
check('示範標示不冒充真題', paper.questions.every(q => q.stem.includes('非115歷屆原題')) && paper.source.note.includes('不是115歷屆原題'));
check('未複核不得ready', paper.questions.every(q => q.review.answerChecked === false) && paper.status !== 'ready');
const entry = manifest.papers.find(p => p.id === '115-mathA');
check('manifest同步', entry.status === 'importing' && entry.importedQuestions === 0 && entry.demoQuestions === 20);
const perfect = {};
for (const q of paper.questions) perfect[q.id] = q.type === 'mixed-written' ? q.points : q.answer;
check('全對計分100', scorePaper(paper, perfect).total === 100);
const q7 = paper.questions[6];
check('多選漏選1個部分給分3分', scoreQuestion(q7, [0, 3]) === 3);
check('多選未作答0分', scoreQuestion(q7, []) === 0);
const q13 = paper.questions[12];
check('選填全對5分、一格錯0分', scoreQuestion(q13, ['3', '4']) === 5 && scoreQuestion(q13, ['3', '5']) === 0);
const q19 = paper.questions[18];
check('非選自評夾在0-5分', scoreQuestion(q19, 99) === 5 && scoreQuestion(q19, -1) === 0);
if (fail) { console.error(`失敗 ${fail} 項`); process.exit(1); }
console.log('115數學A架構示範驗證全數通過（真題匯入0題、ready 0卷）');
