import { createSeoMeta } from "../seo";
import { EstimateSection, InteriorPage, PageIntro } from "../components/interior-page";

export function meta() {
  return createSeoMeta({
    title: "Cabinetry & Millwork Services in the GTA | Springwood Millwork",
    description: "Explore custom cabinetry, architectural millwork, installation, residential kitchens, and reception desks and counters from Springwood Millwork in the GTA.",
    path: "/services",
  });
}

const services = [
  { title: "Custom cabinetry", description: "Custom cabinetry, manufactured and installed for your space." },
  { title: "Architectural millwork", description: "Architectural millwork for interiors, with manufacturing and installation by Springwood Millwork." },
  { title: "Installation", description: "Installation of custom cabinetry and architectural millwork across the Greater Toronto Area." },
  { title: "Residential kitchens", description: "Custom cabinetry for residential kitchens, from manufacturing to installation." },
  { title: "Reception desks and counters", description: "Custom reception desks and counters for commercial interiors." },
] as const;

export default function Services() {
  return (
    <InteriorPage>
      <PageIntro eyebrow="Services" title="Custom cabinetry. Architectural millwork.">
        <p>Springwood Millwork manufactures and installs custom cabinetry and architectural millwork in the Greater Toronto Area. From residential kitchens to reception desks and counters, explore the services for your space.</p>
      </PageIntro>
      <div className="container interior-rows">
        {services.map(({ title, description }) => (
          <section className="interior-row interior-split" key={title}>
            <h2>{title}</h2><p>{description}</p>
          </section>
        ))}
      </div>
      <EstimateSection title="Tell us about your space.">Share your project type, location and the cabinetry or millwork you have in mind.</EstimateSection>
    </InteriorPage>
  );
}
