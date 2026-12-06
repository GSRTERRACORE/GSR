import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/content/company";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact Us", "Contact GSR TerraCore Infra, Plot No. 151, Sector 58, Faridabad, Haryana 121004. Call +91 93551 71636 / +91 95824 82748, email info@terracoreinfra.com or send an enquiry.", "/contact/");

export default function Contact() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${company.name}, ${company.address.oneLine}`)}`;
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk about your requirement." intro="Please share a job order / work order enquiry, a manpower requirement or a project brief. We will get back to you promptly." />
      <section className="container-page grid gap-12 py-16 lg:grid-cols-12 sm:py-20">
        <div className="lg:col-span-7"><h2 className="mb-6 text-2xl font-bold text-forest-800">Send an enquiry</h2><ContactForm /></div>
        <aside className="lg:col-span-5">
          <h2 className="mb-6 text-2xl font-bold text-forest-800">Corporate office</h2>
          <address className="not-italic">
            <ul className="space-y-6">
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center bg-forest-800 text-gold-400"><MapPin size={20} aria-hidden /></span><div><p className="font-semibold text-forest-800">{company.name}</p><p className="text-ink-soft">{company.address.oneLine}</p><a href={maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 underline underline-offset-4">View on Google Maps <ExternalLink size={14} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a></div></li>
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center bg-forest-800 text-gold-400"><Phone size={20} aria-hidden /></span><div><p className="font-semibold text-forest-800">Phone</p>{company.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block text-ink-soft hover:text-forest-700">{p.display}</a>)}</div></li>
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center bg-forest-800 text-gold-400"><Mail size={20} aria-hidden /></span><div className="break-all"><p className="font-semibold text-forest-800">Email</p><a href={`mailto:${company.email.primary}`} className="block text-ink-soft hover:text-forest-700">{company.email.primary}</a><a href={`mailto:${company.email.secondary}`} className="block text-ink-soft hover:text-forest-700">{company.email.secondary}</a></div></li>
            </ul>
          </address>
          <div className="mt-10 border-l-4 border-gold-500 bg-ivory-100 p-6">
            <p className="font-display text-lg font-bold text-forest-800">Founder & Director</p>
            <p className="mt-1 text-ink-soft">{company.founder.name}</p>
            <p className="mt-4 text-sm text-ink-soft">Serving clients across {company.statesServed.join(", ")}.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
