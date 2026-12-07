"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ExternalLink, Maximize2, Minimize2, MoveHorizontal, ZoomIn, ZoomOut } from "lucide-react";
import { asset } from "@/content/company";

/* Minimal structural types so we don't depend on pdfjs-dist type exports at build time. */
type PdfViewport = { width: number; height: number };
type PdfRenderTask = { promise: Promise<void>; cancel: () => void };
type PdfPage = { getViewport: (o: { scale: number }) => PdfViewport; render: (o: { canvasContext: CanvasRenderingContext2D; viewport: PdfViewport; transform?: number[] }) => PdfRenderTask };
type PdfDoc = { numPages: number; getPage: (n: number) => Promise<PdfPage>; destroy: () => Promise<void> };

const MIN = 0.4;
const MAX = 3;
const STEP = 0.2;

function PdfPageCanvas({ doc, num, scale, width, height, root }: { doc: PdfDoc; num: number; scale: number; width: number; height: number; root: HTMLDivElement | null }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !root) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { root, rootMargin: "1200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [root]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!visible || !canvas) return;
    let cancelled = false;
    let task: PdfRenderTask | null = null;
    (async () => {
      const page = await doc.getPage(num);
      if (cancelled) return;
      const viewport = page.getViewport({ scale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      task = page.render({ canvasContext: ctx, viewport, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined });
      try { await task.promise; } catch { /* cancelled render */ }
    })();
    return () => { cancelled = true; task?.cancel(); };
  }, [visible, doc, num, scale]);

  return (
    <div ref={wrapRef} data-page={num} className="relative mx-auto bg-white shadow-[0_6px_24px_rgba(10,42,27,0.25)]" style={{ width, height }}>
      <canvas ref={canvasRef} className="block" aria-label={`Company profile page ${num}`} role="img" />
      <span className="pointer-events-none absolute bottom-2 right-3 text-[10px] font-medium text-forest-800/50">{num}</span>
    </div>
  );
}

export function PdfViewer({ src, downloadName, totalLabel = "21" }: { src: string; downloadName: string; totalLabel?: string }) {
  const url = asset(src);
  const workerUrl = asset("/pdfjs/pdf.worker.min.mjs");
  const shellRef = useRef<HTMLDivElement>(null);
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [doc, setDoc] = useState<PdfDoc | null>(null);
  const [sizes, setSizes] = useState<PdfViewport[]>([]);
  const [error, setError] = useState(false);
  const [fit, setFit] = useState(true);
  const [scale, setScale] = useState(1);
  const [fitScale, setFitScale] = useState(1);
  const [current, setCurrent] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [full, setFull] = useState(false);
  const [canFull, setCanFull] = useState(false);

  // Load document
  useEffect(() => {
    let cancelled = false;
    let loaded: PdfDoc | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        const d = (await pdfjs.getDocument({ url }).promise) as unknown as PdfDoc;
        loaded = d;
        const vps: PdfViewport[] = [];
        for (let i = 1; i <= d.numPages; i++) vps.push((await d.getPage(i)).getViewport({ scale: 1 }));
        if (cancelled) { d.destroy(); return; }
        setSizes(vps);
        setDoc(d);
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => { cancelled = true; loaded?.destroy(); };
  }, [url, workerUrl]);

  // Fit-to-width calculation
  const computeFit = useCallback(() => {
    if (!scroller || !sizes.length) return;
    const avail = scroller.clientWidth - (scroller.clientWidth < 640 ? 16 : 48);
    const widest = Math.max(...sizes.map((s) => s.width));
    setFitScale(Math.max(MIN, Math.min(MAX, avail / widest)));
  }, [scroller, sizes]);
  useEffect(() => {
    computeFit();
    if (!scroller) return;
    const ro = new ResizeObserver(computeFit);
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [scroller, computeFit]);

  const effective = fit ? fitScale : scale;

  // Current page tracking
  useEffect(() => {
    if (!scroller || !doc) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = scroller.getBoundingClientRect().top + scroller.clientHeight / 3;
      let best = 1;
      scroller.querySelectorAll<HTMLElement>("[data-page]").forEach((el) => {
        if (el.getBoundingClientRect().top <= mid) best = Number(el.dataset.page);
      });
      setCurrent(best);
      setPageInput(String(best));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { scroller.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [scroller, doc, effective]);

  // Fullscreen
  useEffect(() => {
    setCanFull(typeof document !== "undefined" && !!document.fullscreenEnabled);
    const onChange = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else shellRef.current?.requestFullscreen?.();
  };

  const goTo = (n: number) => {
    if (!doc || !scroller) return;
    const p = Math.max(1, Math.min(doc.numPages, n));
    const el = scroller.querySelector<HTMLElement>(`[data-page="${p}"]`);
    if (el) scroller.scrollTo({ top: el.offsetTop - 16, behavior: "smooth" });
  };

  const zoom = (dir: 1 | -1) => {
    const base = fit ? fitScale : scale;
    setFit(false);
    setScale(Math.max(MIN, Math.min(MAX, Math.round((base + dir * STEP) * 100) / 100)));
  };

  const total = doc?.numPages ?? Number(totalLabel);
  const btn = "inline-flex h-9 min-w-9 items-center justify-center gap-1.5 border border-gold-500/40 px-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:bg-gold-400 hover:text-forest-950 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ivory-50";

  return (
    <div ref={shellRef} className={`flex flex-col border border-forest-800/30 bg-forest-950 ${full ? "h-screen" : ""}`}>
      <div role="toolbar" aria-label="PDF viewer controls" className="sticky top-[4.5rem] z-20 flex flex-wrap items-center justify-between gap-2 bg-forest-900 px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <button type="button" className={btn} onClick={() => goTo(current - 1)} disabled={!doc || current <= 1} aria-label="Previous page">‹</button>
          <label className="flex items-center gap-1.5 text-xs text-ivory-100/80">
            <span className="sr-only">Page number</span>
            <input value={pageInput} inputMode="numeric" onChange={(e) => setPageInput(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => { if (e.key === "Enter") goTo(Number(pageInput) || 1); }}
              onBlur={() => setPageInput(String(current))}
              className="h-9 w-11 border border-gold-500/40 bg-forest-950 text-center text-sm text-ivory-50" aria-label={`Current page, of ${total}`} />
            <span>of {total}</span>
          </label>
          <button type="button" className={btn} onClick={() => goTo(current + 1)} disabled={!doc || current >= total} aria-label="Next page">›</button>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" className={btn} onClick={() => zoom(-1)} disabled={!doc || effective <= MIN} aria-label="Zoom out"><ZoomOut size={16} aria-hidden /></button>
          <span className="w-12 text-center text-xs tabular-nums text-ivory-100/80" aria-live="polite">{Math.round(effective * 100)}%</span>
          <button type="button" className={btn} onClick={() => zoom(1)} disabled={!doc || effective >= MAX} aria-label="Zoom in"><ZoomIn size={16} aria-hidden /></button>
          <button type="button" className={`${btn} ${fit ? "!bg-gold-400 !text-forest-950" : ""}`} onClick={() => setFit(true)} disabled={!doc} aria-pressed={fit}><MoveHorizontal size={16} aria-hidden /><span className="hidden sm:inline">Fit width</span></button>
        </div>
        <div className="flex items-center gap-1.5">
          {canFull && <button type="button" className={btn} onClick={toggleFull} aria-label={full ? "Exit fullscreen" : "Enter fullscreen"}>{full ? <Minimize2 size={16} aria-hidden /> : <Maximize2 size={16} aria-hidden />}</button>}
          <a href={url} target="_blank" rel="noopener noreferrer" className={btn}><ExternalLink size={16} aria-hidden /><span className="hidden sm:inline">Open in new tab</span><span className="sr-only sm:hidden">Open in new tab</span></a>
          <a href={url} download={downloadName} className={`${btn} !bg-gold-400 !text-forest-950 hover:!bg-gold-300`}><Download size={16} aria-hidden /><span className="hidden sm:inline">Download</span><span className="sr-only sm:hidden">Download PDF</span></a>
        </div>
      </div>

      <div ref={setScroller} tabIndex={0} aria-label="Company profile document, scrollable" className={`overflow-y-auto overflow-x-auto bg-ivory-200 px-2 py-4 sm:px-6 ${full ? "flex-1" : "h-[78vh] min-h-[420px]"}`}>
        {!doc && !error && <p className="py-24 text-center text-sm text-forest-800">Loading company profile…</p>}
        {error && (
          <div className="py-20 text-center text-sm text-forest-800">
            <p>The document could not be displayed in your browser.</p>
            <p className="mt-4"><a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-forest">Open the PDF</a></p>
          </div>
        )}
        {doc && (
          <div className="flex w-max min-w-full flex-col items-center gap-5">
            {sizes.map((s, i) => (
              <PdfPageCanvas key={i} doc={doc} num={i + 1} scale={effective} width={Math.floor(s.width * effective)} height={Math.floor(s.height * effective)} root={scroller} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
