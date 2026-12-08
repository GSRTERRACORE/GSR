"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { company, nav } from "@/content/company";
import { LogoMark, Wordmark } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-gold-500/30 bg-forest-900/95 backdrop-blur supports-[backdrop-filter]:bg-forest-900/90">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-forest-950">Skip to content</a>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 xl:gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="GSR TerraCore Infra – home">
          <LogoMark className="h-11 w-auto" />
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center xl:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
              className={`whitespace-nowrap px-1.5 py-2 text-sm font-medium min-[1400px]:px-2 min-[1700px]:px-3 tracking-wide transition-colors ${isActive(n.href) ? "text-gold-400" : "text-ivory-100/85 hover:text-gold-300"}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <div className="hidden items-center gap-2 text-ivory-100/85 min-[1700px]:flex"><Phone size={15} aria-hidden />
            <span className="flex flex-col text-xs leading-tight">{company.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="whitespace-nowrap hover:text-gold-300">{p.display}</a>)}</span></div>
          <Link href="/contact/" className="btn btn-gold whitespace-nowrap">Request a Quote</Link>
        </div>

        <button type="button" className="p-2 text-ivory-50 xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} id="mobile-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-forest-950 xl:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-6">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                className={`border-b border-gold-500/20 py-4 font-display text-2xl ${isActive(n.href) ? "text-gold-400" : "text-ivory-50"}`}>{n.label}</Link>
            ))}
            {company.phones.map((p, i) => <a key={p.tel} href={`tel:${p.tel}`} className={`btn btn-outline-light ${i === 0 ? "mt-8" : "mt-3"}`}><Phone size={16} aria-hidden /> {p.display}</a>)}
            <Link href="/contact/" className="btn btn-gold mt-3">Request a Quote</Link>
          </nav>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
