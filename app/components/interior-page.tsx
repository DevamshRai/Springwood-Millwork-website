import type { ReactNode } from "react";
import { HomeHeader } from "./home-header";
import { SiteFooter } from "./site-footer";
import "../routes/interior.css";

export function InteriorPage({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="springwood-site springwood-interior">
      <HomeHeader variant="light" />
      <main id="main" className="interior-main" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageIntro({ eyebrow, title, children, estimate = true }: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  estimate?: boolean;
}) {
  return (
    <div className="container interior-intro">
      <p className="interior-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="interior-lede">{children}</div>
      {estimate && <a className="home-action" href="/contact">Request an estimate <span aria-hidden="true">↗</span></a>}
    </div>
  );
}

export function EstimateSection({ title, children, secondary }: {
  title: string;
  children: ReactNode;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="interior-estimate">
      <div className="container interior-split">
        <h2>{title}</h2>
        <div>
          <p>{children}</p>
          <div className="interior-actions">
            <a className="home-action" href="/contact">Request an estimate <span aria-hidden="true">↗</span></a>
            {secondary && <a className="interior-link" href={secondary.href}>{secondary.label}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
