import type { KeyboardEvent, MouseEvent } from "react";
import { estimateHref } from "../content/home";

const sections = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Our process" },
];

export function Wordmark({ href = "#top" }: { href?: string }) {
  return (
    <a className="wordmark" href={href} aria-label="Springwood Millwork home">
      <span>Springwood</span>
      <span>Millwork</span>
    </a>
  );
}

export function HomeHeader() {
  function closeMenu(event: MouseEvent<HTMLAnchorElement>) {
    const menu = event.currentTarget.closest("details");
    if (!menu) return;

    menu.open = false;
    const fragment = event.currentTarget.hash.slice(1);
    if (fragment) {
      document.getElementById(fragment)?.focus({ preventScroll: true });
    }
  }

  function dismissMenu(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape" && event.currentTarget.open) {
      event.currentTarget.open = false;
      event.currentTarget.querySelector("summary")?.focus();
    }
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container header-layout">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="button header-estimate" href={estimateHref}>Request an estimate <span aria-hidden="true">↗</span></a>
        <details className="mobile-menu" onKeyDown={dismissMenu}>
          <summary>Menu</summary>
          <nav aria-label="Main navigation">
            {sections.map(({ href, label }) => (
              <a href={href} key={href} onClick={closeMenu}>{label}</a>
            ))}
            <a href={estimateHref} onClick={closeMenu}>Request an estimate <span aria-hidden="true">↗</span></a>
          </nav>
        </details>
      </div>
    </header>
  );
}
