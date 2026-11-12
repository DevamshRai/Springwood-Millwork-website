# Springwood homepage and local estimate acceptance plan

Use this plan on the local production build after integrating the homepage update and the estimate form at `/contact`. The [Phase 1 report](phase-1-homepage.md) records the earlier Chrome run. The cases below are pending on the integrated build.

## Reproduce the baseline

From the project folder, use the Node version in `.nvmrc`. In PowerShell run each command and verify its exit status before starting the next. Keep the preview running while checking the site.

```powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview -- --strictPort
```

In a second PowerShell window, run the existing smoke script against the production preview. It launches installed Chrome and writes full-page and viewport screenshots to this folder. Save evidence under the reviewed build identifier before rerunning if comparison is needed.

```powershell
node docs/qa/check-home.mjs http://127.0.0.1:4173/
```

The Phase 1 script expects the old `#estimate` fragment and draft footer label. Update those assertions when the estimate links move to `/contact`, while retaining assertions for the remaining homepage fragments. Verify direct loads, refresh and back navigation. Add Firefox and WebKit coverage for the critical flows with Playwright-managed browsers. The Phase 1 script uses Chromium with a Chrome-family channel.

## Responsive matrix

| Viewports in CSS pixels | Coverage | Pass criteria |
| --- | --- | --- |
| 320 × 844 and 390 × 844 | Existing smoke checks, plus mobile menu, typography, hero action, portfolio empty state and contact | No horizontal overflow. Headlines and controls fit, and all content and destinations remain reachable. |
| 375/376 and 640/641 widths | Inspect both sides of the current small-layout breakpoints | Text wraps within its column and section spacing stays readable through the transition. |
| 768 × 844 and 800/801 widths | Existing 768 and 801 smoke checks, plus inspect the navigation boundary | The current menu switches from mobile at 800 to desktop at 801. Exactly one main navigation is operable. Closed mobile links stay out of the tab order. |
| 1024 × 844 and 1440 × 1000 | Existing smoke checks, plus full-page visual review | Header, grid, actions and footer fit without collisions. Compare the hero, typography, spacing and content order against the approved specification. |
| 844 × 390 landscape | Short screen and opened navigation | The menu, its last link and the estimate action remain reachable by scrolling and keyboard. |

Run the critical navigation, estimate and layout checks at 390 and 1440 widths in Chromium, Firefox and WebKit. Record browser versions and any coverage blocked by the local environment.

## Homepage cases

| Case | Run | Pass criteria |
| --- | --- | --- |
| Load and rendering | Existing smoke | Root returns 200. No page errors, failed requests, broken images or unexpected error responses. Approved local fonts load and the page remains readable with fallback fonts. |
| Page structure | Existing smoke plus manual | Document language is `en-CA`. One main landmark and one descriptive H1. Header, main and footer read in a logical order, with nonempty page title and description. |
| Links and history | Adapted smoke plus manual | Every rendered anchor has a valid target. Header, hero, mobile menu and footer estimate links reach `/contact`. Load `/contact` and a home fragment directly and refresh each. Navigate back to the home page and verify its navigation and estimate action are still operable. |
| Content integrity | Manual | Show the five approved service categories, GTA service area and honest project empty state. Check claims and photography against owner approval. Confirm that decorative hero geometry never reads as a finished project. |
| Keyboard regressions | Existing smoke plus manual | First Tab reveals the skip link and Enter moves focus to main. Open mobile navigation with Enter or Space, traverse links, and close with Escape to restore focus. Selecting a section closes the menu and places focus at the destination. |
| Pre-rendered output | Adapted smoke plus source check | With JavaScript disabled, homepage headline, services and estimate link remain available, and `/contact` renders its heading and preview context on a direct load. Confirm script-disabled form interaction never submits values to the URL or network. Review output retains `noindex` during this round. |

## WCAG 2.2 AA checks

Use an axe scan in desktop default, mobile menu closed and mobile menu open states. Review incomplete findings manually and attach results. The lead can assign an existing scanner or approve adding `@axe-core/playwright` during implementation. Run manual checks for criteria the scan cannot establish. [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

| Manual check | Pass criteria |
| --- | --- |
| Zoom, reflow and text spacing | At 200% text enlargement and 320 CSS px reflow, text and functionality remain available. Apply WCAG text spacing overrides and confirm headings, controls and paragraphs do not clip or overlap. See 1.4.4, 1.4.10 and 1.4.12. |
| Contrast and targets | Text contrast is at least 4.5:1 for normal text and 3:1 for large text. Relevant component boundaries and state indicators reach 3:1 where required. Pointer targets meet 24 × 24 CSS px or a documented WCAG exception. See 1.4.3, 1.4.11 and 2.5.8. |
| Keyboard and focus | Tab and Shift+Tab follow visual order without traps. The focused control stays visible and is not entirely obscured by author-created content. Check focused links in and outside the mobile menu. See 2.1.1, 2.1.2, 2.4.3, 2.4.7 and 2.4.11. |
| Screen reader | In NVDA with Chrome or Edge, navigate by landmarks and headings. Listen for meaningful link and control names, the menu’s expanded state, and the destination after navigation. Decorative illustration stays out of the reading order. See 1.1.1, 1.3.1, 2.4.4 and 4.1.2. |
| Motion preference | With reduced motion enabled, the hero stays still and movement is never necessary to use the page. Compare interaction feedback with the default setting. |

## Local estimate form cases

Test `/contact` in a fresh browser context with synthetic values. Attach a request listener before submitting and compare the context’s cookies, local storage and session storage before and after submission.

- Submit empty required fields, whitespace-only values and a malformed email. Confirm field-specific messages, programmatic associations, useful focus and preserved valid values. Correct the errors and verify that the form accepts the corrected values.
- Submit valid data with and without the optional phone field. Confirm a visible and announced local success state that explains the preview outcome. Repeated activation must preserve a coherent state.
- Check invalid and valid attempts for zero submission requests, no form values in the URL, and no form values added to browser storage or cookies. Reload and confirm the values and success state reset. Distinguish initial page asset requests from requests triggered by submission.
- Exercise keyboard and screen-reader interaction at 390 px and inspect the layout at 320 px and desktop width. Verify visible labels, required-field instructions, error announcements, and readable status. See 3.3.1, 3.3.2 and 4.1.3. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Keep delivery verification for the separately authorized live integration. That phase adds transport failure and retry, duplicate request prevention, payload agreement with the static form definition, and confirmation of receipt in the approved dashboard or inbox.

## Acceptance evidence

Record the build identifier, preview URL, commands and exit codes, browser versions and viewport sizes, plus pass, fail or pending status by case. Capture the desktop and mobile hero and full page, the opened mobile menu, and any defect. Attach accessibility scan output and manual observations. For defects, record reproduction steps, expected and actual outcomes, impact, and the result after retest.

Accept the reviewed build when required build and smoke commands succeed, applicable cases pass, and observed functional or accessibility defects have been resolved and retested. Report pending coverage explicitly so the lead can distinguish verification of the current homepage from release readiness.
