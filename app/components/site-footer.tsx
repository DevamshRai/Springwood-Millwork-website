import { estimateHref, siteNav } from "../content/home";
import { Wordmark } from "./home-header";

export function SiteFooter({ fromContact = false }: { fromContact?: boolean }) {
  return (
    <footer className="home-footer">
      <div className="container home-footer-grid">
        <div>
          <Wordmark href={fromContact ? "/" : "#top"} />
          <p>Toronto, Ontario<br />Serving the Greater Toronto Area</p>
        </div>
        <nav aria-label="Footer navigation">
          {siteNav.map(({ href, label }) => (
            <a key={href} href={fromContact ? `/${href}` : href}>{label}</a>
          ))}
        </nav>
        <div className="home-footer-contact">
          <a href={fromContact ? "#main" : estimateHref} aria-current={fromContact ? "page" : undefined}>
            Contact <span aria-hidden="true">↗</span>
          </a>
          <p>Email and phone pending approval</p>
        </div>
      </div>
      <div className="container home-footer-end">© Springwood Millwork</div>
    </footer>
  );
}
