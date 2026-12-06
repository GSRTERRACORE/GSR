import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/ui";
import { BASE_PATH, SITE_URL, company } from "@/content/company";

const display = localFont({ src: "./Bitter.ttf", variable: "--font-display", display: "swap", weight: "100 900" });
const sans = localFont({ src: "./DMSans.ttf", variable: "--font-sans", display: "swap", weight: "100 1000" });

export const viewport: Viewport = { themeColor: "#0a2a1b", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}${BASE_PATH ? BASE_PATH + "/" : "/"}`),
  title: { default: `${company.name} – Construction, Manpower, Security & Real Estate | Faridabad`, template: `%s | ${company.name}` },
  description: company.description,
  applicationName: company.name,
  openGraph: { siteName: company.name, locale: "en_IN", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: `${SITE_URL}${BASE_PATH}/`,
    logo: `${SITE_URL}${BASE_PATH}/images/brand/gsr-logo.png`,
    description: company.description,
    email: [company.email.primary, company.email.secondary],
    telephone: company.phones.map((p) => p.tel),
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: company.phones[0].tel, email: company.email.primary, areaServed: "IN", availableLanguage: ["en", "hi"] }],
    slogan: company.tagline,
    address: { "@type": "PostalAddress", streetAddress: company.address.street, addressLocality: company.address.city, addressRegion: company.address.region, postalCode: company.address.postalCode, addressCountry: company.address.country },
    founder: { "@type": "Person", name: company.founder.name, jobTitle: company.founder.title },
    areaServed: company.statesServed.map((s) => ({ "@type": "State", name: s })),
  };
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={org} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
