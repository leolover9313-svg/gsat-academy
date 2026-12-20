// 致知學堂歷屆卷計分引擎（與 index.html 內同規則）
// 多選：n 個選項判錯 k 個，得 points*(n-2k)/n，低於 0 或整題未作答為 0。
export function scoreQuestion(q, ans) {
  if (ans === undefined || ans === null || ans === '') return 0;
  const pts = Number(q.points) || 0;
  if (q.type === 'single' || q.type === 'mixed-choice') {
    return Number(ans) === Number(q.answer) ? pts : 0;
  }
  if (q.type === 'multiple') {
    const chosen = Array.isArray(ans) ? ans.map(Number) : [];
    if (!chosen.length) return 0;
    const n = (q.options || []).length;
    const correct = new Set((q.answer || []).map(Number));
    let k = 0;
    for (let i = 0; i < n; i++) {
      const should = correct.has(i), did = chosen.includes(i);
      if (should !== did) k++;
    }
    return Math.max(0, pts * (n - 2 * k) / n);
  }
  if (q.type === 'fill') {
    const got = (Array.isArray(ans) ? ans : [ans]).map(v => String(v).trim());
    const want = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(v => String(v).trim());
    return got.length === want.length && got.every((v, i) => v === want[i]) ? pts : 0;
  }
  // mixed-written / translation / writing：自評分，夾在 0..points
  const self = Number(ans);
  return Number.isFinite(self) ? Math.min(pts, Math.max(0, self)) : 0;
}
export function scorePaper(paper, answers = {}) {
  let total = 0; const byUnit = {}, byField = {};
  for (const q of paper.questions || []) {
    const s = scoreQuestion(q, answers[q.id]); total += s;
    for (const [bag, key] of [[byUnit, q.unit || '未分類'], [byField, q.field || paper.subject]]) {
      bag[key] = bag[key] || { got: 0, full: 0 };
      bag[key].got += s; bag[key].full += Number(q.points) || 0;
    }
  }
  return { total: Math.round(total * 100) / 100, fullMarks: paper.fullMarks, byUnit, byField };
}
