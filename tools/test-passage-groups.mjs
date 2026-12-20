// 素養題組驗證：資料結構、題數、答案分布、index.html 整合點
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  ['passage-civics.js', 'passageGroupsCivics'],
  ['passage-social-chinese.js', 'passageGroupsSocialChinese'],
  ['passage-science-english.js', 'passageGroupsScienceEnglish'],
];
let fail = 0;
const ok = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) fail++; };

const all = [];
for (const [file, name] of files) {
  const src = fs.readFileSync(path.join(root, file), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src + `\nthis.__data=${name};`, ctx);
  ok(Array.isArray(ctx.__data), `${file} 匯出 ${name} 陣列`);
  all.push(...ctx.__data);
}

ok(all.length === 17, `題組總數 17（實得 ${all.length}）`);
const ids = new Set(all.map(g => g.id));
ok(ids.size === all.length, '題組 id 不重複');
const titles = new Set(all.map(g => g.title));
ok(titles.size === all.length, '題組標題不重複');

let qCount = 0;
const aDist = [0, 0, 0, 0];
const byField = {};
for (const g of all) {
  const key = g.field ? `${g.subject}:${g.field}` : g.subject;
  byField[key] = (byField[key] || 0) + 1;
  ok(typeof g.passage === 'string' && g.passage.replace(/<[^>]+>/g, '').length >= 150,
     `${g.id} 本文長度足夠（${g.passage.replace(/<[^>]+>/g, '').length} 字）`);
  ok(Array.isArray(g.qs) && g.qs.length === 3, `${g.id} 每組 3 題`);
  for (const [i, q] of g.qs.entries()) {
    qCount++;
    ok(q.o.length === 4 && new Set(q.o).size === 4, `${g.id} 第${i + 1}題 4 個不重複選項`);
    ok(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3, `${g.id} 第${i + 1}題答案索引合法`);
    ok(typeof q.e === 'string' && q.e.length >= 20, `${g.id} 第${i + 1}題解析完整`);
    aDist[q.a]++;
  }
}
ok(qCount === 51, `題組題目總數 51（實得 ${qCount}）`);
ok(byField['social:civics'] === 6, `公民 6 組（實得 ${byField['social:civics']}）`);
console.log('各科組數', byField);
console.log('答案位置分布 ABCD', aDist);
ok(Math.min(...aDist) >= 6, '答案位置分散（每字母至少 6 題）');

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const needle of ['id="groupBtn"', 'id="passageBox"', 'function startGroup', 'passageGroupsAll',
                      '先讀本文', '本組第', 'clustered']) {
  ok(html.includes(needle), `index.html 含整合點 ${needle}`);
}
for (const g of all) ok(html.includes(`id:'${g.id}'`) || html.includes(`"id":"${g.id}"`) || html.includes(g.id),
                        `index.html 已整合 ${g.id}`);

console.log(fail ? `\n${fail} 項失敗` : '\n全部通過');
process.exit(fail ? 1 : 0);
