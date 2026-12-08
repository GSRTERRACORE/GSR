import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { ProjectTable } from "@/components/ProjectTable";
import { projectsCompleted, projectsOngoing } from "@/content/company";
import { pageMeta } from "@/lib/seo";
import { ProjectsGallery } from "./ProjectsGallery";

export const metadata = pageMeta("Projects & Work", "Photographs and major projects of GSR TerraCore Infra – road, highway, bridge, metro station excavation, earthwork, building, drain and civil work, with completed and ongoing project lists.", "/projects/");

export default function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects & work" title="Road, highway, bridge, building and civil work." intro="A look at the work carried out by our teams – from GSB levelling, asphalt laying and earthwork to drain concrete, culverts, raft foundations and metro station excavation.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#gallery" className="btn btn-gold">Photo gallery</a>
          <a href="#major-projects" className="btn btn-outline-light">Major projects</a>
        </div>
      </PageHero>
      <section id="gallery" className="container-page scroll-mt-20 py-16 sm:py-20"><ProjectsGallery /></section>

      <section id="major-projects" className="scroll-mt-20 bg-ivory-100 py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Major projects" title="Major projects executed and in progress" intro="Project details are shown as supplied by the company." />
          <div className="mt-12 space-y-16">
            <ProjectTable id="completed-projects" title="Major projects executed and accomplished" rows={projectsCompleted} authorityLabel="Authority" />
            <ProjectTable id="ongoing-projects" title="Major projects – work in progress" rows={projectsOngoing} authorityLabel="Company" />
          </div>
        </div>
      </section>
      <CtaBand title="Have a project in mind?" />
    </>
  );
}
