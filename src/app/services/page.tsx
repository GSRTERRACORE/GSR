import Link from "next/link";
import { Check } from "lucide-react";
import { manpowerTerms, services } from "@/content/company";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { WorkPhoto } from "@/components/WorkPhoto";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Liaisoning } from "@/components/Liaisoning";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", "Road & building construction, manpower supply, TerraGuard security guard services, real estate & plot development, timber & logging, and liaisoning services from GSR TerraCore Infra.", "/services/");

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Our services" title="Construction, workforce, security and property under one roof." intro="Six service lines, one standard: safety, quality, reliability and timely delivery." />
      <nav aria-label="Service sections" className="sticky top-[4.5rem] z-30 border-b border-forest-800/10 bg-ivory-50/95 backdrop-blur">
        <ul className="container-page flex gap-1 overflow-x-auto py-2 text-sm font-medium">
          {services.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block whitespace-nowrap px-3 py-2 text-forest-800 hover:bg-forest-800 hover:text-ivory-50">{s.kicker}</a></li>)}
        </ul>
      </nav>
      {services.map((s, i) => s.id === "liaisoning" ? <Liaisoning key={s.id} /> : (
        <section key={s.id} id={s.id} className={i % 2 ? "bg-ivory-100" : "bg-ivory-50"}>
          <div className="container-page grid items-start gap-12 py-20 lg:grid-cols-12 sm:py-24">
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
              <Reveal><div className="relative"><div className="aspect-[4/3] overflow-hidden border border-forest-800/20"><WorkPhoto id={s.image} alt={s.imageAlt} sizes="(min-width:1024px) 40vw, 100vw" /></div><div className="absolute -bottom-5 -right-3 bg-gold-400 p-4 text-forest-950 shadow-lg"><ServiceIcon id={s.id} size={30} /></div></div></Reveal>
            </div>
            <div className="lg:col-span-7">
              <p className="eyebrow">{s.kicker}</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-forest-800 sm:text-4xl">{s.title}</h2>
              <div className="gold-rule mt-5" />
              <p className="mt-5 leading-relaxed text-ink-soft">{s.summary}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {s.groups.map((g) => (
                  <div key={g.heading}><h3 className="text-sm font-bold uppercase tracking-[0.14em] text-forest-800">{g.heading}</h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-soft">{g.items.map((it) => <li key={it} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold-600" aria-hidden />{it}</li>)}</ul></div>
                ))}
              </div>
              {s.highlights && <ul className="mt-8 flex flex-wrap gap-2">{s.highlights.map((h) => <li key={h} className="border border-gold-500/60 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest-800">{h}</li>)}</ul>}
              <Link href="/contact/" className="btn btn-forest mt-8">Enquire about this service</Link>
            </div>
          </div>
        </section>
      ))}
      <section id="manpower-terms" className="bg-forest-900 py-20 text-ivory-50 sm:py-24">
        <div className="container-page">
          <SectionHeading light eyebrow="Manpower supply" title="Terms & conditions" intro="The standard terms that apply to manpower supply engagements." />
          <ol className="mt-12 grid gap-6 md:grid-cols-2">
            {manpowerTerms.map((t, i) => (<Reveal key={t.title} delay={(i % 2) * 0.06}><li className="h-full border border-gold-500/30 p-6"><span className="font-display text-2xl font-bold text-gold-400">{i + 1}.</span><h3 className="mt-2 text-lg font-bold text-gold-300">{t.title}</h3><p className="mt-3 text-sm leading-relaxed text-ivory-100/80">{t.text}</p></li></Reveal>))}
          </ol>
        </div>
      </section>
      <CtaBand title="Need manpower, a site team or a security detail?" text="Send us a job order or work order enquiry and we will respond with the right workers for the right job at the right time." />
    </>
  );
}
