import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, nav, services } from "@/content/company";
import { LogoMark, Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-forest-950 text-ivory-100/80">
      <div className="h-1 bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3"><LogoMark className="h-14 w-auto" /><Wordmark /></div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{company.description}</p>
          <p className="mt-5 font-display text-lg italic text-gold-400">{company.tagline}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">{[...nav, { href: "/thank-you/", label: "Thank You" }].map((n) => <li key={n.href}><Link href={n.href} className="hover:text-gold-300">{n.label}</Link></li>)}</ul>
        </nav>
        <div className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">{services.map((s) => <li key={s.id}><Link href={`/services/#${s.id}`} className="hover:text-gold-300">{s.kicker}</Link></li>)}</ul>
        </div>
        <address className="not-italic md:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Corporate Office</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-gold-400" aria-hidden />{company.address.oneLine}</li>
            <li className="flex gap-3"><Phone size={17} className="mt-0.5 shrink-0 text-gold-400" aria-hidden /><span>{company.phones.map((p, i) => <span key={p.tel}>{i > 0 && <br />}<a href={`tel:${p.tel}`} className="hover:text-gold-300">{p.display}</a></span>)}</span></li>
            <li className="flex gap-3"><Mail size={17} className="mt-0.5 shrink-0 text-gold-400" aria-hidden /><span className="break-all"><a href={`mailto:${company.email.primary}`} className="hover:text-gold-300">{company.email.primary}</a><br /><a href={`mailto:${company.email.secondary}`} className="hover:text-gold-300">{company.email.secondary}</a></span></li>
          </ul>
        </address>
      </div>
      <div className="border-t border-gold-500/20">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ivory-100/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>Faridabad, Haryana · Serving {company.statesServed.join(", ")}</p>
        </div>
      </div>
    </footer>
  );
}
