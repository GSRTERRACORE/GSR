import Link from "next/link";
import { ArrowRight, Building2, Hospital, HardHat, Users } from "lucide-react";
import { clients } from "@/content/company";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

const sectorIcon: Record<string, typeof HardHat> = { "Road Construction": HardHat, "Manpower Supply": Users, Hotels: Building2, Hospitals: Hospital };
const span: Record<string, string> = { "Road Construction": "lg:col-span-7", "Manpower Supply": "lg:col-span-5", Hotels: "lg:col-span-6", Hospitals: "lg:col-span-6" };

/** All organisations named in the company profile (profile-03 / profile-08), grouped by sector. Text only – no logos are implied. */
export function ClientsSection({ eyebrow = "Clients & trusted partners", title = "Our valued clients & trusted partners", intro = "Building strong partnerships across industries.", showLink = true }: { eyebrow?: string; title?: string; intro?: string; showLink?: boolean }) {
  const total = clients.reduce((n, c) => n + c.names.length, 0);
  return (
    <section className="bg-ivory-100 py-20 sm:py-24" aria-labelledby="clients-heading">
      <div className="container-page">
        <div id="clients-heading"><SectionHeading center eyebrow={eyebrow} title={title} intro={intro} /></div>
        <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">{total} organisations · {clients.length} sectors</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {clients.map((c, i) => {
            const I = sectorIcon[c.sector] ?? Building2;
            return (
              <Reveal key={c.sector} delay={(i % 2) * 0.06} className={span[c.sector] ?? "lg:col-span-6"}>
                <section aria-label={c.sector} className="h-full border border-forest-800/15 bg-white shadow-sm">
                  <header className="flex items-center justify-between gap-3 bg-forest-800 px-5 py-3.5">
                    <h3 className="flex items-center gap-3 font-display text-base font-bold uppercase tracking-[0.12em] text-gold-300"><I size={20} aria-hidden />{c.sector}</h3>
                    <span className="border border-gold-500/60 px-2 py-0.5 text-xs font-semibold text-gold-300">{c.names.length}</span>
                  </header>
                  <div className="h-0.5 bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700" />
                  <ul className={`grid gap-x-8 gap-y-3 p-5 text-sm text-forest-900 ${c.names.length > 5 ? "sm:grid-cols-2" : ""}`}>
                    {c.names.map((n) => (
                      <li key={n} className="flex gap-3"><span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-gold-500" /><span><span className="font-semibold">{n}</span>{c.notes?.[n] && <span className="block text-xs text-ink-soft">{c.notes[n]}</span>}</span></li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            );
          })}
        </div>
        {showLink && <div className="mt-10 text-center"><Link href="/clients/" className="btn btn-outline-dark">See all valued clients <ArrowRight size={16} aria-hidden /></Link></div>}
      </div>
    </section>
  );
}
