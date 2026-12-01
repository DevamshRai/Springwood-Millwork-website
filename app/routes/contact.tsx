import { HomeHeader } from "../components/home-header";
import { SiteFooter } from "../components/site-footer";
import { EstimateForm } from "../features/inquiry/estimate-form";
import "./contact.css";

export function meta() {
  return [
    { title: "Request an Estimate | Springwood Millwork" },
    {
      name: "description",
      content: "Share the location and scope of your custom cabinetry or millwork project in the Greater Toronto Area.",
    },
  ];
}

export default function Contact() {
  return (
    <div id="top" className="springwood-site springwood-contact">
      <HomeHeader variant="light" />
      <main id="main" className="contact-main" tabIndex={-1}>
        <div className="container contact-layout">
          <div className="contact-intro">
            <a className="contact-back" href="/"><span aria-hidden="true">←</span> Back to homepage</a>
            <div>
              <h1>Request an estimate</h1>
              <p>Tell us what you’re planning. A short description of the scope, location and timing is enough to get started.</p>
            </div>
          </div>
          <div className="contact-body">
            <div className="contact-inquiry">
              <p className="estimate-preview">Local preview. Use sample information. Entries are neither sent nor saved.</p>
              <EstimateForm />
            </div>
            <aside className="contact-sidebar" aria-label="Springwood contact information">
              <div>
                <h2>Springwood Millwork</h2>
                <p className="contact-city">Toronto, Ontario</p>
                <p>Serving the Greater Toronto Area.</p>
              </div>
              <div>
                <h2>Phone, email and hours</h2>
                <p>Details pending confirmation.</p>
              </div>
              <div>
                <h2>Drawings &amp; tender documents</h2>
                <p>If you have drawings or specifications, mention them in the project scope.</p>
              </div>
            </aside>
          </div>
        </div>
        <section className="contact-location" aria-labelledby="contact-location-title">
          <div className="container">
            <div className="contact-location-heading">
              <div>
                <h2 id="contact-location-title">Based in Toronto</h2>
                <p>Custom cabinetry and architectural millwork across the Greater Toronto Area.</p>
              </div>
              <a href="https://www.openstreetmap.org/#map=12/43.674/-79.385">Explore Toronto <span aria-hidden="true">↗</span></a>
            </div>
            <iframe
              className="contact-map"
              title="Street map of Toronto, Ontario"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-79.52%2C43.605%2C-79.25%2C43.743&amp;layer=mapnik"
            />
          </div>
        </section>
      </main>
      <SiteFooter fromContact />
    </div>
  );
}
