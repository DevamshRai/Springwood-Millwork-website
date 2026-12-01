import { createSeoMeta } from "../seo";
import { InteriorPage, PageIntro } from "../components/interior-page";
import { ProjectGallery } from "../components/project-gallery";
import { approvedProjects } from "../content/projects";

export function meta() {
  return createSeoMeta({
    title: "Projects | Springwood Millwork",
    description: "Browse available project information from Springwood Millwork, a Toronto business manufacturing and installing custom cabinetry and architectural millwork.",
    path: "/projects",
  });
}

export default function Projects() {
  return (
    <InteriorPage>
      <PageIntro eyebrow="Projects" title="A closer look at the work." estimate={false}>
        <p>Explore Springwood Millwork’s custom cabinetry and architectural millwork when project photographs and details are available.</p>
      </PageIntro>
      <section className="container interior-projects" aria-labelledby="projects-heading">
        {approvedProjects.length ? (
          <><h2 id="projects-heading" className="interior-projects-heading">Published projects</h2><ProjectGallery projects={approvedProjects} /></>
        ) : (
          <div className="interior-row interior-split">
            <h2 id="projects-heading">No projects published yet.</h2>
            <div>
              <p>Project photographs and details are not available here yet. Explore our services or tell us about the work you have in mind.</p>
              <div className="interior-actions">
                <a className="interior-link" href="/services">Explore our services</a>
                <a className="home-action" href="/contact">Request an estimate <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        )}
      </section>
    </InteriorPage>
  );
}
