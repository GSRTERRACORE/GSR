import { asset, company, experience, journey, officePhotos } from "@/content/company";
import { OrgChart } from "@/components/OrgChart";
import { ClientsSection } from "@/components/ClientsSection";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";
import { MapPin } from "lucide-react";

export const metadata = pageMeta("About Us", "About GSR TerraCore Infra: founder Gurudev Singh Rawat’s journey since 2009, our experience, commitments, organisation structure and clients.", "/about/");

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="A trusted manpower supply and infrastructure services provider." intro="GSR TerraCore Infra delivers skilled and unskilled workforce solutions and infrastructure services for construction and industrial projects – backed by experienced management and a commitment to safety, quality and timely delivery." />

      <section className="container-page grid gap-14 py-20 lg:grid-cols-12 sm:py-24">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Company overview" title="A founder’s journey that began in 2009." />
          <p className="mt-6 leading-relaxed text-ink-soft">{company.founder.name}, {company.founder.title}, has been working in this industry since {company.inIndustrySince}. GSR TerraCore Infra is the latest chapter of that journey, serving clients across {company.statesServed.join(", ")}.</p>
          <div className="mt-6 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/office/founder-portrait.webp")} alt={`${company.founder.name}, ${company.founder.title}`} width={480} height={480} className="h-24 w-24 shrink-0 rounded-full border-2 border-gold-500 object-cover" />
            <div><p className="font-display text-lg font-bold text-forest-800">{company.founder.name}</p><p className="text-sm text-ink-soft">{company.founder.title} · Proprietor</p></div>
          </div>
          <blockquote className="mt-6 border-l-4 border-gold-500 bg-ivory-100 p-5"><p className="font-display text-lg italic text-forest-800">&ldquo;{company.founder.statement}&rdquo;</p><footer className="mt-3 text-sm text-ink-soft">— {company.founder.name}, Proprietor, GSR TerraCore Infra</footer></blockquote>
          <p className="mt-4 flex items-start gap-2 text-sm text-ink-soft"><MapPin size={17} className="mt-0.5 shrink-0 text-gold-600" aria-hidden />Located in the heart of the industrial centre – {company.address.oneLine}.</p>
        </div>
        <ol className="relative space-y-8 border-l-2 border-gold-500/60 pl-8 lg:col-span-7">
          {journey.map((j, i) => (
            <Reveal key={j.name} delay={i * 0.05}><li className="relative"><span aria-hidden className="absolute -left-[2.6rem] top-1.5 h-4 w-4 rotate-45 bg-gold-500" /><p className="eyebrow">{j.years}</p><h3 className="mt-1 text-xl font-bold text-forest-800">{j.name}</h3><p className="mt-1 text-ink-soft">{j.detail}</p></li></Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-forest-900 py-20 text-ivory-50 sm:py-24">
        <div className="container-page">
          <SectionHeading light eyebrow="Our experience" title="What we have done" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experience.map((e, i) => (<Reveal key={e.title} delay={i * 0.05}><div className="h-full border border-gold-500/30 p-6"><h3 className="text-lg font-bold text-gold-300">{e.title}</h3><p className="mt-3 text-sm leading-relaxed text-ivory-100/75">{e.text}</p></div></Reveal>))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-24">
        <SectionHeading eyebrow="Our commitment" title="How we work" />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {company.commitments.map((c, i) => (<Reveal key={c} delay={i * 0.06}><li className="h-full border-t-4 border-gold-500 bg-white p-6 text-forest-800 shadow-sm"><span className="font-display text-3xl font-bold text-gold-600">0{i + 1}</span><p className="mt-3 font-medium leading-relaxed">{c}</p></li></Reveal>))}
        </ul>
        <p className="mt-8 text-sm text-ink-soft">Guiding principles: {company.values.join(" · ")}.</p>
      </section>

      <section className="bg-ivory-100 py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Organisation" title="Organisation chart" />
          <div className="mt-12"><OrgChart /></div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-24">
        <SectionHeading eyebrow="Our office" title="Front office, MD office and meeting room" />
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><figure className="h-full overflow-hidden bg-forest-900">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(officePhotos[0].src)} alt={officePhotos[0].alt} width={officePhotos[0].w} height={officePhotos[0].h} loading="lazy" className="h-auto w-full" /><figcaption className="border-t-2 border-gold-500 p-4 font-display text-lg font-bold text-ivory-50">{officePhotos[0].title}</figcaption></figure></Reveal>
          <Reveal className="lg:col-span-5" delay={0.06}><figure className="h-full overflow-hidden bg-forest-900">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(officePhotos[1].src)} alt={officePhotos[1].alt} width={officePhotos[1].w} height={officePhotos[1].h} loading="lazy" className="h-auto w-full" /><figcaption className="border-t-2 border-gold-500 p-4 font-display text-lg font-bold text-ivory-50">{officePhotos[1].title}</figcaption></figure></Reveal>
          <Reveal className="lg:col-span-7"><figure className="overflow-hidden bg-forest-900">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(officePhotos[2].src)} alt={officePhotos[2].alt} width={officePhotos[2].w} height={officePhotos[2].h} loading="lazy" className="h-auto w-full" /><figcaption className="border-t-2 border-gold-500 p-4 font-display text-lg font-bold text-ivory-50">{officePhotos[2].title}</figcaption></figure></Reveal>
        </div>
      </section>
      <ClientsSection />
      <CtaBand />
    </>
  );
}
