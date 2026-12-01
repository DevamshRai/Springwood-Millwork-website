import { createSeoMeta } from "../seo";
import { InteriorPage, PageIntro } from "../components/interior-page";

export function meta() {
  return createSeoMeta({
    title: "Page Not Found | Springwood Millwork",
    description: "This page is unavailable. Return to Springwood Millwork's homepage or explore custom cabinetry and architectural millwork services in the Greater Toronto Area.",
    path: "/404",
    unavailable: true,
  });
}

export function NotFoundPage({ project = false }: { project?: boolean }) {
  return (
    <InteriorPage>
      <PageIntro eyebrow={project ? "404 · Project unavailable" : "404 · Page not found"} title={project ? "This project isn’t available." : "We couldn’t find that page."} estimate={false}>
        <p>{project ? "We couldn’t find a published project at this address. Browse the projects page or explore our services." : "The address may be incorrect, or the page may no longer be available. Return home or explore our services."}</p>
        <div className="interior-actions">
          <a className="home-action" href={project ? "/projects" : "/"}>{project ? "View projects" : "Back to home"} <span aria-hidden="true">↗</span></a>
          <a className="interior-link" href="/services">Explore our services</a>
        </div>
      </PageIntro>
    </InteriorPage>
  );
}

export default NotFoundPage;
