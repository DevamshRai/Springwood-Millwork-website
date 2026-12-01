import { createSeoMeta } from "../seo";
import { HomeHeader } from "../components/home-header";
import { HomeSlideshow } from "../components/home-slideshow";
import { ProjectGallery } from "../components/project-gallery";
import { SiteFooter } from "../components/site-footer";
import { estimateHref, processSteps, publishedProjects, services } from "../content/home";
import "./home.css";

const showDemoPhotography = import.meta.env.DEV || import.meta.env.VITE_HOME_DEMO === "1";
const displayServices = showDemoPhotography
  ? [...services.filter(({ illustration }) => illustration), ...services.filter(({ illustration }) => !illustration)]
  : services;

export function meta() {
  return createSeoMeta({
    title: "Springwood Millwork | Custom Cabinetry & Millwork in the GTA",
    description: "Springwood Millwork manufactures and installs custom cabinetry and architectural millwork for homes and commercial interiors in the Greater Toronto Area.",
    path: "/",
  });
}

function EstimateLink() {
  return (
    <a className="home-action" href={estimateHref}>
      Request an estimate
    </a>
  );
}

export default function Home() {
  const heroCopy = (
    <div className="container home-hero-copy">
      <h1 id="home-title">A place for everything.</h1>
      <p>Custom cabinetry and millwork for homes and businesses across the GTA.</p>
      <EstimateLink />
    </div>
  );

  return (
    <div id="top" className="springwood-site springwood-home">
      <HomeHeader />
      <main id="main" className="isolate" tabIndex={-1}>
        {showDemoPhotography ? (
          <HomeSlideshow>{heroCopy}</HomeSlideshow>
        ) : (
          <section className="home-hero home-hero--still" aria-labelledby="home-title">{heroCopy}</section>
        )}

        <section id="about" className="home-company" aria-labelledby="home-about-title" tabIndex={-1}>
          <div className="container section home-split">
            <div>
              <h2 id="home-about-title">Springwood Millwork</h2>
              <p className="home-lead">From Toronto, we make and install custom cabinetry and architectural millwork across the Greater Toronto Area.</p>
            </div>
            {showDemoPhotography && (
              <figure className="craft-photo">
                <img src="/__demo/built-ins-1600.webp" srcSet="/__demo/built-ins-800.webp 800w, /__demo/built-ins-1600.webp 1600w" sizes="(max-width: 640px) 100vw, 52vw" width={1600} height={1067} alt="" loading="lazy" />
                <figcaption>Illustrative built-in cabinetry</figcaption>
              </figure>
            )}
          </div>
        </section>

        <section id="services" className="container section home-capabilities" aria-labelledby="home-services-title" tabIndex={-1}>
          <h2 id="home-services-title">From the grain to the fit.</h2>
          {showDemoPhotography && <p className="home-services-photo-note">Illustrative photography</p>}
          <ul className={showDemoPhotography ? "home-service-grid home-service-grid--illustrated" : "home-service-grid"} role="list">
            {displayServices.map(({ title, description, illustration }) => (
              <li key={title} className={showDemoPhotography && illustration ? "home-service-card" : "home-service-row"}>
                {showDemoPhotography && illustration && (
                  <img
                    data-scene={illustration.name}
                    src={`/__demo/${illustration.name}-800.webp`}
                    srcSet={`/__demo/${illustration.name}-800.webp 800w, /__demo/${illustration.name}-1600.webp 1600w`}
                    sizes="(max-width: 640px) 100vw, (max-width: 800px) 50vw, 33vw"
                    width={1600}
                    height={illustration.height}
                    alt=""
                    loading="lazy"
                  />
                )}
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="home-projects" aria-labelledby="home-projects-title" tabIndex={-1}>
          <div className={publishedProjects.length ? "container section" : "container section home-split"}>
            <h2 id="home-projects-title">The project folio</h2>
            <ProjectGallery projects={publishedProjects} />
          </div>
        </section>

        <section id="process" className="container section home-process" aria-labelledby="home-process-title" tabIndex={-1}>
          <h2 id="home-process-title">From brief to installation.</h2>
          <ol className="home-process-grid" role="list">
            {processSteps.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="estimate" className={showDemoPhotography ? "home-estimate home-estimate--demo" : "home-estimate"} aria-labelledby="home-estimate-title" tabIndex={-1}>
          {showDemoPhotography && <img className="home-estimate-photo" src="/__demo/kitchen-1600.webp" srcSet="/__demo/kitchen-800.webp 800w, /__demo/kitchen-1600.webp 1600w" sizes="100vw" width={1600} height={2400} alt="" loading="lazy" />}
          <div className="container section home-split">
            <h2 id="home-estimate-title">Tell us about your project.</h2>
            <div>
              <p className="home-lead">Share what you need made or installed and where the project is located.</p>
              <EstimateLink />
            </div>
            {showDemoPhotography && <p className="home-demo-label">Illustrative photography</p>}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
