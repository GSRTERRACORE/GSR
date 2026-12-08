import { Reveal } from "./Reveal";

/** Two-column numbered list (name + quantity) used for equipment and key personnel. */
export function SpecTable({ caption, head, rows }: { caption: string; head: [string, string]; rows: { name: string; qty: string }[] }) {
  return (
    <Reveal>
      <div className="overflow-hidden border border-forest-800/20 bg-white shadow-sm">
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-forest-800 text-xs uppercase tracking-[0.14em] text-gold-300">
              <th scope="col" className="w-12 px-3 py-3 font-semibold sm:px-4">SN.</th>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-4">{head[0]}</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold sm:px-4">{head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name} className="border-t border-forest-800/10 odd:bg-white even:bg-ivory-100/70 transition-colors hover:bg-gold-400/10">
                <td className="px-3 py-3 font-semibold text-forest-800 sm:px-4">{i + 1}.</td>
                <td className="px-3 py-3 font-medium text-forest-900 sm:px-4">{r.name}</td>
                <td className="whitespace-nowrap px-3 py-3 text-right font-semibold tabular-nums text-forest-900 sm:px-4">{r.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
