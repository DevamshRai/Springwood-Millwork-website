import { HomeHeader, Wordmark } from "../components/home-header";
import { services } from "../content/home";

export function meta() {
  return [
    { title: "Springwood Millwork | Custom Cabinetry & Architectural Millwork" },
    { name: "description", content: "Custom cabinetry, architectural millwork, and installation for residential and commercial interiors in the Greater Toronto Area." },
  ];
}

export default function Home() {
  return (
    <div id="top">
      <HomeHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="home-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Greater Toronto Area</p>
              <h1 id="home-title">Custom millwork<br />for <em>your space.</em></h1>
              <p>Cabinetry and architectural millwork for residential and commercial interiors.</p>
              <a className="button button-light" href="#estimate">Request an estimate <span aria-hidden="true">↗</span></a>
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
            <h2>Woodwork made to fit.</h2>
            <p>Springwood Millwork manufactures and installs custom woodwork across the Greater Toronto Area. We work on residential and commercial interiors, from kitchen cabinetry and built-in storage to reception desks and counters.</p>
          </div>
        </section>

        <section id="services" className="services-section" tabIndex={-1}>
          <div className="container section services-layout">
            <div>
              <p className="eyebrow">Services</p>
              <h2>What we make<br />and install.</h2>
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
              <p>Finished-work photography and project details will appear here once they’re approved for publication.</p>
            </div>
          </div>
        </section>

        <section id="process" className="container section process-section" tabIndex={-1}>
          <p className="eyebrow">Our process</p>
          <h2>From manufacturing<br />to installation.</h2>
          <div className="process-steps">
            <div>
              <h3>Manufacturing</h3>
              <p>Cabinetry and millwork are made to the dimensions and specifications of the project.</p>
            </div>
            <div>
              <h3>Installation</h3>
              <p>The finished pieces are fitted on site so the millwork meets the surrounding surfaces and finishes.</p>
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
              <p className="eyebrow">Draft contact section</p>
              <p>The inquiry form and public contact details are pending approval.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-layout">
          <Wordmark />
          <p>Greater Toronto Area, Ontario<br /><span className="footer-draft">Email and phone pending approval</span></p>
          <a href="#estimate">Contact <span className="footer-draft">(draft)</span> <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
