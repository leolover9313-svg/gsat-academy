import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Feather,
  Search,
  ChevronDown,
  ChevronUp,
  BookmarkPlus,
  BookOpen,
  FileText,
  Sparkles,
  RotateCcw,
  RefreshCw,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { CORE_SUBJECTS } from '../utils/lawLibrary.js';
import ConfirmDialog from './ConfirmDialog.jsx';
import * as essayModule from '../../data/essayQuestions.js';
import * as geminiServiceModule from '../../services/geminiService.js';
import Mascot from './Mascot.jsx';
import HandwritingPad from './HandwritingPad.jsx';
import { consumeEssayAiUse, refundEssayAiUse } from '../utils/points.js';
import { trackAiCall } from '../utils/analytics.js';


// 刪除題目中的分數標記，如（25分）(25 分)【25分】（每小題25分）
function stripScoreMarks(text) {
  return String(text || '')
    .replace(/[（(【\[][^（）()【】\[\]]{0,14}?\d+\s*分[^（）()【】\[\]]{0,8}?[）)】\]]/g, '')
    .replace(/\s+([。？！；，、])/g, '$1')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

const ESSAY_DRAFTS_STORAGE_KEY = 'qbro_essay_drafts_v1';
const ESSAY_HANDWRITE_ANSWER_KEY = 'qbro_essay_handwrite_answer_v1';

function loadHandwriteMap() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ESSAY_HANDWRITE_ANSWER_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveHandwriteMap(map) {
  try {
    localStorage.setItem(ESSAY_HANDWRITE_ANSWER_KEY, JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

function resolveEssayQuestions() {
  if (Array.isArray(essayModule?.ESSAY_QUESTIONS)) {
    return essayModule.ESSAY_QUESTIONS;
  }
  if (Array.isArray(essayModule?.default)) {
    return essayModule.default;
  }
  const firstArray = Object.values(essayModule || {}).find(Array.isArray);
  return firstArray || [];
}

const ESSAY_QUESTIONS = resolveEssayQuestions().map((q) => ({
  ...q,
  question: stripScoreMarks(q.question),
  title: stripScoreMarks(q.title),
}));

function resolveEssayAiCaller() {
  if (typeof geminiServiceModule?.askEssayMasterGemini === 'function') {
    return geminiServiceModule.askEssayMasterGemini;
  }
  return null;
}

const callEssayMasterAi = resolveEssayAiCaller();

function stripLatexAndQuoteArtifacts(raw) {
  let s = String(raw || '');
  s = s.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '$1/$2');
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  s = s.replace(/\$([^$\n]+)\$/g, '$1');
  s = s.replace(/\\rightarrow/g, ' → ');
  s = s.replace(/\\[a-zA-Z]+/g, '');
  s = s.replace(/[{}]/g, '');
  s = s.replace(/^\s*>\s*(?:⚠️\s*)?/gm, '');
  s = s.replace(/⚠️/g, '');
  return s;
}

function renderInlineFormatting(text) {
  const normalized = stripLatexAndQuoteArtifacts(text).replace(/\s*->\s*/g, ' → ');

  const tokens = normalized
    .split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g)
    .filter(Boolean);

  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={idx}
          className="font-black text-amber-950 bg-amber-100/85 px-1 py-0.5 rounded"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic font-bold text-amber-950">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <span
          key={idx}
          className="font-mono text-[0.9em] font-bold text-amber-950 bg-stone-100 border border-stone-300/80 rounded px-1 py-0.5"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part.replace(/\*/g, '')}</React.Fragment>;
  });
}

function EssayMarkdownContent({ rawText }) {
  const lines = stripLatexAndQuoteArtifacts(rawText).split(/\r?\n/);
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = String(lines[i] || '').trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    if (/^\|.+\|$/.test(trimmed)) {
      const tableLines = [];
      while (
        i < lines.length &&
        /^\|.+\|$/.test(String(lines[i] || '').trim())
      ) {
        tableLines.push(String(lines[i]).trim());
        i += 1;
      }

      const parsedRows = tableLines
        .filter((row) => !/^\|[\s:|-]+\|$/.test(row))
        .map((row) =>
          row
            .slice(1, -1)
            .split('|')
            .map((cell) => cell.trim())
        );

      if (parsedRows.length > 0) {
        const headerRow = parsedRows[0];
        const bodyRows = parsedRows.slice(1);
        blocks.push(
          <div
            key={`tbl-${i}`}
            className="overflow-x-auto rounded-xl border border-amber-900/20 bg-white shadow-2xs"
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-amber-100/80">
                  {headerRow.map((cell, cIdx) => (
                    <th
                      key={cIdx}
                      className="border-b border-amber-900/15 px-3 py-2 font-black text-amber-950 whitespace-nowrap"
                    >
                      {renderInlineFormatting(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b border-stone-200/70 last:border-b-0 even:bg-amber-50/30"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3 py-2 leading-relaxed text-stone-800"
                      >
                        {renderInlineFormatting(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(
        <hr
          key={`hr-${i}`}
          className="my-2.5 border-t-2 border-dashed border-amber-900/15"
        />
      );
      i += 1;
      continue;
    }

    if (/^#{1,4}\s+/.test(trimmed)) {
      blocks.push(
        <div
          key={`h-${i}`}
          className="pt-1.5 pb-1 text-sm sm:text-base font-black text-amber-950 border-b border-stone-200"
        >
          {renderInlineFormatting(trimmed.replace(/^#{1,4}\s+/, ''))}
        </div>
      );
      i += 1;
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const m = trimmed.match(/^(\d+)\.\s+(.*)$/);
      blocks.push(
        <div
          key={`ol-${i}`}
          className="flex items-start gap-2 rounded-xl bg-white border border-stone-200/80 px-3 py-2 text-xs sm:text-sm"
        >
          <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-md bg-amber-800 px-1 text-[11px] font-black text-white shrink-0 mt-0.5">
            {m[1]}
          </span>
          <span className="flex-1 leading-7">{renderInlineFormatting(m[2])}</span>
        </div>
      );
      i += 1;
      continue;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      blocks.push(
        <div
          key={`ul-${i}`}
          className="flex items-start gap-2 rounded-xl bg-white border border-stone-200/80 px-3 py-2 text-xs sm:text-sm"
        >
          <span className="mt-2.5 h-2 w-2 rounded-full bg-amber-800 shrink-0" />
          <span className="flex-1 leading-7">
            {renderInlineFormatting(trimmed.replace(/^[-*•]\s+/, ''))}
          </span>
        </div>
      );
      i += 1;
      continue;
    }

    blocks.push(
      <p
        key={`p-${i}`}
        className="rounded-xl bg-white/90 border border-stone-200/70 px-3.5 py-2 text-xs sm:text-sm leading-7 text-stone-800"
      >
        {renderInlineFormatting(trimmed)}
      </p>
    );
    i += 1;
  }

  return <div className="space-y-2">{blocks}</div>;
}

function loadDraftsMap() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(ESSAY_DRAFTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveDraftsMap(map) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ESSAY_DRAFTS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // 忽略儲存空間上限例外
  }
}

function pickTopicSpecificStatutes(question) {
  if (
    question?.outline &&
    Array.isArray(question.outline.statutes) &&
    question.outline.statutes.length > 0
  ) {
    return question.outline.statutes;
  }

  const text = String(question?.question || question?.title || '');
  const matched = [];
  const add = (lawLabel) => {
    if (lawLabel && !matched.includes(lawLabel)) {
      matched.push(lawLabel);
    }
  };

  if (
    /公寓大廈|區分所有權|區分所有權人會議|管理委員會|管委會|規約|共用部分|專有部分|約定專用|管理費|公共基金|住戶|召集人|住戶大會/.test(
      text
    )
  ) {
    add('公寓大廈管理條例');
  }

  if (
    /消費者保護|消保法|定型化契約|審閱期|審閱期間|企業經營者|郵購買賣|訪問買賣|特種買賣/.test(
      text
    )
  ) {
    add('消費者保護法');
  }

  if (
    /公平交易|公平法|聯合行為|結合申報|獨占|不實廣告|欺罔|顯失公平|多層次傳銷/.test(
      text
    )
  ) {
    add('公平交易法');
  }

  if (
    /房屋稅|房屋現值|非自住|住家用|單一自住|公益出租|囤房|房屋稅條例/.test(
      text
    )
  ) {
    add('房屋稅條例');
  }

  if (
    /地價稅|累進起點|自用住宅用地|土地稅法第\s*9|土地稅法第\s*16|土地稅法第\s*17/.test(
      text
    )
  ) {
    add('土地稅法（地價稅相關條文）');
  }

  if (
    /土地增值稅|土增稅|漲價總數額|漲價數額|一生一次|一生一屋|重購退稅/.test(
      text
    )
  ) {
    add('土地稅法（土地增值稅相關條文）');
  }

  if (
    /契稅|買賣契|贈與契|典權契|交換契|分割契|占有契|契稅條例/.test(text)
  ) {
    add('契稅條例');
  }

  if (
    /房地合一|所得稅法|14\s*條之\s*4|14\s*條之\s*8|交易所得稅/.test(text)
  ) {
    add('所得稅法（房地合一稅相關條文）');
  }

  if (
    /平均地權|預售屋|紅單|限制換約|照價收買|實價登錄|申報登錄/.test(text)
  ) {
    add('平均地權條例');
  }

  if (/土地徵收|區段徵收|徵收補償/.test(text)) {
    add('土地徵收條例');
  }

  if (
    /34\s*條之\s*1|34-1|基地租用|建築房屋|優先購買權|外國人取得土地|耕地三七五/.test(
      text
    )
  ) {
    add('土地法');
  }

  if (
    /經紀業|經紀人|營業員|不動產說明書|營業保證金|委託契約|簽章|懲戒|申誡|停止執行業務|罰鍰/.test(
      text
    )
  ) {
    add('不動產經紀業管理條例');
  }

  if (
    /成本法|重置成本|重建成本|折舊|經濟耐用年數|比較法|區域因素|個別因素|收益法|淨收益|收益資本化率|土地開發分析|估價技術規則/.test(
      text
    )
  ) {
    add('不動產估價技術規則');
  }

  if (/租賃|租金|押金|承租|出租|破租賃|轉租/.test(text)) {
    add('民法（租賃契約相關條文）');
  }

  if (/抵押|最高限額|拍賣|清償|債權|保證/.test(text)) {
    add('民法（抵押權／擔保物權相關條文）');
  }

  if (
    /共有|應有部分|分割/.test(text) &&
    !/公寓大廈|區分所有權/.test(text)
  ) {
    add('民法（共有相關條文）');
  }

  if (/買賣|瑕疵擔保|物之瑕疵|解除契約|減少價金|價金|凶宅|燒炭/.test(text)) {
    add('民法（買賣與瑕疵擔保相關條文）');
  }

  if (
    /侵權|損害賠償|故意|過失|連帶/.test(text) &&
    !/經紀業|營業保證金|公寓大廈|管理委員會/.test(text)
  ) {
    add('民法（侵權行為相關條文）');
  }

  if (/物權變動|所有權移轉|善意受讓|無權處分|登記生效|758|759|767|948/.test(text)) {
    add('民法（物權變動相關條文）');
  }

  if (matched.length > 0) return matched;
  return ['依題幹爭點對照對應法規'];
}

function buildStaticOutline(question) {
  const issueText =
    question?.outline?.issue ||
    String(question?.question || question?.title || '').trim() ||
    '本題核心爭點與法條要件適用';

  const statutes = pickTopicSpecificStatutes(question);

  const fourSteps =
    Array.isArray(question?.outline?.fourSteps) &&
    question.outline.fourSteps.length === 4
      ? question.outline.fourSteps
      : [
          '第一段（爭點與前提）：點出本題核心爭點、當事人法律關係與適用前提。',
          '第二段（法源與要件）：針對本題爭點列出對應法條與構成要件、期間或比例門檻。',
          '第三段（涵攝與例外）：將題幹事實代入要件分析，並補充本題對應之例外或但書。',
          '第四段（結論與實務）：給出明確結論，並點出實務處理重點。',
        ];

  return {
    issue: issueText,
    statutes,
    fourSteps,
  };
}

export default function EssayScene({ onQuickSaveNote, db = null, currentTier = 'outer', onAiLimitBlocked, onGoMockEssay }) {
  const [selectedSubject, setSelectedSubject] = useState(CORE_SUBJECTS[0]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [expandedId, setExpandedId] = useState('');
  const [draftsMap, setDraftsMap] = useState(loadDraftsMap);
  const [handwriteMap, setHandwriteMap] = useState(loadHandwriteMap);
  const [handwriteSaveWarnKey, setHandwriteSaveWarnKey] = useState('');
  const [savedId, setSavedId] = useState('');
  const [pendingClearDraftKey, setPendingClearDraftKey] = useState('');

  const [aiResultMap, setAiResultMap] = useState({});
  const [aiLoadingId, setAiLoadingId] = useState('');
  const [aiErrorMap, setAiErrorMap] = useState({});
  const requestSeqRef = useRef(0);

  useEffect(() => {
    setDraftsMap(loadDraftsMap());
  }, []);

  const filteredQuestions = useMemo(() => {
    const kw = String(searchKeyword || '').trim().toLowerCase();
    return ESSAY_QUESTIONS.filter((q, idx) => {
      if (!q) return false;
      if (selectedSubject && q.subject !== selectedSubject) {
        return false;
      }
      if (kw) {
        const hay = `${q.id || idx} ${q.year || ''} ${q.subject || ''} ${
          q.question || ''
        } ${q.title || ''}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [selectedSubject, searchKeyword]);

  const handleDraftChange = (qKey, nextVal) => {
    const nextMap = {
      ...draftsMap,
      [qKey]: nextVal,
    };
    setDraftsMap(nextMap);
    saveDraftsMap(nextMap);
  };

  // 手寫紙按「送到作答區」：每一頁圖片進作答區，AI 批改直接看手寫
  const handleSendHandwrite = (qKey, images) => {
    const nextMap = { ...handwriteMap, [qKey]: images };
    setHandwriteMap(nextMap);
    setHandwriteSaveWarnKey(saveHandwriteMap(nextMap) ? '' : qKey);
    window.setTimeout(() => {
      document
        .getElementById(`answer-area-${qKey}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  const handleRemoveHandwrite = (qKey) => {
    const nextMap = { ...handwriteMap };
    delete nextMap[qKey];
    setHandwriteMap(nextMap);
    saveHandwriteMap(nextMap);
    setHandwriteSaveWarnKey('');
  };

  const handleAskEssayAi = async (q, qKey, idx, draftText, mode = 'analyze') => {
    if (!q || aiLoadingId === qKey) return;
    setAiErrorMap((prev) => ({ ...prev, [qKey]: '' }));

    if (!callEssayMasterAi) {
      setAiErrorMap((prev) => ({
        ...prev,
        [qKey]: '夫子暫時忙碌，請稍後再試',
      }));
      return;
    }

    // v3 AI 每日上限：與藏經閣共用同一份每日次數，送出前先扣、失敗退回。
    const gate = consumeEssayAiUse({ tier: currentTier });
    if (!gate.ok) {
      setAiErrorMap((prev) => ({ ...prev, [qKey]: gate.message }));
      onAiLimitBlocked?.({
        message: gate.message,
        redeemItem: 'essayReview',
        redeemCost: 20,
        retry: () => handleAskEssayAi(q, qKey, idx, draftText, mode),
      });
      return;
    }
    trackAiCall(db, mode === 'review' ? 'essay_review' : 'essay');

    const currentSeq = ++requestSeqRef.current;
    setAiLoadingId(qKey);

    try {
      const res = await callEssayMasterAi({
        year: q.year || '',
        subject: q.subject || '不動產經紀人申論題',
        questionNum: q.questionNum || q.num || `第 ${idx + 1} 題`,
        questionText: q.question || q.title || '',
        userDraft: mode === 'review' ? draftText || '' : '',
        userDraftImages: mode === 'review' ? handwriteMap[qKey] || [] : [],
        onProgress: (partial) => {
          if (currentSeq !== requestSeqRef.current || !partial) return;
          setAiResultMap((prev) => ({
            ...prev,
            [qKey]: { ...partial, usedModel: 'AI 生成' },
          }));
        },
      });

      if (currentSeq !== requestSeqRef.current) return;

      if (!res?.structuredAnswer && !res?.teachingAnalysis) {
        throw new Error('夫子暫時忙碌，請稍後再試');
      }

      setAiResultMap((prev) => ({
        ...prev,
        [qKey]: { ...res, usedModel: 'AI 生成', streaming: false },
      }));
    } catch {
      if (currentSeq !== requestSeqRef.current) return;
      refundEssayAiUse({ usedCredit: gate.usedCredit, creditKind: gate.creditKind });
      setAiErrorMap((prev) => ({
        ...prev,
        [qKey]: '夫子暫時忙碌，請稍後再試',
      }));
    } finally {
      if (currentSeq === requestSeqRef.current) {
        setAiLoadingId('');
      }
    }
  };

  const handleCancelAiRequest = () => {
    requestSeqRef.current += 1;
    setAiLoadingId('');
  };

  const handleSaveDraftToNotes = async (q, qKey, draftText, aiRes) => {
    if (typeof onQuickSaveNote !== 'function') return;
    const outline = buildStaticOutline(q);
    const snippet = [
      `【申論練習｜${q.subject || '專業考科'} ${q.year ? `（${q.year}）` : ''}】`,
      `題目：${q.question || q.title || ''}`,
      `爭點：${outline.issue}`,
      `相關法條：${outline.statutes.join('、')}`,
      draftText ? `我的作答草稿：\n${draftText}` : '',
      aiRes?.structuredAnswer ? `國考結構式擬答：\n${aiRes.structuredAnswer}` : '',
      aiRes?.teachingAnalysis ? `AI 夫子教學解析：\n${aiRes.teachingAnalysis}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    await onQuickSaveNote(snippet, { subject: q.subject });
    setSavedId(qKey);
    setTimeout(() => setSavedId(''), 2000);
  };

  const hasFilterOrSearch = Boolean(String(searchKeyword || '').trim());

  // 明顯入口：展開第一題並捲到作答草稿區聚焦，使用者不用自己找批改在哪
  const startWritingFirst = () => {
    const first = filteredQuestions[0];
    if (!first) return;
    const qKey = String(first.id || 'essay-0');
    setExpandedId(qKey);
    window.setTimeout(() => {
      const el = document.getElementById(`draft-${qKey}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus({ preventScroll: true });
      }
    }, 80);
  };

  const handleClearSearch = () => {
    setSearchKeyword('');
  };

  return (
    <div className="space-y-4">
      <section className="rounded-2xl sm:rounded-3xl border-2 border-amber-900/20 bg-white p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/10 pb-3">
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <Feather className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
            <h1 className="text-base sm:text-xl font-black text-amber-950 leading-snug break-words">
              翰林申論閣．四段架構與草稿
            </h1>
          </div>
          <span className="rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-black text-amber-950 whitespace-nowrap">
            共 {filteredQuestions.length} 題
          </span>
        </div>

        {/* 申論作答 AI 批改明顯入口：原本批改藏在展開題目內，使用者找不到 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-2xl border-2 border-sky-700/30 bg-sky-50 p-4 space-y-2">
            <div className="text-sm sm:text-base font-black text-sky-950">✍️ 寫申論作答・請 AI 批改</div>
            <p className="text-xs sm:text-sm leading-relaxed text-stone-700 text-justify [text-justify:inter-ideograph]">
              選一題展開，打開「手寫作答紙」直接用手指或觸控筆寫完整答案，寫好按「送到作答區」，再按「請 AI 批改我的作答」，夫子會直接看你的手寫逐段批改。也可以打字作答，或兩種一起用。草稿自動暫存，不用一次寫完。
            </p>
            <button type="button" onClick={startWritingFirst} disabled={filteredQuestions.length === 0}
              className="w-full min-h-[44px] rounded-xl bg-sky-800 px-4 py-2 text-sm font-black text-white shadow hover:bg-sky-900 disabled:opacity-50 cursor-pointer">
              開始寫第一題 →
            </button>
          </div>
          <div className="rounded-2xl border-2 border-amber-900/25 bg-[#fffaf0] p-4 space-y-2">
            <div className="text-sm sm:text-base font-black text-amber-950">⏱️ 申論限時寫作・AI 評分</div>
            <p className="text-xs sm:text-sm leading-relaxed text-stone-700 text-justify [text-justify:inter-ideograph]">
              想練考試節奏：隨機抽歷屆申論，15／25／40 分鐘限時寫完交卷，AI 依破題、法規、涵攝、結論四面向給 100 分制評分。
            </p>
            <button type="button" onClick={() => onGoMockEssay?.()}
              className="w-full min-h-[44px] rounded-xl bg-amber-900 px-4 py-2 text-sm font-black text-amber-50 shadow hover:bg-amber-950 cursor-pointer">
              去限時寫作・AI 評分 →
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {CORE_SUBJECTS.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => setSelectedSubject(subj)}
                className={`min-h-[40px] h-full w-full inline-flex items-center justify-center text-center rounded-xl px-2 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-amber-900 text-amber-50'
                    : 'bg-[#fffaf0] text-stone-800 border border-amber-900/15 hover:bg-amber-100/70'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="搜尋申論題目關鍵字、年度或爭點..."
              className="w-full min-h-[40px] rounded-xl border border-stone-300 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:border-amber-700 focus:outline-none"
            />
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-amber-900/20 bg-[#fffdf8] p-8 text-center space-y-3">
            <div className="text-sm font-black text-amber-950">
              {ESSAY_QUESTIONS.length === 0
                ? '目前尚未載入申論題目清單'
                : '找不到符合目前搜尋或篩選條件的申論題目'}
            </div>
            <p className="text-xs text-stone-600">
              可嘗試更換關鍵字，或點選下方按鈕重設搜尋條件。
            </p>
            {hasFilterOrSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl bg-amber-900 px-4 py-2 text-xs font-black text-amber-50 hover:bg-amber-950 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                <span>清除搜尋</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredQuestions.map((q, idx) => {
              const qKey = String(q.id || `essay-${idx}`);
              const isOpen = expandedId === qKey;
              const outline = buildStaticOutline(q);
              const draftText = draftsMap[qKey] || '';
              const charCount = draftText.length;
              const handwriteImages = handwriteMap[qKey] || [];
              const hasAnswer = draftText.trim().length > 0 || handwriteImages.length > 0;
              const aiRes = aiResultMap[qKey] || null;
              const aiErr = aiErrorMap[qKey] || '';
              const isAiLoading = aiLoadingId === qKey;

              return (
                <article
                  key={qKey}
                  className="rounded-2xl border-2 border-amber-900/15 bg-[#fffdf9] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) => (prev === qKey ? '' : qKey))
                    }
                    className="w-full text-left p-4 flex items-start justify-between gap-3 hover:bg-amber-50/50 transition cursor-pointer"
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-950">
                          第 {idx + 1} 題
                        </span>
                        {q.subject && (
                          <span className="rounded-full bg-amber-900/10 px-2.5 py-0.5 text-amber-900">
                            {q.subject}
                          </span>
                        )}
                        {q.year && (
                          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-stone-700">
                            {q.year}
                          </span>
                        )}
                        {draftText.trim().length > 0 && (
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-900 font-black">
                            草稿 {charCount} 字
                          </span>
                        )}
                        {handwriteImages.length > 0 && (
                          <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-sky-900 font-black">
                            手寫作答 {handwriteImages.length} 頁
                          </span>
                        )}
                        {aiRes && (
                          <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-sky-900 font-black">
                            {aiRes.streaming ? 'AI 生成中…' : '已有 AI 解析'}
                          </span>
                        )}
                        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-sky-900 font-black">
                          ✍️ 點開寫作答・AI 批改
                        </span>
                      </div>
                      <div className="text-sm font-black text-stone-900 leading-relaxed text-justify [text-justify:inter-ideograph]">
                        {q.question || q.title || `申論題目 ${idx + 1}`}
                      </div>
                    </div>

                    <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-amber-900/20 bg-white text-amber-950">
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-amber-900/15 bg-white p-4 sm:p-5 space-y-4">
                      <div className="rounded-2xl border border-amber-900/20 bg-[#fffaf0] p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1.5 text-xs font-black text-amber-950">
                            <BookOpen className="h-4 w-4 text-amber-800 shrink-0" />
                            <span>預置靜態答題架構（免消耗 AI 額度）</span>
                          </div>

                          <div className="flex items-center gap-1.5 flex-wrap">
                            <button
                              type="button"
                              onClick={() =>
                                handleAskEssayAi(q, qKey, idx, draftText, 'analyze')
                              }
                              disabled={isAiLoading}
                              className="min-h-[36px] inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-900 to-amber-800 px-3.5 py-1.5 text-xs font-black text-amber-50 shadow hover:brightness-110 disabled:opacity-60 cursor-pointer whitespace-nowrap"
                            >
                              {isAiLoading ? (
                                <>
                                  <RefreshCw className="h-3.5 w-3.5 animate-spin shrink-0" />
                                  <span>夫子解析中...</span>
                                </>
                              ) : (
                                <>
                                  <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                                  <span>
                                    {aiRes ? '重新請夫子解析申論' : '請夫子解析申論'}
                                  </span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleAskEssayAi(q, qKey, idx, draftText, 'review')
                              }
                              disabled={isAiLoading || !hasAnswer}
                              title={hasAnswer ? '請 AI 批改我的作答' : '先手寫送到作答區，或在下方打字寫擬答'}
                              className="min-h-[36px] inline-flex items-center gap-1 rounded-xl border border-sky-700/35 bg-sky-50 px-3 py-1.5 text-xs font-black text-sky-950 hover:bg-sky-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                            >
                              <span>✍️ 請 AI 批改我的作答</span>
                            </button>

                            {isAiLoading && (
                              <button
                                type="button"
                                onClick={handleCancelAiRequest}
                                className="min-h-[36px] inline-flex items-center gap-1 rounded-xl border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-black text-rose-900 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                              >
                                <XCircle className="h-3.5 w-3.5 shrink-0" />
                                <span>取消等待</span>
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="rounded-xl bg-white border border-amber-900/10 p-3 space-y-1">
                          <div className="text-[11px] font-black text-amber-800">
                            核心爭點
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-stone-900 leading-relaxed text-justify [text-justify:inter-ideograph]">
                            {outline.issue}
                          </div>
                        </div>

                        <div className="rounded-xl bg-white border border-amber-900/10 p-3 space-y-1.5">
                          <div className="inline-flex items-center gap-1 text-[11px] font-black text-amber-800">
                            <BookOpen className="h-3.5 w-3.5 shrink-0" />
                            <span>相關法條</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {outline.statutes.map((st, sIdx) => (
                              <span
                                key={sIdx}
                                className="rounded-lg bg-amber-100/80 border border-amber-300/70 px-2.5 py-1 text-xs font-extrabold text-amber-950"
                              >
                                {st}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="text-[11px] font-black text-amber-800">
                            四段式作答結構提示
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {outline.fourSteps.map((stepText, stIdx) => (
                              <div
                                key={stIdx}
                                className="rounded-xl bg-white border border-amber-900/10 p-3 text-xs leading-relaxed text-stone-800 text-justify [text-justify:inter-ideograph]"
                              >
                                {stepText}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {aiErr && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs font-bold text-rose-900 break-words">
                          {aiErr}
                        </div>
                      )}

                      {aiRes && (
                        <div className="space-y-4">
                          {!aiRes.streaming && (
                            <div className="flex justify-center">
                              <Mascot pose="complete" className="w-24" message="申論解析好了，夫子批改在下面。" />
                            </div>
                          )}
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50/90 px-3 py-2 text-[11px] font-black text-amber-950">
                            <span className="inline-flex items-center gap-1.5">
                              <AlertTriangle className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                              <span>AI 生成，請對照條文原文與考科法規</span>
                            </span>
                            <span className="text-sky-900">
                              AI 生成{aiRes.streaming ? '（生成中…）' : ''}
                            </span>
                          </div>

                          {aiRes.structuredAnswer && (
                            <div className="rounded-2xl border-2 border-amber-900/20 bg-gradient-to-b from-[#fffdf7] to-[#fbf3e2]/70 p-4 sm:p-5 space-y-3">
                              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-0.5 text-[11px] font-black text-amber-950">
                                <Sparkles className="h-3.5 w-3.5 text-amber-800 shrink-0" />
                                <span>國家考試申論結構式擬答</span>
                              </div>
                              <EssayMarkdownContent rawText={aiRes.structuredAnswer} />
                            </div>
                          )}

                          {aiRes.teachingAnalysis && (
                            <div className="rounded-2xl border-2 border-sky-900/20 bg-gradient-to-b from-sky-50/60 to-white p-4 sm:p-5 space-y-3">
                              <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 border border-sky-300 px-3 py-0.5 text-[11px] font-black text-sky-950">
                                <BookOpen className="h-3.5 w-3.5 text-sky-800 shrink-0" />
                                <span>AI 夫子教學解析</span>
                              </div>
                              <EssayMarkdownContent rawText={aiRes.teachingAnalysis} />
                            </div>
                          )}
                        </div>
                      )}

                      <HandwritingPad
                        storageKey={`qbro_essay_handwrite_v1:${qKey}`}
                        onSendToAnswer={(images) => handleSendHandwrite(qKey, images)}
                      />

                      <div id={`answer-area-${qKey}`} className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label
                            htmlFor={`draft-${qKey}`}
                            className="inline-flex items-center gap-1.5 text-xs font-black text-amber-950"
                          >
                            <FileText className="h-4 w-4 text-amber-800 shrink-0" />
                            <span>作答區（手寫或打字都可以，自動暫存本機）</span>
                          </label>
                          <span className="text-xs font-extrabold text-stone-600">
                            {handwriteImages.length > 0 ? `手寫 ${handwriteImages.length} 頁・` : ''}打字 {charCount} 字
                          </span>
                        </div>

                        {handwriteImages.length > 0 && (
                          <div className="rounded-2xl border-2 border-sky-700/30 bg-sky-50 p-3 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-black text-sky-950">
                                ✍️ 我的手寫作答（共 {handwriteImages.length} 頁，AI 批改會直接看這幾頁）
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveHandwrite(qKey)}
                                className="min-h-[34px] rounded-xl border border-stone-300 bg-white px-3 py-1 text-xs font-bold text-stone-600 hover:bg-stone-100 cursor-pointer"
                              >
                                移除手寫作答
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {handwriteImages.map((src, i) => (
                                <img
                                  key={i}
                                  src={src}
                                  alt={`手寫作答第 ${i + 1} 頁`}
                                  className="w-full rounded-xl border border-sky-900/20 bg-white"
                                />
                              ))}
                            </div>
                            {handwriteSaveWarnKey === qKey && (
                              <p className="text-[11px] font-bold text-red-800">
                                這台裝置空間不足，手寫圖這次先放在畫面上，重新整理可能不見；建議先按 AI 批改，或清掉舊草稿再送一次。
                              </p>
                            )}
                            <p className="text-[11px] font-bold text-stone-500">
                              想改答案：回上方手寫紙修改，再按一次「送到作答區」就會換成新版。下方打字區可補充說明，兩邊會一起送批改。
                            </p>
                          </div>
                        )}

                        <textarea
                          id={`draft-${qKey}`}
                          value={draftText}
                          onChange={(e) => handleDraftChange(qKey, e.target.value)}
                          rows={7}
                          placeholder="打字作答，或補充手寫答案的說明：一、爭點與前提；二、法源條號與要件；三、涵攝與例外；四、結論..."
                          className="w-full rounded-2xl border-2 border-amber-900/20 bg-[#fffdf9] p-3.5 text-sm leading-7 text-stone-800 focus:border-amber-700 focus:outline-none"
                        />

                        <button
                          type="button"
                          onClick={() => handleAskEssayAi(q, qKey, idx, draftText, 'review')}
                          disabled={isAiLoading || !hasAnswer}
                          className="w-full min-h-[48px] rounded-2xl bg-sky-800 px-4 py-2.5 text-sm sm:text-base font-black text-white shadow hover:bg-sky-900 disabled:opacity-50 cursor-pointer"
                        >
                          {isAiLoading
                            ? '夫子批改中…'
                            : !hasAnswer
                              ? '✍️ 先手寫送到作答區（或打字），再請 AI 批改'
                              : handwriteImages.length > 0
                                ? '✍️ 請 AI 看我的手寫作答批改'
                                : '✍️ 請 AI 批改我的作答'}
                        </button>
                        <p className="text-[11px] font-bold text-stone-500">
                          批改會用 AI 每日次數（與藏經閣共用），失敗自動退回；手寫圖會送給 AI 辨識批改，字寫清楚一點更準。批改結果顯示在本題上方解析區。
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => draftText && setPendingClearDraftKey(qKey)}
                            className="min-h-[34px] rounded-xl border border-stone-300 bg-white px-3 py-1 text-xs font-bold text-stone-600 hover:bg-stone-100 cursor-pointer"
                          >
                            清空本題草稿
                          </button>

                          {typeof onQuickSaveNote === 'function' && (
                            <button
                              type="button"
                              onClick={() =>
                                handleSaveDraftToNotes(q, qKey, draftText, aiRes)
                              }
                              className="min-h-[36px] inline-flex items-center gap-1 rounded-xl border border-emerald-700/35 bg-emerald-50 px-3.5 py-1.5 text-xs font-black text-emerald-950 hover:bg-emerald-100 cursor-pointer"
                            >
                              <BookmarkPlus className="h-3.5 w-3.5 shrink-0" />
                              <span>
                                {savedId === qKey
                                  ? '已收錄至秘笈'
                                  : '收錄架構、草稿與解析至秘笈'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
      <ConfirmDialog
        open={!!pendingClearDraftKey}
        title="清空本題草稿？"
        message="草稿清空後無法復原，確定要清空嗎？"
        confirmText="確認清空"
        cancelText="取消，保留草稿"
        onCancel={() => setPendingClearDraftKey('')}
        onConfirm={() => {
          handleDraftChange(pendingClearDraftKey, '');
          setPendingClearDraftKey('');
        }}
      />
    </div>
  );
}
