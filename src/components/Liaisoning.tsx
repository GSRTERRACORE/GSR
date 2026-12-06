import Link from "next/link";
import { ArrowRight, Handshake } from "lucide-react";
import { liaisoning } from "@/content/company";
import { Reveal } from "./Reveal";

/** Dedicated Liaisoning Services section – wording from profile-10. */
export function Liaisoning() {
  return (
    <section id="liaisoning" aria-labelledby="liaisoning-title" className="relative overflow-hidden bg-forest-900 text-ivory-50">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-45 border border-gold-500/25" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-[-10rem] h-[28rem] w-[28rem] rotate-45 border border-gold-500/20" />
      <div className="container-page relative py-20 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center bg-gold-400 text-forest-950"><Handshake size={28} aria-hidden /></span>
          <p className="eyebrow mt-6 !text-gold-400">Service 06 · Liaisoning</p>
          <h2 id="liaisoning-title" className="mt-3 text-3xl font-bold sm:text-5xl">{liaisoning.title}</h2>
          <div className="gold-rule mx-auto mt-5" />
          <p className="mt-5 font-display text-xl italic text-gold-300 sm:text-2xl">{liaisoning.tagline}</p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-gold-400"><span aria-hidden className="h-3 w-3 rotate-45 bg-gold-400" />WHAT WE DO</h3>
            <ul className="mt-6 space-y-4">
              {liaisoning.whatWeDo.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.05}>
                  <li className="border-l-2 border-gold-500 bg-forest-800/60 p-5">
                    <h4 className="text-lg font-bold text-ivory-50">{w.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ivory-100/75">{w.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-gold-400"><span aria-hidden className="h-3 w-3 rotate-45 bg-gold-400" />HOW WE WORK</h3>
            <ol className="relative mt-6 space-y-4 before:absolute before:bottom-6 before:left-[1.4rem] before:top-6 before:w-px before:bg-gold-500/50 before:content-['']">
              {liaisoning.howWeWork.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.05}>
                  <li className="relative flex gap-5">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center border border-gold-400 bg-forest-950 font-display text-lg font-bold text-gold-400">{i + 1}</span>
                    <div className="pt-0.5"><h4 className="text-lg font-bold text-ivory-50">{w.title}</h4><p className="mt-1 text-sm leading-relaxed text-ivory-100/75">{w.text}</p></div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-gold-500/25 pt-10 text-center">
          <p className="text-ivory-100/80">Looking for a liaison partner for your project?</p>
          <Link href="/contact/" className="btn btn-gold">Enquire about Liaisoning <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
