import { useEffect, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";
import { useLocation } from "react-router";
import { estimateHref, siteNav } from "../content/home";

export function Wordmark({ href = "#top" }: { href?: string }) {
  return (
    <a className="wordmark" href={href} aria-label="Springwood Millwork home">
      <span>Springwood</span>
      <span>Millwork</span>
    </a>
  );
}

export function HomeHeader({ variant = "overlay" }: { variant?: "overlay" | "light" }) {
  const [scrollState, setScrollState] = useState<"top" | "hidden" | "shown">("top");
  const location = useLocation();
  const pathname = location.pathname.replace(/\/$/, "") || "/";
  const isContact = pathname === "/contact";
  const isInterior = variant === "light";

  useEffect(() => {
    if (isInterior) return;
    let previous = window.scrollY;

    function updateHeader() {
      const position = window.scrollY;
      if (position <= 24) {
        setScrollState("top");
      } else if (Math.abs(position - previous) >= 5) {
        setScrollState(position > previous ? "hidden" : "shown");
      } else {
        return;
      }
      previous = position;
    }

    if (previous > 24) setScrollState("shown");
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, [isInterior]);

  function closeOnBlur(event: FocusEvent<HTMLDetailsElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
  }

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
    <header className="site-header home-header" data-variant={variant} data-scroll-state={scrollState}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container header-layout">
        <Wordmark href={pathname === "/" ? "#top" : "/"} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {siteNav.map(({ href, label }) => <a href={href} key={href} aria-current={pathname === href ? "page" : undefined}>{label}</a>)}
        </nav>
        <a className="home-action header-estimate" href={isContact ? "#main" : estimateHref} aria-current={isContact ? "page" : undefined}>Request an estimate <span aria-hidden="true">↗</span></a>
        <details className="mobile-menu" onKeyDown={dismissMenu} onBlur={closeOnBlur}>
          <summary>Menu</summary>
          <nav aria-label="Main navigation">
            {siteNav.map(({ href, label }) => (
              <a href={href} key={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenu}>{label}</a>
            ))}
            <a href={isContact ? "#main" : estimateHref} aria-current={isContact ? "page" : undefined} onClick={closeMenu}>Request an estimate <span aria-hidden="true">↗</span></a>
          </nav>
        </details>
      </div>
    </header>
  );
}
