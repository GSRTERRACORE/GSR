import { Download } from "lucide-react";
import { asset } from "@/content/company";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { PdfViewer } from "@/components/PdfViewer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Company Profile", "Explore the GSR company profile: company background, services, capabilities, experience and organisational structure – the complete 10-page document.", "/company-profile/");

const PDF = "/documents/GSR-TerraCore-Infra-Company-Profile.pdf";
const PDF_NAME = "GSR-TerraCore-Infra-Company-Profile.pdf";

export default function CompanyProfile() {
  return (
    <>
      <PageHero eyebrow="Company Profile" title="Get to Know GSR" intro="Explore our company background, services, capabilities, experience and organisational structure.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={asset(PDF)} download={PDF_NAME} className="btn btn-gold"><Download size={16} aria-hidden /> Download Company Profile</a>
          <a href="#profile-document" className="btn btn-outline-light">View online</a>
        </div>
      </PageHero>
      <section id="profile-document" className="scroll-mt-20 bg-ivory-50 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Official document" title="GSR Company Profile" intro="Official Company Profile – 10 Pages" />
          <div className="mt-10"><PdfViewer src={PDF} downloadName={PDF_NAME} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
