import { estimateHref, siteNav } from "../content/home";
import { Wordmark } from "./home-header";
import { useLocation } from "react-router";

export function SiteFooter() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/$/, "") || "/";
  const isContact = pathname === "/contact";
  return (
    <footer className="home-footer">
      <div className="container home-footer-grid">
        <div>
          <Wordmark href={pathname === "/" ? "#top" : "/"} />
          <p>Toronto, Ontario<br />Serving the Greater Toronto Area</p>
        </div>
        <nav aria-label="Footer navigation">
          {siteNav.map(({ href, label }) => (
            <a key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <div className="home-footer-contact">
          <a href={isContact ? "#main" : estimateHref} aria-current={isContact ? "page" : undefined}>
            Contact <span aria-hidden="true">↗</span>
          </a>
          <p>Email and phone pending approval</p>
        </div>
      </div>
      <div className="container home-footer-end">© Springwood Millwork</div>
    </footer>
  );
}
