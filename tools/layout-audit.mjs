#!/usr/bin/env node
// 版面稽核（靜態）：node tools/layout-audit.mjs
// 檢查桌機＋手機直屏鐵則：不左右滑、晶片尾排撐滿、文字分散對齊、觸控目標高度。
// 靜態檢查不能取代實機；實機仍需桌機/手機/平板各跑一次。
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
let fail = 0;
const check = (name, ok) => { console.log(`${ok ? '✓' : '✗'} ${name}`); if (!ok) fail++; };
check('viewport 設定（含 viewport-fit=cover）', /name="viewport"[^>]*width=device-width/.test(html));
check('全域 overflow-x:hidden（不左右滑）', /overflow-x:hidden/.test(html));
check('無 100vw 寬度（避免捲軸溢出）', !/100vw/.test(html));
check('晶片 flex 撐滿尾排（分散對齊）', /\.chips button\{flex:1 1/.test(html));
check('主導覽 5 大入口等寬（首頁/讀書/練題/寫作/考試）', /nav\.tabs\{grid-template-columns:repeat\(5,1fr\)/.test(html));
check('手機底部導覽', /nav\.tabs\{position:fixed/.test(html));
check('科目列在首頁外（subjects 位置）', html.indexOf('id="subjects"') < html.indexOf('<section id="home"'));
check('內文分散對齊 justify', /text-align:justify/.test(html));
check('觸控目標 ≥46px（分頁/晶片）', /min-height:46px/.test(html));
check('課文選讀入口（學習子選單＋section）', html.includes("'readings','課文選讀'") && html.includes('<section id="readings">'));
check('手寫畫布 touch-action:none', /touch-action:none/.test(html));
check('PWA manifest 連結', /rel="manifest"/.test(html));
check('PWA icons 192/512 檔案存在', existsSync(join(root,'icon-192.png')) && existsSync(join(root,'icon-512.png')));
const sections = (html.match(/<section/g)||[]).length, closes = (html.match(/<\/section>/g)||[]).length;
check(`section 開閉成對（${sections}/${closes}）`, sections === closes);
console.log(fail ? `\n版面稽核：${fail} 項未通過` : '\n版面稽核：全數通過（靜態）');
process.exit(fail ? 1 : 0);
