# Phase 2 homepage and estimate QA

Review the production preview at `http://127.0.0.1:4173/` and `http://127.0.0.1:4173/contact`. The estimate form accepts sample values for local validation.

**Final Chrome results.** 24 homepage checks and 8 estimate checks passed, with exit code 0 for both scripts. Homepage widths were 320, 375, 376, 390, 640, 641, 768, 800, 801, 1024 and 1440 CSS px. Contact was checked at 320, 390 and 1440 CSS px.

## Findings from the first run

| Priority | Finding | Reproduction and evidence |
| --- | --- | --- |
| P1 | The mobile menu’s estimate link could not be activated by pointer. | At 390 px, open Menu and click Request an estimate. Playwright reports that the hero description intercepts the pointer. Keyboard activation of homepage section links still worked. |
| P1 | Direct slashless contact requests served the homepage HTML. | The initial Vite preview returned 200 and the homepage H1 for `/contact`. The responses to `/contact/` and `/contact/index.html` contained the contact H1 and form. With JavaScript disabled, the slashless URL remained on homepage content. With JavaScript enabled, React recovered after reporting hydration error #418. |

The retest confirmed the mobile estimate link works by pointer, the menu still handles keyboard focus and Escape, and the slashless contact route displays its pre-rendered heading with JavaScript disabled. Direct contact loads and reloads produced no browser errors. The form displayed accessible validation and local success, preserved valid input during correction, reset on reload, and made zero submission requests or changes to the URL, cookies, local storage or session storage.

## Reproduce

Run the production build using the pinned Node version, start the preview in one terminal and run the browser checks in another. The browser checks use installed Chrome.

```powershell
npm.cmd run build
npm.cmd run preview -- --strictPort
```

```powershell
node docs/qa/check-home.mjs http://127.0.0.1:4173/
node docs/qa/check-estimate.mjs http://127.0.0.1:4173/
```

The scripts use isolated browser contexts and synthetic sample details. Submission attempts are intercepted and counted so unexpected requests cannot transmit sample data.

## Evidence

- [Desktop homepage](phase-2-home-1440.png) and [mobile homepage](phase-2-home-390.png)
- [Open mobile menu](phase-2-home-390-menu.png)
- [Desktop estimate form](phase-2-contact-1440.png) and [mobile estimate form](phase-2-contact-390.png)
- [Mobile local validation success](phase-2-contact-390-success.png)

Firefox, WebKit, screen-reader testing, a full WCAG audit and deployed delivery are outside this run.
