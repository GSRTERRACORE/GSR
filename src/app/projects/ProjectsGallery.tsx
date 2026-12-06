"use client";
import { useState } from "react";
import { work, workCategories } from "@/content/company";
import { WorkPhoto } from "@/components/WorkPhoto";

export function ProjectsGallery() {
  const [cat, setCat] = useState<(typeof workCategories)[number]>("All");
  const items = cat === "All" ? work : work.filter((w) => w.category === cat);
  return (
    <>
      <div role="group" aria-label="Filter work by category" className="flex flex-wrap gap-2">
        {workCategories.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? "bg-forest-800 text-ivory-50" : "border border-forest-800/30 text-forest-800 hover:bg-forest-800/10"}`}>{c}</button>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">Showing {items.length} {items.length === 1 ? "photograph" : "photographs"}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((w) => (
          <li key={w.id}>
            <figure className="group h-full overflow-hidden bg-forest-900">
              <div className="aspect-[4/3] overflow-hidden"><WorkPhoto id={w.id} alt={`${w.title}${w.caption ? " – " + w.caption : ""}`} className="transition-transform duration-500 group-hover:scale-105" /></div>
              <figcaption className="border-t-2 border-gold-500 p-4"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">{w.category}</span><span className="mt-1 block font-display text-lg font-bold text-ivory-50">{w.title}</span>{w.caption && <span className="mt-1 block text-sm text-ivory-100/70">{w.caption}</span>}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
