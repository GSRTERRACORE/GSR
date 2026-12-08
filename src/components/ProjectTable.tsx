import type { MajorProject } from "@/content/company";
import { Reveal } from "./Reveal";

/** Responsive project list: a real table from md upwards, stacked cards on phones. Text is shown exactly as supplied. */
export function ProjectTable({ id, title, intro, rows, authorityLabel = "Authority", tone = "light" }: { id: string; title: string; intro?: string; rows: MajorProject[]; authorityLabel?: string; tone?: "light" | "dark" }) {
  return (
    <Reveal>
      <div id={id} className="scroll-mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-forest-800">{title}</h3>
          <span className="border border-gold-500/60 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest-800">{rows.length} projects</span>
        </div>
        {intro && <p className="mt-2 max-w-3xl text-sm text-ink-soft">{intro}</p>}

        <div className="mt-6 hidden overflow-hidden border border-forest-800/20 bg-white shadow-sm md:block">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="bg-forest-800 text-xs uppercase tracking-[0.14em] text-gold-300">
                <th scope="col" className="w-14 px-4 py-3 font-semibold">SN.</th>
                <th scope="col" className="px-4 py-3 font-semibold">Works</th>
                <th scope="col" className="px-4 py-3 font-semibold">Nature</th>
                <th scope="col" className="px-4 py-3 font-semibold">Value</th>
                <th scope="col" className="px-4 py-3 font-semibold">{authorityLabel}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-forest-800/10 align-top odd:bg-white even:bg-ivory-100/70 transition-colors hover:bg-gold-400/10">
                  <td className="px-4 py-3.5 font-semibold text-forest-800">{i + 1}.</td>
                  <td className="px-4 py-3.5 font-medium text-forest-900">{r.works}</td>
                  <td className="px-4 py-3.5 text-ink-soft">{r.nature}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-semibold tabular-nums text-forest-900">{r.value ?? <span className="font-normal text-ink-soft" aria-label="Not stated">—</span>}</td>
                  <td className="px-4 py-3.5 text-ink-soft">{r.authority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ol className="mt-6 space-y-3 md:hidden">
          {rows.map((r, i) => (
            <li key={i} className="border border-forest-800/15 border-l-4 border-l-gold-500 bg-white p-4 shadow-sm">
              <p className="flex gap-2 font-semibold text-forest-900"><span className="text-gold-600">{i + 1}.</span>{r.works}</p>
              <dl className="mt-3 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 text-sm">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Nature</dt><dd>{r.nature}</dd>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Value</dt><dd className="font-semibold tabular-nums">{r.value ?? "—"}</dd>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{authorityLabel}</dt><dd>{r.authority}</dd>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
