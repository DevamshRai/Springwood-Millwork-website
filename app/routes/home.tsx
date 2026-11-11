import { HomeHeader, Wordmark } from "../components/home-header";
import { estimateHref, services } from "../content/home";

export function meta() {
  return [
    { title: "Springwood Millwork | Custom Cabinetry & Millwork in the GTA" },
    { name: "description", content: "Springwood Millwork manufactures and installs custom cabinetry and architectural millwork for homes and commercial interiors in the Greater Toronto Area." },
  ];
}

export default function Home() {
  return (
    <div id="top">
      <HomeHeader />
      <main id="main" className="isolate" tabIndex={-1}>
        <section className="hero" aria-labelledby="home-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Greater Toronto Area</p>
              <h1 id="home-title">Custom millwork<br /><em>Made to fit.</em></h1>
              <p>Custom cabinetry and architectural millwork for homes and commercial interiors.</p>
              <a className="button button-light" href={estimateHref}>Request an estimate <span aria-hidden="true">↗</span></a>
            </div>
            <div className="drawing" aria-hidden="true">
              <div className="drawing-grid">
                <span className="drawing-frame" />
                <span className="drawing-inset" />
                <span className="drawing-panel" />
                <span className="drawing-bench" />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="container intro section" tabIndex={-1}>
          <p className="eyebrow">About Springwood</p>
          <div>
            <h2>From kitchens to reception desks</h2>
            <p>Based in Toronto, Springwood Millwork manufactures and installs cabinetry and architectural millwork across the Greater Toronto Area. We make custom woodwork for the rooms people live and work in.</p>
          </div>
        </section>

        <section id="services" className="services-section" tabIndex={-1}>
          <div className="container section services-layout">
            <div>
              <p className="eyebrow">Services</p>
              <h2>What we make<br />and install</h2>
            </div>
            <ul className="services-list">
              {services.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className="projects-section" tabIndex={-1}>
          <div className="container section projects-layout">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2>Projects</h2>
            </div>
            <div className="projects-empty">
              <h3>Project photos are pending approval.</h3>
              <p>We’ll share project photos and details here once they’re approved for publication.</p>
            </div>
          </div>
        </section>

        <section id="process" className="container section process-section" tabIndex={-1}>
          <p className="eyebrow">Our process</p>
          <h2>From manufacturing<br />to installation</h2>
          <div className="process-steps">
            <div>
              <h3>Manufacturing</h3>
              <p>We manufacture the cabinetry or millwork for your project.</p>
            </div>
            <div>
              <h3>Installation</h3>
              <p>We fit the finished pieces on site.</p>
            </div>
          </div>
        </section>

        <section id="estimate" className="estimate-section" tabIndex={-1}>
          <div className="container section estimate-layout">
            <div>
              <p className="eyebrow">Project inquiries</p>
              <h2>Request an estimate</h2>
            </div>
            <div className="estimate-note">
              <p>Tell us what you’re planning and where the project is located. The preview form does not send inquiries.</p>
              <a className="button mt-5" href={estimateHref}>Request an estimate <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-layout">
          <Wordmark />
          <p>Toronto, Ontario · Serving the Greater Toronto Area<br /><span className="footer-draft">Email and phone pending approval</span></p>
          <a href={estimateHref}>Contact <span className="footer-draft">(preview)</span> <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
