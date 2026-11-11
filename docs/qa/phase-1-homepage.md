# Phase 1 homepage QA

Tested the local Vite production preview in Chrome 157 on Windows. The scope is the Springwood Millwork homepage draft. The Projects section shows an empty state while project photos await approval, and estimate links lead to the draft contact section.

**Final result:** All 18 checks passed against the rebuilt preview. Keyboard selection moved focus to Services, both Instrument font families loaded, and no console or request errors occurred across the seven widths.

## Findings from the first pass

| Priority | Finding | Reproduction and correction |
| --- | --- | --- |
| P2 | Focus was lost after selecting a mobile menu link. | At 390 px, focus Menu, press Enter, Tab to Services and press Enter. The menu closed and the URL changed to `#services`, but focus moved to `BODY`. The updated navigation sets focus on the destination section. |
| P3 | The specified typefaces were falling back to system fonts. | The loaded font-face list was empty in a clean Chrome session. The updated build serves the Instrument font files locally. |
| P3 | Chrome reported one 404 console error on first load. | The first browser context logged a generic resource 404. The initial output lacked a resource URL. The update adds a favicon, and the rerun checks for request and console errors. |

## Coverage

| Area | Check |
| --- | --- |
| Responsive layout | 320, 390, 640, 768, 801, 1024 and 1440 CSS px. Check horizontal overflow, resource and JavaScript errors, and visual layout at 390 and 1440 px. |
| Links and navigation | Check fragment targets, click desktop navigation and footer links, and follow the hero estimate link on desktop and mobile. |
| Keyboard | Tab to the skip link and activate it. Open the mobile menu with Enter, dismiss it with Escape and verify focus returns to Menu. Activate Services and verify focus moves to the destination. |
| Accessibility and metadata | Check document language, main landmark, single level-one heading, title and description. The lowest ratio among eight sampled foreground/background token pairs was 6.23:1. |
| Pre-rendering | Disable JavaScript and check that the heading, estimate anchor and `noindex` preview directive are available. |

No photographic assets or inquiry form were present in this phase. Firefox, WebKit, NVDA, full accessibility scans, and deployed response behavior remain outside this Chrome pass.

## Evidence

Run `node docs/qa/check-home.mjs http://127.0.0.1:4173/` while the production preview is running. The script uses the installed Chrome channel.

- [Desktop full page](home-1440.png) and [1440 × 1000 viewport](home-1440-viewport.png)
- [Mobile full page](home-390.png) and [390 × 844 viewport](home-390-viewport.png)
