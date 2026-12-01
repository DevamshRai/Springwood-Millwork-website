import { createSeoMeta } from "../seo";
import { EstimateSection, InteriorPage, PageIntro } from "../components/interior-page";

export function meta() {
  return createSeoMeta({
    title: "About Springwood Millwork | Toronto & GTA",
    description: "Springwood Millwork is based in Toronto, Ontario, serving the Greater Toronto Area with custom cabinetry and architectural millwork manufacturing and installation.",
    path: "/about",
  });
}

export default function About() {
  return (
    <InteriorPage>
      <PageIntro eyebrow="About Springwood" title="Millwork in Toronto. For spaces across the GTA.">
        <p>Springwood Millwork is based in Toronto, Ontario, serving the Greater Toronto Area with custom cabinetry and architectural millwork.</p>
      </PageIntro>
      <section className="container interior-row interior-split interior-about">
        <h2>Manufacturing and installation.</h2>
        <p>Our work includes residential kitchen cabinetry, architectural millwork, reception desks and counters. We manufacture and install cabinetry and millwork for these spaces.</p>
      </section>
      <EstimateSection title="What are you planning?" secondary={{ href: "/services", label: "Explore our services" }}>Tell us where your project is and what you need.</EstimateSection>
    </InteriorPage>
  );
}
