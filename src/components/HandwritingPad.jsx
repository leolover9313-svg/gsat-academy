import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  PenLine,
  Eraser,
  Undo2,
  Redo2,
  Trash2,
  Download,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  SendHorizonal,
  CheckCircle2,
} from 'lucide-react';

// 手寫作答紙：整張紙大小、多頁，手指／滑鼠／觸控筆直接寫完整申論答案。
// 寫好按「送到作答區」，每一頁會變成圖片放進下方作答區，AI 批改直接看手寫圖。
// 筆跡以相對座標存本機，每題一份；舊版單頁草稿會自動變成第 1 頁。
const COLORS = [
  { id: 'ink', label: '墨色', value: '#292524' },
  { id: 'blue', label: '藍色', value: '#1d4ed8' },
  { id: 'red', label: '紅色', value: '#b91c1c' },
  { id: 'green', label: '綠色', value: '#047857' },
];
const WIDTHS = [
  { id: 'thin', label: '細', value: 2 },
  { id: 'mid', label: '中', value: 3.5 },
  { id: 'thick', label: '粗', value: 6 },
];
const PAPERS = [
  { id: 'lined', label: '橫線紙' },
  { id: 'grid', label: '方格紙' },
  { id: 'blank', label: '空白紙' },
];
const MAX_PAGES = 6;

function loadPages(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) return [parsed]; // 舊版單頁草稿
    if (parsed && Array.isArray(parsed.pages) && parsed.pages.length) {
      return parsed.pages.map((p) => (Array.isArray(p) ? p : []));
    }
    return [[]];
  } catch {
    return [[]];
  }
}

function drawStrokes(ctx, strokes, w, h) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const s of strokes) {
    if (!s.points?.length) continue;
    ctx.globalCompositeOperation = s.tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = s.color || '#292524';
    ctx.beginPath();
    s.points.forEach((p, i) => {
      const x = p.x * w;
      const y = p.y * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    const scale = w / 800;
    ctx.lineWidth = Math.max(1, (s.width || 3.5) * scale * (s.tool === 'eraser' ? 5 : 1));
    if (s.points.length === 1) ctx.lineTo(s.points[0].x * w + 0.1, s.points[0].y * h + 0.1);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
}

export default function HandwritingPad({ storageKey, title = '手寫作答紙', onSendToAnswer }) {
  const [open, setOpen] = useState(false);
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState(COLORS[0].value);
  const [width, setWidth] = useState(WIDTHS[1].value);
  const [paper, setPaper] = useState('lined');
  const [stylusOnly, setStylusOnly] = useState(false);
  const [pages, setPages] = useState(() => loadPages(storageKey));
  const [pageIdx, setPageIdx] = useState(0);
  const [redoStack, setRedoStack] = useState([]);
  const [confirmClear, setConfirmClear] = useState(false);
  const [sentMsg, setSentMsg] = useState('');
  const canvasRef = useRef(null);
  const drawingRef = useRef(null);
  const pagesRef = useRef(pages);
  pagesRef.current = pages;
  const pageIdxRef = useRef(pageIdx);
  pageIdxRef.current = pageIdx;

  const strokes = pages[pageIdx] || [];
  const totalStrokes = pages.reduce((n, p) => n + p.length, 0);
  const writtenPages = pages.filter((p) => p.length > 0).length;

  const drawAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawStrokes(ctx, pagesRef.current[pageIdxRef.current] || [], canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.round(rect.width * dpr));
      canvas.height = Math.max(300, Math.round(rect.height * dpr));
      drawAll();
    };
    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener('orientationchange', resize);
    return () => {
      ro?.disconnect();
      window.removeEventListener('orientationchange', resize);
    };
  }, [open, drawAll]);

  useEffect(() => {
    if (open) drawAll();
  }, [pages, pageIdx, open, drawAll]);

  const persist = (nextPages) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ pages: nextPages }));
    } catch {
      // 本機空間滿了就先不存，不擋書寫
    }
  };

  const updatePage = (updater) => {
    setPages((prev) => {
      const next = prev.map((p, i) => (i === pageIdxRef.current ? updater(p) : p));
      persist(next);
      return next;
    });
  };

  const pointFromEvent = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
      p: e.pressure > 0 ? e.pressure : 0.5,
    };
  };

  const onPointerDown = (e) => {
    if (stylusOnly && e.pointerType !== 'pen') return;
    e.preventDefault();
    canvasRef.current.setPointerCapture?.(e.pointerId);
    drawingRef.current = {
      tool,
      color,
      width: tool === 'eraser' ? width : width * (e.pointerType === 'pen' && e.pressure > 0 ? 0.6 + e.pressure : 1),
      points: [pointFromEvent(e)],
    };
    const stroke = drawingRef.current;
    setPages((prev) => prev.map((p, i) => (i === pageIdxRef.current ? [...p, stroke] : p)));
    setRedoStack([]);
    setConfirmClear(false);
    setSentMsg('');
  };

  const onPointerMove = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of events) drawingRef.current.points.push(pointFromEvent(ev));
    drawAll();
  };

  const endStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = null;
    persist(pagesRef.current);
  };

  const undo = () => {
    if (!strokes.length) return;
    setRedoStack((r) => [strokes[strokes.length - 1], ...r]);
    updatePage((p) => p.slice(0, -1));
  };

  const redo = () => {
    if (!redoStack.length) return;
    const [first, ...rest] = redoStack;
    setRedoStack(rest);
    updatePage((p) => [...p, first]);
  };

  const clearPage = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setRedoStack([]);
    setConfirmClear(false);
    updatePage(() => []);
  };

  const goPage = (idx) => {
    setPageIdx(Math.min(pages.length - 1, Math.max(0, idx)));
    setRedoStack([]);
    setConfirmClear(false);
  };

  const addPage = () => {
    if (pages.length >= MAX_PAGES) return;
    const next = [...pages, []];
    setPages(next);
    persist(next);
    setPageIdx(next.length - 1);
    setRedoStack([]);
    setSentMsg('');
  };

  // 把每一頁有寫字的紙輸出成圖片（白底＋淡橫線，AI 看得清楚）
  const renderPageImages = () => {
    const W = 1000;
    const H = 1250;
    return pages
      .filter((p) => p.length > 0)
      .map((pageStrokes) => {
        const out = document.createElement('canvas');
        out.width = W;
        out.height = H;
        const ctx = out.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);
        if (paper !== 'blank') {
          ctx.strokeStyle = 'rgba(180,83,9,0.16)';
          ctx.lineWidth = 1;
          const step = paper === 'grid' ? 42 : 54;
          for (let y = step; y < H; y += step) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
            ctx.stroke();
          }
          if (paper === 'grid') {
            for (let x = step; x < W; x += step) {
              ctx.beginPath();
              ctx.moveTo(x, 0);
              ctx.lineTo(x, H);
              ctx.stroke();
            }
          }
        }
        drawStrokes(ctx, pageStrokes, W, H);
        return out.toDataURL('image/jpeg', 0.85);
      });
  };

  const sendToAnswer = () => {
    const images = renderPageImages();
    if (!images.length || typeof onSendToAnswer !== 'function') return;
    onSendToAnswer(images);
    setSentMsg(`已送到作答區（${images.length} 頁），往下捲到作答區就能按 AI 批改。`);
  };

  const downloadPng = () => {
    const images = renderPageImages();
    if (!images.length) return;
    const a = document.createElement('a');
    a.href = images[Math.min(pageIdx, images.length - 1)];
    a.download = '申論手寫作答.jpg';
    a.click();
  };

  const paperStyle =
    paper === 'lined'
      ? {
          backgroundColor: '#fffdf9',
          backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0, transparent 43px, rgba(180,83,9,0.18) 43px, rgba(180,83,9,0.18) 44px)',
        }
      : paper === 'grid'
        ? {
            backgroundColor: '#fffdf9',
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0, transparent 33px, rgba(180,83,9,0.14) 33px, rgba(180,83,9,0.14) 34px), repeating-linear-gradient(to right, transparent 0, transparent 33px, rgba(180,83,9,0.14) 33px, rgba(180,83,9,0.14) 34px)',
          }
        : { backgroundColor: '#fffdf9' };

  const chip = (active) =>
    `min-h-[40px] h-full w-full inline-flex items-center justify-center text-center rounded-xl px-2 py-1.5 text-xs font-extrabold transition cursor-pointer ${
      active ? 'bg-amber-900 text-amber-50' : 'bg-white text-stone-800 border border-amber-900/20 hover:bg-amber-100/70'
    }`;

  return (
    <div className="rounded-2xl border-2 border-amber-900/20 bg-[#fffaf0] p-3 space-y-2.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full min-h-[48px] rounded-xl bg-amber-900 px-4 py-2.5 text-sm sm:text-base font-black text-amber-50 shadow hover:bg-amber-950 cursor-pointer inline-flex items-center justify-center gap-2"
      >
        <PenLine className="h-5 w-5 shrink-0" />
        <span>{open ? `收起${title}` : `打開${title}・直接手寫完整答案`}</span>
        {open ? <ChevronUp className="h-5 w-5 shrink-0" /> : <ChevronDown className="h-5 w-5 shrink-0" />}
      </button>
      {!open && (
        <p className="text-[11px] font-bold text-stone-500 text-center">
          整張紙、多頁，直接用手指或觸控筆寫答案；寫好按「送到作答區」，AI 直接看你的手寫批改，不用再打字。
          {totalStrokes > 0 ? ` 本題已寫 ${writtenPages} 頁。` : ''}
        </p>
      )}
      {open && (
        <>
          <div className="grid grid-cols-4 gap-1.5">
            <button type="button" onClick={() => setTool('pen')} className={chip(tool === 'pen')}>
              <PenLine className="h-4 w-4 mr-1 shrink-0" />筆
            </button>
            <button type="button" onClick={() => setTool('eraser')} className={chip(tool === 'eraser')}>
              <Eraser className="h-4 w-4 mr-1 shrink-0" />橡皮擦
            </button>
            <button type="button" onClick={undo} disabled={!strokes.length} className={`${chip(false)} disabled:opacity-40`}>
              <Undo2 className="h-4 w-4 mr-1 shrink-0" />復原
            </button>
            <button type="button" onClick={redo} disabled={!redoStack.length} className={`${chip(false)} disabled:opacity-40`}>
              <Redo2 className="h-4 w-4 mr-1 shrink-0" />重做
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setColor(c.value);
                  setTool('pen');
                }}
                className={chip(tool === 'pen' && color === c.value)}
              >
                <span className="inline-block h-3.5 w-3.5 rounded-full border border-stone-400 mr-1 shrink-0" style={{ backgroundColor: c.value }} />
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {WIDTHS.map((w) => (
              <button key={w.id} type="button" onClick={() => setWidth(w.value)} className={chip(width === w.value)}>
                筆粗：{w.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {PAPERS.map((p) => (
              <button key={p.id} type="button" onClick={() => setPaper(p.id)} className={chip(paper === p.id)}>
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-1.5 items-stretch">
            <button type="button" onClick={() => goPage(pageIdx - 1)} disabled={pageIdx === 0} className={`${chip(false)} disabled:opacity-40`}>
              <ChevronLeft className="h-4 w-4 shrink-0" />上一頁
            </button>
            <div className="min-h-[40px] h-full w-full inline-flex items-center justify-center text-center rounded-xl px-2 py-1.5 text-xs font-black bg-amber-100 text-amber-950 border border-amber-900/20">
              第 {pageIdx + 1}／{pages.length} 頁
            </div>
            <button
              type="button"
              onClick={() => goPage(pageIdx + 1)}
              disabled={pageIdx >= pages.length - 1}
              className={`${chip(false)} disabled:opacity-40`}
            >
              下一頁<ChevronRight className="h-4 w-4 shrink-0" />
            </button>
            <button type="button" onClick={addPage} disabled={pages.length >= MAX_PAGES} className={`${chip(false)} disabled:opacity-40`}>
              <Plus className="h-4 w-4 mr-1 shrink-0" />加一頁
            </button>
          </div>

          <div className="mx-auto w-full max-w-[640px]">
            <canvas
              ref={canvasRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endStroke}
              onPointerCancel={endStroke}
              onPointerLeave={endStroke}
              className="w-full aspect-[4/5] rounded-2xl border-2 border-amber-900/25 shadow-inner"
              style={{ ...paperStyle, touchAction: 'none', cursor: tool === 'eraser' ? 'cell' : 'crosshair' }}
              aria-label="手寫作答紙，用手指、滑鼠或觸控筆書寫完整答案"
            />
          </div>

          <button
            type="button"
            onClick={sendToAnswer}
            disabled={writtenPages === 0}
            className="w-full min-h-[52px] rounded-2xl bg-sky-800 px-4 py-3 text-sm sm:text-base font-black text-white shadow hover:bg-sky-900 disabled:opacity-50 cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <SendHorizonal className="h-5 w-5 shrink-0" />
            <span>
              {writtenPages === 0
                ? '先在紙上寫答案，再送到作答區'
                : `寫好了，送到作答區（共 ${writtenPages} 頁）`}
            </span>
          </button>
          {sentMsg && (
            <p className="flex items-center justify-center gap-1.5 text-xs font-black text-emerald-800 text-center">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {sentMsg}
            </p>
          )}

          <div className="grid grid-cols-3 gap-1.5">
            <button type="button" onClick={() => setStylusOnly((v) => !v)} className={chip(stylusOnly)}>
              只接受觸控筆{stylusOnly ? '：開' : '：關'}
            </button>
            <button type="button" onClick={downloadPng} disabled={writtenPages === 0} className={`${chip(false)} disabled:opacity-40`}>
              <Download className="h-4 w-4 mr-1 shrink-0" />存成圖片
            </button>
            <button
              type="button"
              onClick={clearPage}
              disabled={!strokes.length}
              className={`min-h-[40px] h-full w-full inline-flex items-center justify-center text-center rounded-xl px-2 py-1.5 text-xs font-extrabold transition cursor-pointer disabled:opacity-40 ${
                confirmClear ? 'bg-red-700 text-white' : 'bg-white text-red-800 border border-red-300 hover:bg-red-50'
              }`}
            >
              <Trash2 className="h-4 w-4 mr-1 shrink-0" />
              {confirmClear ? '再按一次確定清空本頁' : '清空本頁'}
            </button>
          </div>
          <p className="text-[11px] font-bold text-stone-500 leading-relaxed">
            一頁寫不完就「加一頁」（最多 {MAX_PAGES} 頁）。平板用觸控筆可開「只接受觸控筆」防手掌誤觸。送到作答區後，AI 批改會直接讀你的手寫；字寫清楚一點，辨識更準。筆跡自動存在這台裝置。
          </p>
        </>
      )}
    </div>
  );
}
