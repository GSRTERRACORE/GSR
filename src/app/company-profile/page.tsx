import { Download } from "lucide-react";
import { asset } from "@/content/company";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { PdfViewer } from "@/components/PdfViewer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Company Profile", "Explore the GSR company profile: company background, services, capabilities, experience and organisational structure – the complete 21-page document.", "/company-profile/");

const PDF = "/documents/gsr-company-profile.pdf";

export default function CompanyProfile() {
  return (
    <>
      <PageHero eyebrow="Company Profile" title="Get to Know GSR" intro="Explore our company background, services, capabilities, experience and organisational structure.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={asset(PDF)} download="GSR-Company-Profile.pdf" className="btn btn-gold"><Download size={16} aria-hidden /> Download Company Profile</a>
          <a href="#profile-document" className="btn btn-outline-light">View online</a>
        </div>
      </PageHero>
      <section id="profile-document" className="scroll-mt-20 bg-ivory-50 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Official document" title="GSR Company Profile" intro="Official Company Profile – 21 Pages" />
          <div className="mt-10"><PdfViewer src={PDF} downloadName="GSR-Company-Profile.pdf" /></div>
          <p className="mt-4 text-xs text-ink-soft">The document is shown exactly as supplied by the company and issued under the name GSR Super Manpower &amp; Construction Services.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
