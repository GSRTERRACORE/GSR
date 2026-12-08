"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { work, workCategories } from "@/content/company";
import { WorkPhoto } from "@/components/WorkPhoto";
import { workImg } from "@/lib/img";

export function ProjectsGallery() {
  const [cat, setCat] = useState<(typeof workCategories)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const items = cat === "All" ? work : work.filter((w) => w.category === cat);

  const close = useCallback(() => { setOpen(null); opener.current?.focus(); }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close, step]);

  const current = open === null ? null : items[open];
  const big = current ? workImg(current.id) : null;

  return (
    <>
      <div role="group" aria-label="Filter work by category" className="flex flex-wrap gap-2">
        {workCategories.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? "bg-forest-800 text-ivory-50" : "border border-forest-800/30 text-forest-800 hover:bg-forest-800/10"}`}>{c}</button>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">Showing {items.length} {items.length === 1 ? "photograph" : "photographs"}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((w, i) => (
          <li key={w.id}>
            <figure className="group h-full overflow-hidden bg-forest-900">
              <button type="button" onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }} aria-label={`View larger: ${w.title}`} className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold-400">
                <WorkPhoto id={w.id} alt={`${w.title}${w.caption ? " – " + w.caption : ""}`} className="transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden className="absolute right-3 top-3 bg-forest-900/80 p-1.5 text-gold-300 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"><Expand size={16} /></span>
              </button>
              <figcaption className="border-t-2 border-gold-500 p-4"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">{w.category}</span><span className="mt-1 block font-display text-lg font-bold text-ivory-50">{w.title}</span>{w.caption && <span className="mt-1 block text-sm text-ivory-100/70">{w.caption}</span>}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {current && big && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[60] flex flex-col bg-forest-950/95 p-3 sm:p-6" onClick={close}>
          <div className="flex items-center justify-between text-ivory-50">
            <p className="text-sm text-ivory-100/70" aria-live="polite">{(open ?? 0) + 1} / {items.length}</p>
            <button ref={closeBtn} type="button" onClick={close} aria-label="Close" className="p-2 hover:text-gold-300"><X size={26} /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="absolute left-0 z-10 bg-forest-900/80 p-2 text-gold-300 hover:bg-forest-800 sm:p-3"><ChevronLeft size={26} /></button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={big.src} width={big.width} height={big.height} alt={`${current.title}${current.caption ? " – " + current.caption : ""}`} className="max-h-full max-w-full border border-gold-500/40 object-contain" style={{ minWidth: "min(100%, 480px)" }} />
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="absolute right-0 z-10 bg-forest-900/80 p-2 text-gold-300 hover:bg-forest-800 sm:p-3"><ChevronRight size={26} /></button>
          </div>
          <div className="pt-3 text-center text-ivory-50" onClick={(e) => e.stopPropagation()}>
            <p className="font-display text-lg font-bold">{current.title}</p>
            {current.caption && <p className="text-sm text-ivory-100/70">{current.caption}</p>}
          </div>
        </div>
      )}
    </>
  );
}
