import { createSeoMeta } from "../seo";
import { EstimateSection, InteriorPage, PageIntro } from "../components/interior-page";

export function meta() {
  return createSeoMeta({
    title: "Starting Your Project | Springwood Millwork",
    description: "Prepare an estimate inquiry for cabinetry or architectural millwork. Describe your space, project location, scope and desired timing.",
    path: "/our-process",
  });
}

const prompts = [
  { title: "Describe the space", description: "Tell us the project type and location. Is it a residential kitchen, a reception area or another space needing cabinetry or millwork?" },
  { title: "Outline the work", description: "Describe the cabinetry or millwork you need and give your project a name." },
  { title: "Share the timing you have in mind", description: "If you know your desired timeline or tender closing date, include it with your inquiry." },
] as const;

export default function OurProcess() {
  return (
    <InteriorPage>
      <PageIntro eyebrow="Our process" title="Start with your space.">
        <p>Springwood Millwork manufactures and installs custom cabinetry and architectural millwork. To start an estimate inquiry, describe the space and the work you have in mind.</p>
      </PageIntro>
      <section className="container interior-preparation" aria-labelledby="preparation-title">
        <h2 id="preparation-title">Before you inquire.</h2>
        <aside className="interior-review-note" aria-label="Local review notice">
          <p>Local review draft. These prompts help you prepare an inquiry. The detailed project process requires owner confirmation.</p>
        </aside>
        <ul className="interior-rows" role="list">
          {prompts.map(({ title, description }) => (
            <li className="interior-row interior-split" key={title}><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ul>
      </section>
      <EstimateSection title="Tell us about your project.">Describe your space and the work you have in mind.</EstimateSection>
    </InteriorPage>
  );
}
