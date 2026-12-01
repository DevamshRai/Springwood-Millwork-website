import { createSeoMeta } from "../seo";
import { useParams } from "react-router";
import { EstimateSection, InteriorPage } from "../components/interior-page";
import { approvedProjects, type ProjectRecord } from "../content/projects";
import { NotFoundPage } from "./not-found";

export function meta({ params, error }: { params: { slug?: string }; error?: unknown }) {
  const project = !error && approvedProjects.find((entry) => entry.slug === params.slug);
  return createSeoMeta(project ? {
    title: `${project.title} | Springwood Millwork`,
    description: project.summary,
    path: `/projects/${project.slug}`,
  } : {
    title: "Project Unavailable | Springwood Millwork",
    description: "This project is unavailable. Browse published projects or explore Springwood Millwork's cabinetry and architectural millwork services.",
    path: "/404",
    unavailable: true,
  });
}

export function ProjectDetailContent({ project }: { project: ProjectRecord }) {
  return (
    <InteriorPage>
      <div className="container interior-intro interior-project-intro">
        <a className="interior-link" href="/projects"><span aria-hidden="true">←</span> Back to projects</a>
        <h1>{project.title}</h1>
        <p className="interior-lede">{project.summary}</p>
        <dl className="interior-project-facts">
          <div><dt>Scope</dt><dd>{project.category}</dd></div>
          {project.location && <div><dt>Location</dt><dd>{project.location}</dd></div>}
        </dl>
      </div>
      <div className="container interior-project-body">
        <img className="interior-project-cover" {...project.image} sizes="(max-width: 800px) calc(100vw - 36px), 90vw" />
        <section className="interior-row interior-split" aria-labelledby="project-description-title">
          <h2 id="project-description-title">About the project</h2>
          <div>{project.description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        </section>
        {project.gallery.length > 0 && <section className="interior-detail-gallery" aria-label="Project photographs">
          {project.gallery.map((image) => <img key={image.src} {...image} loading="lazy" sizes="(max-width: 800px) calc(100vw - 36px), 90vw" />)}
        </section>}
      </div>
      <EstimateSection title="Tell us about your space.">Share your project type, location and the cabinetry or millwork you have in mind.</EstimateSection>
    </InteriorPage>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = approvedProjects.find((entry) => entry.slug === slug);
  return project ? <ProjectDetailContent project={project} /> : <NotFoundPage project />;
}
