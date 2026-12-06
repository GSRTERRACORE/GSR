import { Check } from "lucide-react";
import { capabilityGroups } from "@/content/company";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { WorkPhoto } from "@/components/WorkPhoto";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Capabilities", "GSR TerraCore Infra capabilities: operators and helper teams, manufacturing manpower, road & concrete equipment operations and structural civil work.", "/capabilities/");

const team = [
  { id: "manpower-helpers", t: "Factory Helpers", d: "Packing, loading, unloading, material shifting, cleaning." },
  { id: "manpower-operators", t: "Machine Operators", d: "CNC operator, production operator, machine operator, crane operator, JCB operator." },
  { id: "manpower-security-guard", t: "Factory Security Guard", d: "Gate entry control and 24x7 security, day / night shift." },
];

export default function Capabilities() {
  return (
    <>
      <PageHero eyebrow="Capabilities" title="People, machines and methods that deliver on site." intro="Operators and helper teams, manufacturing manpower and hands-on civil and road construction experience." />

      <section className="container-page py-20 sm:py-24">
        <SectionHeading eyebrow="Operator & helper team" title="Licensed, experienced operators. Trained helpers." intro="Full teams available for site, factory and warehouse on a daily or monthly supply basis, with day and night shifts available." />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
          <Reveal><div className="aspect-[16/9] overflow-hidden border border-forest-800/20"><WorkPhoto id="operator-helper-team" alt="Operator and helper team in safety gear on site" sizes="(min-width:1024px) 50vw, 100vw" /></div></Reveal>
          <div className="grid gap-8 sm:grid-cols-2">
            <div><h3 className="text-sm font-bold uppercase tracking-[0.14em] text-forest-800">Operators</h3><ul className="mt-3 space-y-2 text-sm text-ink-soft">{["JCB", "Excavator", "Transit Mixer", "Crane", "Roller", "Boom Pump", "Licensed & experienced"].map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold-600" aria-hidden />{x}</li>)}</ul></div>
            <div><h3 className="text-sm font-bold uppercase tracking-[0.14em] text-forest-800">Helpers</h3><ul className="mt-3 space-y-2 text-sm text-ink-soft">{["Steel", "Shuttering", "Concrete", "Loading & Unloading", "Site Cleaning"].map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold-600" aria-hidden />{x}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="bg-forest-900 py-20 text-ivory-50 sm:py-24">
        <div className="container-page">
          <SectionHeading light eyebrow="Manufacturing manpower" title="Complete manpower solution for manufacturing companies." intro="Helper, operator, supervisor and security guard – on a daily or monthly basis, trained and verified, for factory, warehouse, plant and company." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {team.map((m, i) => (<Reveal key={m.id} delay={i * 0.06}><figure className="h-full border border-gold-500/30"><div className="aspect-[4/3] overflow-hidden"><WorkPhoto id={m.id} alt={m.t} sizes="(min-width:768px) 33vw, 100vw" /></div><figcaption className="p-5"><h3 className="text-lg font-bold text-gold-300">{m.t}</h3><p className="mt-2 text-sm text-ivory-100/75">{m.d}</p></figcaption></figure></Reveal>))}
          </div>
          <ul className="mt-10 flex flex-wrap gap-2">{["Daily / Monthly basis", "Full team available", "Aadhar verified", "Experienced", "Disciplined"].map((x) => <li key={x} className="border border-gold-500/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300">{x}</li>)}</ul>
        </div>
      </section>

      <section className="container-page py-20 sm:py-24">
        <SectionHeading eyebrow="Road & civil work" title="Equipment and structural work in our portfolio" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {capabilityGroups.map((g, i) => (<Reveal key={g.title} delay={i * 0.06}><div className="h-full border-t-4 border-gold-500 bg-white p-6 shadow-sm"><h3 className="text-lg font-bold text-forest-800">{g.title}</h3><ul className="mt-4 space-y-2 text-sm text-ink-soft">{g.items.map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold-600" aria-hidden />{x}</li>)}</ul></div></Reveal>))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
