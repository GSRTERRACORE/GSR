import { CtaBand, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { ProjectsGallery } from "./ProjectsGallery";

export const metadata = pageMeta("Projects & Work", "Photographs of GSR TerraCore Infra road, highway, bridge, building, drain and civil work – asphalt, GSB, RE wall, PQC, culverts, raft foundations and more.", "/projects/");

export default function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects & work" title="Road, highway, bridge, building and civil work." intro="A look at the work carried out by our teams – from GSB levelling and asphalt laying to drain concrete, culverts, raft foundations and high-rise building work." />
      <section className="container-page py-16 sm:py-20"><ProjectsGallery /></section>
      <CtaBand title="Have a project in mind?" />
    </>
  );
}
