import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { company, services, work } from "@/content/company";
import { ClientsSection } from "@/components/ClientsSection";
import { CtaBand, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { WorkPhoto } from "@/components/WorkPhoto";
import { ServiceIcon } from "@/components/ServiceIcon";
import { LogoMark } from "@/components/Logo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Road & Building Construction, Manpower Supply, Security – Faridabad",
  "GSR TerraCore Infra, Faridabad: road & building construction, civil & government contracting, skilled manpower supply, security guard services, real estate, logging and liaisoning.",
  "/"
);

const strengths = [
  { t: "Safety First", d: "Committed to safety on every site and with every workforce deployment." },
  { t: "Trained & Verified Workforce", d: "Skilled, semi-skilled and unskilled workers – trained, experienced and verified." },
  { t: "On-Time Execution", d: "Projects and manpower delivered with integrity, quality and on-time execution." },
  { t: "Transparent & Professional", d: "Clear documentation, fair pricing and transparent dealings with every client." },
];

export default function Home() {
  const featured = ["volvo-roller-hill-road", "bridge-structure-work", "high-rise-building-work", "drain-concrete-pouring"].map((id) => work.find((w) => w.id === id)!);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest-900 text-ivory-50">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(135deg,#d0b568 0 1px,transparent 1px 28px)" }} />
        <div aria-hidden className="pointer-events-none absolute -left-40 bottom-[-12rem] h-[34rem] w-[34rem] rotate-45 border border-gold-500/25" />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="eyebrow !text-gold-400">Faridabad, Haryana · Founder in the industry since {company.inIndustrySince}</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
              Building Foundations, <span className="text-gold-400">Empowering Growth.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory-100/80">
              Road and building construction, skilled manpower supply, security guard services, real estate and plot development, timber and logging operations – one dependable infrastructure partner.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/services/" className="btn btn-gold">Our Services <ArrowRight size={16} aria-hidden /></Link>
              <Link href="/contact/" className="btn btn-outline-light">Request a Quote</Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-ivory-100/70">
              {["Committed to Quality", "Reliable", "Trusted Infrastructure Partner"].map((x) => <li key={x} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold-400" aria-hidden />{x}</li>)}
            </ul>
          </div>
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 aspect-[16/9] overflow-hidden border border-gold-500/40"><WorkPhoto id="volvo-roller-hill-road" alt="Volvo road roller compacting a hill road" priority sizes="(min-width:1024px) 45vw, 100vw" /></div>
              <div className="aspect-[4/3] overflow-hidden border border-gold-500/40"><WorkPhoto id="jcb-backhoe-loader" alt="JCB backhoe loader on site" priority sizes="(min-width:1024px) 22vw, 50vw" /></div>
              <div className="aspect-[4/3] overflow-hidden border border-gold-500/40"><WorkPhoto id="high-rise-building-work" alt="High-rise buildings under construction" sizes="(min-width:1024px) 22vw, 50vw" /></div>
            </div>
            <div className="absolute -bottom-8 right-4 hidden border border-gold-500/50 bg-forest-950 p-3 shadow-xl sm:block"><LogoMark className="h-16 w-auto" /></div>
          </div>
        </div>
      </section>

      {/* VERIFIED FACTS STRIP */}
      <section aria-label="At a glance" className="border-b border-forest-800/10 bg-ivory-100">
        <dl className="container-page grid grid-cols-2 gap-y-6 py-10 text-center md:grid-cols-4">
          {[[`${company.inIndustrySince}`, "Founder in the industry since"], [`${company.statesServed.length}`, "States served"], [`${services.length}`, "Service lines"], ["24×7", "Gate & site security guarding"]].map(([n, l]) => (
            <div key={l}><dt className="order-2 mt-1 text-xs uppercase tracking-[0.15em] text-ink-soft">{l}</dt><dd className="font-display text-4xl font-bold text-forest-800">{n}</dd></div>
          ))}
        </dl>
      </section>

      {/* SERVICES */}
      <section className="container-page py-20 sm:py-28">
        <SectionHeading eyebrow="What we do" title="Six service lines. One accountable partner." intro="From the road surface to the workforce that builds it, GSR TerraCore Infra covers construction, manpower, security, property, timber and liaison needs." />
        <div className="mt-14 grid gap-px border border-forest-800/15 bg-forest-800/15 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.06}>
              <Link href={`/services/#${s.id}`} className="group flex h-full flex-col bg-ivory-50 p-8 transition-colors hover:bg-forest-800">
                <ServiceIcon id={s.id} className="text-gold-600 group-hover:text-gold-400" size={34} />
                <h3 className="mt-6 text-xl font-bold text-forest-800 group-hover:text-ivory-50">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft group-hover:text-ivory-100/80">{s.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 group-hover:text-gold-400">Learn more <ArrowRight size={15} aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STRENGTHS */}
      <section className="bg-forest-900 py-20 text-ivory-50 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading light eyebrow="Why GSR TerraCore" title="Built on safety, quality and reliability." intro="Our commitment: delivering projects with integrity, quality and on-time execution – and building trust through transparency and professionalism." /></div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {strengths.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06}><li className="h-full border-l-2 border-gold-500 bg-forest-800/60 p-6"><h3 className="text-lg font-bold text-gold-300">{s.t}</h3><p className="mt-2 text-sm leading-relaxed text-ivory-100/75">{s.d}</p></li></Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* WORK */}
      <section className="container-page py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Our work" title="On site, on the road, on schedule." />
          <Link href="/projects/" className="btn btn-outline-dark">View all work <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((w) => (
            <Reveal key={w.id}><figure className="group overflow-hidden bg-forest-900"><div className="aspect-[4/3] overflow-hidden"><WorkPhoto id={w.id} alt={w.title} className="transition-transform duration-500 group-hover:scale-105" sizes="(min-width:1024px) 25vw, 50vw" /></div><figcaption className="border-t-2 border-gold-500 p-4 text-sm font-semibold text-ivory-50">{w.title}</figcaption></figure></Reveal>
          ))}
        </div>
      </section>

      {/* CLIENTS */}
      <ClientsSection />
      <CtaBand />
    </>
  );
}
