// Vercel Serverless：Gemini 作文／解題回饋代理
// 金鑰只放 Vercel 環境變數 GEMINI_API_KEY，永不進前端。
// 未設定金鑰時回 503，前端自動退回本機檢核，不假裝 AI 已接通。
const MAX_CHARS = 6000;
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: 'ai_not_configured', message: 'AI 尚未設定，請先用本機檢核。' });
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const prompt = String(body?.prompt || '').slice(0, MAX_CHARS);
  if (prompt.length < 20) return res.status(400).json({ error: 'prompt_too_short' });
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  const instruction = '你是學測寫作與解題教練。先給提示、再給局部改寫建議，不要代寫整篇，' +
    '不要宣稱等同正式閱卷或保證分數。依向度回饋並引用學生原文證據句。\n\n';
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      { method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ parts: [{ text: instruction + prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 1200 } }) });
    if (!r.ok) return res.status(502).json({ error: 'ai_upstream_error', status: r.status });
    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    if (!text) return res.status(502).json({ error: 'ai_empty_response' });
    return res.status(200).json({ text, disclaimer: 'AI 回饋不等於正式閱卷。' });
  } catch {
    return res.status(502).json({ error: 'ai_network_error' });
  }
}
