// 課文選讀每章覆蓋驗證：node tools/test-readings-chapters.mjs
// DOM stub 實跑 index.html，檢查每科篇數、每章至少一篇、欄位齊全、A/B不混排。
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
function makeEl(){const el={style:{},dataset:{},children:[],classList:{add(){},remove(){},toggle(){},contains:()=>false},
 innerHTML:'',textContent:'',value:'',placeholder:'',width:800,height:600,options:[],checked:false,disabled:false,selectedIndex:0,files:[],
 addEventListener(){},appendChild(){},querySelector:()=>makeEl(),querySelectorAll:()=>[],
 getContext:()=>new Proxy({},{get:(t,p)=>p==='canvas'?el:()=>{},set:()=>true}),
 getBoundingClientRect:()=>({width:800,height:600,left:0,top:0}),setPointerCapture(){},focus(){},scrollIntoView(){},click(){}};
 return el}
const els={};
globalThis.document={getElementById:id=>els[id]??=makeEl(),querySelector:()=>makeEl(),querySelectorAll:()=>[],createElement:()=>makeEl(),body:makeEl(),addEventListener(){}};
globalThis.window={scrollTo(){},addEventListener(){},devicePixelRatio:1,innerWidth:1200,innerHeight:800};
globalThis.localStorage={_:{},getItem(k){return this._[k]??null},setItem(k,v){this._[k]=v},removeItem(k){delete this._[k]}};
globalThis.location={protocol:'file:',hostname:''};
globalThis.requestAnimationFrame=f=>f();globalThis.URL={createObjectURL:()=>'',revokeObjectURL(){}};
const test=`
;globalThis.__R={readingsChinese,readingsEnglish,readingsMathCommon,readingsMathA,readingsMathB,
readingsPhysics,readingsChemistry,readingsBiology,readingsEarth,readingsHistory,readingsGeography,readingsCivics,
lecturesChinese,lecturesEnglish,lecturesCommon,lecturesA,lecturesB,lecturesPhysics,lecturesChemistry,
lecturesBiology,lecturesEarth,lecturesHistory,lecturesGeography,lecturesCivics};`;
eval(js+test);
const R=globalThis.__R;
const pairs=[['國文',R.readingsChinese,R.lecturesChinese],['英文',R.readingsEnglish,R.lecturesEnglish],
['數學共同',R.readingsMathCommon,R.lecturesCommon],['數學A專屬',R.readingsMathA,R.lecturesA],['數學B專屬',R.readingsMathB,R.lecturesB],
['物理',R.readingsPhysics,R.lecturesPhysics],['化學',R.readingsChemistry,R.lecturesChemistry],
['生物',R.readingsBiology,R.lecturesBiology],['地科',R.readingsEarth,R.lecturesEarth],
['歷史',R.readingsHistory,R.lecturesHistory],['地理',R.readingsGeography,R.lecturesGeography],['公民',R.readingsCivics,R.lecturesCivics]];
let fail=0,total=0;const titles=new Set();
for(const [name,arr,lects] of pairs){
  total+=arr.length;
  const covered=new Set(arr.map(r=>r.ch));
  const missing=lects.map(l=>l.t).filter(t=>!covered.has(t));
  const noch=arr.filter(r=>!r.ch).map(r=>r.t);
  const bad=arr.filter(r=>!r.t||!r.tag||!r.src||!r.mins||!r.body||!r.guide||!r.points||r.points.length<3||!r.quiz||!r.quiz.q||!r.quiz.a).map(r=>r.t);
  arr.forEach(r=>{if(titles.has(r.t)){console.log('DUP',r.t);fail++}titles.add(r.t)});
  console.log(name,'篇',arr.length,'章',lects.length,'缺章',missing.length?missing:'無','無ch',noch.length?noch:'無','欄位缺',bad.length?bad:'無');
  if(missing.length||noch.length||bad.length)fail++;
}
console.log('總篇數(不重複標題)',titles.size,'陣列總和',total);
console.log('數學A可見',R.readingsMathCommon.length+R.readingsMathA.length,'數學B可見',R.readingsMathCommon.length+R.readingsMathB.length);
const aCh=new Set(R.readingsMathA.map(r=>r.ch)),bCh=new Set(R.readingsMathB.map(r=>r.ch));
console.log('A/B專屬章重疊',[...aCh].filter(x=>bCh.has(x)));
process.exit(fail?1:0);
