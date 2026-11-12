import { Wordmark } from "../components/home-header";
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
    <>
      <header className="site-header">
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="container header-layout">
          <Wordmark href="/" />
          <a href="/">Back to homepage</a>
        </div>
      </header>
      <main id="main" className="container section" tabIndex={-1}>
        <div className="estimate-content">
          <h1>Request an estimate</h1>
          <p>Tell us what you’re planning and where the project is located.</p>
          <p className="estimate-preview">Local preview. Use sample information. Entries are neither sent nor saved.</p>
          <EstimateForm />
        </div>
      </main>
    </>
  );
}
