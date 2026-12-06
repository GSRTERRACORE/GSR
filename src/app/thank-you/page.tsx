import Link from "next/link";
import { Home as HomeIcon } from "lucide-react";
import { asset, company } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Thank You",
  "Thank you for contacting GSR TerraCore Infra – Building Foundations. Empowering Growth. Let's work together.",
  "/thank-you/"
);

const FEATHER = {
  WebkitMaskImage: "linear-gradient(to right,transparent,#000 4%,#000 96%,transparent),linear-gradient(to bottom,transparent,#000 4%,#000 96%,transparent)",
  WebkitMaskComposite: "source-in",
  maskImage: "linear-gradient(to right,transparent,#000 4%,#000 96%,transparent),linear-gradient(to bottom,transparent,#000 4%,#000 96%,transparent)",
  maskComposite: "intersect",
} as const;

const serviceIcons = [
  { id: "construction", label: "Construction", w: 70, h: 60 },
  { id: "manpower", label: "Manpower", w: 80, h: 60 },
  { id: "real-estate", label: "Real Estate", w: 76, h: 60 },
  { id: "logging", label: "Logging", w: 54, h: 61 },
  { id: "security", label: "Security Guard", w: 51, h: 62 },
  { id: "liaisoning", label: "Liaisoning", w: 81, h: 49 },
];

/**
 * Official Thank You page – recreated from the client's supplied design (profile-11 / 8.jpeg).
 * The logo band and the portrait medallion are the ORIGINAL artwork cropped from that design;
 * the text is live HTML so the corrected contact details are readable and the layout is responsive.
 * (The original artwork's outdated e-mail address is not used anywhere.)
 */
export default function ThankYou() {
  return (
    <section className="bg-ivory-100 px-3 py-8 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-[40rem] border-[3px] border-gold-500 bg-forest-900 p-1.5 shadow-xl sm:p-2">
        <div className="border border-gold-300/70 bg-forest-900 p-px">
          <div className="overflow-hidden bg-[#f3e5c8]">
            {/* Original logo band */}
            <img src={asset("/images/thank-you/ty-header.webp")} alt="GSR TerraCore Infra – GSR emblem" width={1131} height={290} fetchPriority="high" decoding="async" className="block h-auto w-full" style={{ WebkitMaskImage: "linear-gradient(to bottom,#000 93%,transparent)", maskImage: "linear-gradient(to bottom,#000 93%,transparent)" }} />

            {/* Original portrait medallion */}
            <div className="mx-auto -mt-1 w-[88%] max-w-[26rem]">
              <img src={asset("/images/thank-you/ty-portrait.webp")} alt="Blessing portrait from the official GSR TerraCore Infra Thank You design" width={580} height={495} loading="lazy" decoding="async" className="block h-auto w-full" style={FEATHER} />
            </div>

            <div className="px-5 pb-8 text-center sm:px-10">
              <h1 className="font-display text-5xl font-bold text-gold-700 sm:text-6xl">Thank You</h1>
              <p className="mt-2 font-display text-lg italic text-gold-700 sm:text-xl">Building Foundations. Empowering Growth.</p>
              <p className="mt-1 text-base font-medium text-forest-950 sm:text-lg">Let&rsquo;s Work Together.</p>

              <div aria-hidden className="mx-auto my-6 h-px w-4/5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

              <h2 className="font-display text-3xl font-bold text-gold-700">Contact:</h2>
              <address className="mt-3 space-y-1.5 text-base font-medium not-italic text-forest-900 sm:text-lg">
                <p className="font-semibold">Plot No. 151, Sector 58, Faridabad, Haryana 121004</p>
                <p>
                  Phone: {company.phones.map((p, i) => (<span key={p.tel}>{i > 0 && <span aria-hidden> • </span>}<a href={`tel:${p.tel}`} className="whitespace-nowrap underline-offset-4 hover:underline">{p.display}</a></span>))}
                </p>
                {[company.email.primary, company.email.secondary].map((e) => (
                  <p key={e} className="break-all">Email: <a href={`mailto:${e}`} className="underline-offset-4 hover:underline">{e}</a></p>
                ))}
              </address>

              <div aria-hidden className="mx-auto my-6 h-px w-4/5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

              <h2 className="font-display text-3xl font-bold text-gold-700">Services:</h2>
              <ul className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-x-2 gap-y-6">
                {serviceIcons.map((s) => (
                  <li key={s.id} className="flex flex-col items-center gap-2">
                    <span className="flex h-14 items-end">
                      <img src={asset(`/images/thank-you/icon-${s.id}.png`)} alt="" aria-hidden width={s.w * 2} height={s.h * 2} className="h-auto max-h-14 w-auto max-w-[3.5rem]" />
                    </span>
                    <span className="text-sm font-medium text-forest-950 sm:text-base">{s.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="border-t-[3px] border-gold-500 bg-forest-900 px-5 py-4 text-center text-sm font-semibold leading-snug text-gold-300 sm:text-base">
              GSR TerraCore Infra <span aria-hidden>•</span> Faridabad, Haryana <span aria-hidden>•</span> Building Foundations, Empowering Growth.
            </footer>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link href="/" className="btn btn-forest"><HomeIcon size={16} aria-hidden /> Home</Link>
      </div>
    </section>
  );
}
