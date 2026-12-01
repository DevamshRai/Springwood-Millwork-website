# Phase 3 QA results

Date is December 1, 2026. Final verification uses Node 24.22.3 and installed Microsoft Edge 158.0.4370.45 through Playwright 1.65.0. The application is served locally with its normal static production build at http://127.0.0.1:4198/. The clearly illustrative slideshow is tested in development at http://127.0.0.1:5198/.

## Final results

| Check | Result | Passed / failed |
| --- | --- | --- |
| Phase 3 route, static HTML, metadata, responsive, keyboard, contrast and detail-template acceptance | PASS | 83 / 0 |
| Existing Home production regression suite | PASS | 24 / 0 |
| Existing local estimate regression suite | PASS | 8 / 0 |
| Shared Home/Contact visual and navigation suite | PASS | 18 / 0 |
| Development slideshow and hero regression, final retest | PASS | 12 / 0 |
| Browser total, latest completed run of each suite | PASS | 145 / 0 |
| Unit tests under the standard npm test command on Node 24 | PASS | 7 / 0 |
| Type checking, lint and production build | PASS | Exit 0 |
| Full dependency audit after targeted updates | PASS | Zero advisories |

Browser counts are check groups, each of which may contain several assertions. Owned automation browser cleanup completed successfully in the final runs. No live inquiry was submitted. The estimate suite intercepts submission requests and verifies no local/session storage or cookie changes.

## Evidence and reproducibility

The raw [serial browser run](phase3-final-tests.log) contains passing Phase 3, Home, estimate and shared-layout results, followed by an initial 11/12 slideshow result. The [final slideshow retest](phase3-slideshow-retest.log) supersedes that last portion with 12/12 passing and successful cleanup. The earlier failure and the remediation are retained rather than erased.

```powershell
$env:Path = 'C:\Users\Devamsh\AppData\Local\Temp\springwood-phase3-node\node-v24.22.3-win-x64;' + $env:Path
$env:QA_CHROME_CHANNEL = 'msedge'
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
node docs/qa/check-phase3.mjs http://127.0.0.1:4198/
node docs/qa/check-home.mjs http://127.0.0.1:4198/ --no-screenshots
node docs/qa/check-estimate.mjs http://127.0.0.1:4198/ --no-screenshots
node docs/qa/check-visual-refinement.mjs http://127.0.0.1:4198/ --no-screenshots
node docs/qa/check-home-correction.mjs http://127.0.0.1:5198/ --no-screenshots
```

Start the production preview and dev server in separate terminals using those ports and the same Node runtime. The build must complete before the production preview is tested. Root noindex remains enabled.

## Coverage and findings resolved

- Six fixed routes return HTTP 200 and have unique titles/descriptions, correct current-page markers and readable no-JavaScript HTML. The explicit /404, unknown paths and unpublished project slugs return HTTP 404 with branded recovery content.
- Reflow and assets were checked for all nine route/error states at 320 × 844, 390 × 844, 700 × 390, 768 × 1024, 800 × 844, 801 × 844 and 1440 × 900. Header/footer navigation, refresh and back/forward work.
- The original obscured keyboard focus at 700 × 390 is fixed. Menu Tab exit, reverse Tab, Escape focus return and skip links pass on all six fixed routes.
- QA found a static-render trailing-slash mismatch that omitted aria-current. Header/footer path normalization fixed it.
- QA found hidden Menu and overflowing footer Contact text at 320 px with 200% text enlargement. Shared header wrapping, constrained wordmark and responsive footer tracks fixed it; the final text-enlargement check passes.
- Contact fields stack through 800 px and use two columns at 801 px. Local required/invalid values, correction, success, reset, no-network/no-storage and JavaScript-disabled behavior pass.
- The static error page remains usable with native disclosure and recovery links without application scripts. It does not hydrate a mismatched route payload.
- The isolated positive project fixture exercises title, scope, description, cover, gallery, omitted location and estimate/back links through ProjectDetailContent. It never enters approvedProjects and no synthetic portfolio record or asset is published.
- Three demo slides, six-second autoplay and wrap, Play/Pause, previous/next, keyboard controls, hover pause, reduced motion, responsive hero layout and scroll-header behavior pass.
- Sampled interior text/action contrast and ordinary console/asset checks pass. These checks do not establish full WCAG conformance.

## Independent review and lead completion

The QA and Accessibility child prepared the tests and independently ran the integrated build. It identified the current-page, enlarged-text and synchronization problems and verified substantial coverage, including an 81/83 run whose two remaining cases were network-idle timeouts. It then hit a usage limit before completing final verification and its report. The Lead completed the saved harness, reran every suite and authored these final results. The final 145/145 result is Lead verification following independent QA, not a claim that the child finished the final run.

Initial Chrome loopback attempts and parallel browser workers had environment timeouts. Edge and serial execution resolved navigation reliability. Implicit browser-context shutdown also stalled on this Windows installation. browser.mjs now uses the documented local launchServer/connect APIs, disconnects and terminates only its owned automation browser, and bounds cleanup. The WebSocket server uses Playwright's default localhost-only binding. No user browser was broadly terminated.

Network-idle and an injected CSS polling condition were unsuitable readiness gates for these runs, especially with JavaScript disabled. The final harness waits for browser load and fonts, then asserts the expected content and state. It preserves HTTP, layout, console, image, keyboard and validation assertions. The final development slideshow retest also waits for its existing media-query effect and enabled Contact fieldset before interacting or navigating. This avoids opening native details before the asynchronous React client attaches, and avoids cancelling still-loading client modules. Early interaction before hydration is not covered by that final regression case.

## Screenshots

Fresh full-page captures are in docs/qa/phase3/. Every content page and the unavailable-project/error states have desktop 1440 × 900 and phone 390 × 844 viewport captures. Contact desktop is included. The [completion report screenshot index](../phase3-completion.md#desktop-and-mobile-captures) links all requested page pairs.

Map requests use a fixture during local QA, so the Contact capture's map panel is a test stand-in. It does not demonstrate live map tiles. Production captures use the still hero because real Springwood photography is not approved. The project-detail capture shows the honest unavailable state; the positive detail fixture is isolated test content.

Additional evidence includes services-menu-700x390.png and contact-320x844-text200-before.png / contact-320x844-text200-after.png. Old baseline screenshots outside this folder were preserved.

## Remaining limits

Firefox and WebKit executables were unavailable and were not installed in this round. Native screen-reader output, native browser zoom, touch hardware, live map tiles, final approved photo contrast/performance, public-host HTTP/HTTPS, production inquiry receipt and notification delivery remain unverified. Text enlargement was tested separately from native zoom. No public deployment, live email service or owner portfolio content was introduced.
