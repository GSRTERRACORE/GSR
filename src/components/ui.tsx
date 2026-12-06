import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { company } from "@/content/company";
import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, intro, light = false, center = false }: { eyebrow: string; title: string; intro?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-bold leading-tight sm:text-4xl ${light ? "text-ivory-50" : "text-forest-800"}`}>{title}</h2>
      <div className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} />
      {intro && <p className={`mt-5 text-base leading-relaxed ${light ? "text-ivory-100/80" : "text-ink-soft"}`}>{intro}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-forest-900 text-ivory-50">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-45 border border-gold-500/25" />
      <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-64 w-64 rotate-45 border border-gold-500/40" />
      <div className="container-page relative py-16 sm:py-24">
        <p className="eyebrow !text-gold-400">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.1] sm:text-5xl">{title}</h1>
        <div className="gold-rule mt-6" />
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory-100/80">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Let’s work together.", text = "Share your requirement or send us a work order enquiry and our team will get back to you." }: { title?: string; text?: string }) {
  return (
    <section className="bg-forest-800 text-ivory-50">
      <div className="container-page flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-3 text-ivory-100/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact/" className="btn btn-gold">Send an Enquiry <ArrowRight size={16} aria-hidden /></Link>
          <a href={`mailto:${company.email.primary}`} className="btn btn-outline-light">{company.email.primary}</a>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
