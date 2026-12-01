import { EstimateSection, InteriorPage, PageIntro } from "../components/interior-page";

export function meta() {
  return [
    { title: "Starting Your Project | Springwood Millwork" },
    { name: "description", content: "Prepare an estimate inquiry for cabinetry or architectural millwork. Describe your space, project location, scope and desired timing." },
  ];
}

const prompts = [
  { title: "Describe the space", description: "Tell us the project type and location, whether it is a residential kitchen, a reception area or another space requiring cabinetry or millwork." },
  { title: "Outline the work", description: "Describe the cabinetry or millwork you need. Include the project name and scope so your inquiry has a clear starting point." },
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
      <EstimateSection title="Put your project into words.">Use the estimate form to describe your space and scope.</EstimateSection>
    </InteriorPage>
  );
}
