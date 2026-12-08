import { Landmark } from "lucide-react";
import { principalCompanies } from "@/content/company";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ClientsSection } from "@/components/ClientsSection";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Valued Clients", "Valued clients of GSR TerraCore Infra: major principal companies and authorities, plus road construction, manufacturing, hotel and hospital clients.", "/clients/");

export default function Clients() {
  return (
    <>
      <PageHero eyebrow="Valued clients" title="Trusted by authorities, developers and industry." intro="The organisations we have worked with – from government development authorities and metro projects to road contractors, manufacturers, hotels and hospitals." />

      <section id="principal-companies" className="container-page scroll-mt-20 py-20 sm:py-24" aria-labelledby="principal-heading">
        <div id="principal-heading"><SectionHeading eyebrow="Major principal companies" title="Associated since incorporation" intro="Major principal companies associated with us since incorporation and listed in the “A” class category." /></div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principalCompanies.map((name, i) => (
            <li key={name}>
              <Reveal delay={(i % 3) * 0.05} className="h-full">
                <div className="group flex h-full gap-4 border border-forest-800/15 border-t-4 border-t-gold-500 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-forest-800 font-display text-lg font-bold text-gold-300">{i + 1}</span>
                  <div className="min-w-0"><Landmark size={16} className="text-gold-600" aria-hidden /><p className="mt-1 font-semibold leading-snug text-forest-900">{name}</p></div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <div id="sector-clients" className="scroll-mt-20">
        <ClientsSection showLink={false} eyebrow="Clients by sector" title="Road construction, manpower, hotels and hospitals" intro="Organisations named in our company profile, grouped by the service we provide." />
      </div>
      <CtaBand title="Want to work with us?" />
    </>
  );
}
