# Phase 4 independent QA

December 1, 2026. Role actually run: QA and Accessibility. Ownership: `docs/qa/check-phase4.mjs`, `docs/qa/measure-phase4.mjs`, `docs/qa/phase4/`, this report, and the authorized inquiry assertion updates in `check-estimate.mjs`. Product fixes are routed to the lead. No account connection, deployment, live inbox, purchase or real inquiry is part of this review.

## Observable acceptance criteria

- Six public fixed routes return HTTP 200; `/404`, unknown URLs and unpublished project URLs return branded HTTP 404 with usable recovery links. Static HTML remains readable without JavaScript; titles/descriptions are unique; default release has one noindex directive, no invented canonical, disallow-all robots and an empty sitemap.
- All nine route/error views fit 320×844, 375×812, 390×844, 700×390, 768×1024, 800×844, 801×844, 1024×768 and 1440×900. No broken images, invalid fragments or unexpected browser errors. Menu is the only primary navigation through 800px, desktop navigation above 800px; form controls stack through 800px.
- Header/footer navigation, refresh, history, skip links, keyboard menu open/close, Tab/Shift+Tab/Escape and visible unobscured focus work. At 320px with 200% root text, content and controls remain readable without horizontal scrolling. Text enlargement is distinct from native browser zoom.
- Local estimate validates required and malformed values, connects labels/errors, focuses the first invalid field, locks pending and accepted repeat submissions, announces status, resets success on edit and loses transient data on reload. No POST, storage or cookie changes occur. JavaScript-disabled forms cannot collect/send data.
- Isolated synthetic staging fixture uses the real component/transport and intercepted localhost responses. Pending duplicate events produce one request; HTTP failure preserves values and focuses feedback; manual retry can succeed; success blocks repeats until edit; honeypot sends no request. SSR disables controls in local, staging and production. The hidden detection file is inert in default local builds and matches the exact transport fields.
- Public approved project count remains zero; a positive detail template fixture remains isolated. No fabricated public project is introduced.
- Three cold-cache lab runs per phone/desktop size record LCP, CLS, resource sizes and actual observed interaction durations under explicitly recorded conditions. These are local lab observations and do not establish field INP or real-world Core Web Vitals.

## Verification status

Final CSS production acceptance passed 105/105 checks in Edge 158.0.4370.45 / Playwright 1.65.0 / Node 24.22.3. All four regression suites passed, the final Contact refinements passed 24 focused rechecks, and all six performance lab runs completed. Expected synthetic 503 console diagnostics are evidence of the deliberate failure case, not an application defect.

The initial sandboxed browser process exited before navigation (`Browser.getVersion` session closed); approved execution outside the sandbox launched Edge successfully. Earlier fixture preflights exposed harness-only Vite runtime prebundle and busy-attribute assertion issues. Corrected test setup uses its own temporary cache with no dependency discovery and explicit React runtimes. Those logs are retained and superseded by the passing preflight.

## Explicitly unverified

Native screen-reader spoken output, Firefox and WebKit (no installed executables), native zoom, touch hardware, live map content, approved real photography, public hosting HTTP/HTTPS/redirects, Netlify form discovery/spam handling/dashboard receipt/notifications/retention, and owner-approved content/privacy. No axe-core package was found in root dependencies or the installed `.tools/hallmark-browser` dependency tree; no package was installed. Browser accessibility-tree evidence and sampled contrast do not constitute full WCAG 2.2 AA certification.

## Functional results on the frozen build

Production preview: `http://127.0.0.1:4200/`. Illustrative development mode: `http://127.0.0.1:5200/`. Microsoft Edge **158.0.4370.45**, Playwright **1.65.0**, Node **24.22.3**, Windows. Browser suites ran serially with explicit contexts and owned-browser cleanup. Final affected-state evidence is merged by check label in [results-current.json](../qa/phase4/results-current.json). External map requests were fulfilled by a local stand-in; no live map or external inquiry request was made.

| Suite | Latest results | Evidence |
| --- | ---: | --- |
| Phase 4 route/static/responsive/keyboard/contrast/project/form/release acceptance | 105 passed / 0 outstanding failed | [Final CSS full run](../qa/phase4/final-css-browser.log) |
| Existing Home production regression | 24 / 0 | [Final Home log](../qa/phase4/final-css-regression-home.log) |
| Existing estimate regression | 8 / 0 | [Final Contact estimate log](../qa/phase4/final-contact-estimate.log) |
| Existing Home/Contact shared layout regression | 18 / 0 | [Final shared log](../qa/phase4/final-css-regression-shared.log) |
| Illustrative development slideshow regression | 12 / 0 | [Final slideshow log](../qa/phase4/final-css-regression-slideshow.log) |
| Latest distinct browser check groups | **167 / 0** | Counts include multiple assertions per group; repeated retest groups are not added again |
| ESLint of all three owned/changed runners | PASS, exit 0 | Command below |

The initial comprehensive run was **103/105**, with two test-harness failures: Playwright's `isEnabled()` on a fieldset itself did not reflect descendant control disabling. Both checks now assert the fieldset's actual `disabled` attribute and still assert disabled submit/data inputs. The three local check groups passed on rerun, superseding the two failures. No product behavior was weakened or changed. `results-before-css.json` preserves the original full run; `results-local-before-css.json` records the retest. Following the lead's CSS scan-scope correction, the entire suite passed fresh **105/105**; `results.json` now records that final full run.

The original estimate runner then reported **6/8** because its broad success selector matched the newly asynchronous pending text “Nothing will be sent or saved.” It now waits for the actual preview success message; the complete **8/8** retest passed. The other changes to that old runner are the current generic no-JavaScript message, a stable type=submit locator independent of status labels, and the accepted-submit disabled assertion. Original failure logs remain intact.

The local fixture preflights also retain a Vite JSX development-runtime prebundle failure, a corrected busy-attribute assertion, and one attempt during the lead's build which found no Contact HTML. These are harness/setup history, not outstanding application failures. The final full run exercised the corrected styled fixture successfully.

## WCAG 2.2 AA checks and manual review

Automation was paired with human-style visual inspection of freshly generated Home, Services, Projects, About, Our Process, Contact, 404, short-height menu, enlarged-text and synthetic failure-state captures. This role inspected those image files directly. The phone and desktop compositions retain the selected cream/walnut system; labels, persistent Company help, errors, failure text and actions remain legible in the inspected states. Contact's blank map rectangle is a deliberate test stand-in.

| Area | Observed result and limit |
| --- | --- |
| Keyboard and focus (2.1.1, 2.1.2, 2.4.1, 2.4.7, 2.4.11) | Skip link transfers focus to main. Every fixed route's 700×390 menu supports Enter/Space, Tab, reverse Tab and Escape; focus remains visible, unobscured and has a measured outline of at least 2px. Tab exits the menu, and Escape restores its trigger. Scriptless 404 disclosure and recovery also work. |
| Reflow / text resize (1.4.4, 1.4.10) | Nine widths/states matrix has no horizontal overflow. Six fixed routes also pass 320px/200% root text checks. Menu and footer remain reachable; native browser zoom was not tested. A minor word-splitting observation is recorded below. |
| Contrast (1.4.3) | Automated resolved-color samples of visible interior headings/body/actions/labels/footer and the existing homepage samples meet their normal/large-text AA thresholds. This is sampled contrast; it does not prove every possible state or future photograph contrast. |
| Structure and names (1.3.1, 2.4.2, 3.3.2, 4.1.2) | One H1/main/banner/footer, English-Canada language, current-route markers, nine named form controls and associated labels. Company helper and error are both retained in `aria-describedby`. |
| Validation (3.3.1, 3.3.3) | Blank/whitespace and malformed email rejected; first invalid control receives focus and its error description. Values survive correction and synthetic server failure. Failure alert receives focus; retry is explicit. |
| Status messages (4.1.3) | Browser accessibility snapshots expose pending/success as a status and failure as an alert. Busy state is on the fieldset; pending controls and accepted-submit lock are exposed disabled. Spoken announcements were not verified with a native screen reader. |
| Reduced motion (2.2.2 coverage) | Illustrative slideshow suite checks pause, manual controls, six-second autoplay/wrap, hover pause and reduced-motion start-paused behavior. Normal production has a still hero. |

Accessibility evidence: [pending tree](../qa/phase4/fixture-pending-accessibility.txt), [failure tree](../qa/phase4/fixture-failure-accessibility.txt), [success tree](../qa/phase4/fixture-success-accessibility.txt), [public local form tree](../qa/phase4/form-accessibility-tree.txt), [short-height focused menu](../qa/phase4/services-menu-700x390.png), [200% text capture](../qa/phase4/contact-320x844-text200-after.png).

### Residual observation P4QA-01 — low, existing presentation issue

At 320px with 200% root text, the wordmark splits its final letter onto another line, and “estimate” in the Contact heading also ends with an isolated letter. Controls remain reachable and automated overflow checks pass. This matches the previously recorded UI/UX V2 observation; it is a low visual polish item, not an observed loss of functionality.

Reproduce: open `/contact` at 320×844; set the root font size to `200%`; inspect the wordmark and H1. [Evidence](../qa/phase4/contact-320x844-text200-after.png). Routed to the lead; no product file was edited by QA. This does not establish native-zoom behavior.

No new critical, high or medium defect was reproduced in the tested scope. A scoped rubric score is **99.7/100** (visual 97; other evaluated categories 100). This score excludes unverified native accessibility, external hosting/inquiry delivery and future approved photography; it is not a release-readiness or WCAG certification score.

## Screenshot index

Fresh captures live in `docs/qa/phase4/`; full-page images use the named viewport dimensions.

| View | Phone | Desktop |
| --- | --- | --- |
| Home | [390×844](../qa/phase4/home-390x844.png) | [1440×900](../qa/phase4/home-1440x900.png) |
| Services | [390×844](../qa/phase4/services-390x844.png) | [1440×900](../qa/phase4/services-1440x900.png) |
| Projects empty state | [390×844](../qa/phase4/projects-390x844.png) | [1440×900](../qa/phase4/projects-1440x900.png) |
| About | [390×844](../qa/phase4/about-390x844.png) | [1440×900](../qa/phase4/about-1440x900.png) |
| Our Process | [390×844](../qa/phase4/our-process-390x844.png) | [1440×900](../qa/phase4/our-process-1440x900.png) |
| Contact | [390×844](../qa/phase4/contact-390x844.png) | [1440×900](../qa/phase4/contact-1440x900.png) |
| Unavailable project | [390×844](../qa/phase4/project-unavailable-no-approved-record-390x844.png) | [1440×900](../qa/phase4/project-unavailable-no-approved-record-1440x900.png) |
| 404 | [390×844](../qa/phase4/404-390x844.png) | [1440×900](../qa/phase4/404-1440x900.png) |
| Synthetic pending | [390×844](../qa/phase4/fixture-pending-390.png) | [1440×900](../qa/phase4/fixture-pending-1440.png) |
| Synthetic failure | [390×844](../qa/phase4/fixture-failure-390.png) | [1440×900](../qa/phase4/fixture-failure-1440.png) |
| Synthetic retry success | [390×844](../qa/phase4/fixture-retry-success-390.png) | [1440×900](../qa/phase4/fixture-retry-success-1440.png) |

Form-state images use the compiled production Contact CSS in an isolated synthetic wrapper. They verify component states and layout, not a live staged deployment. Only intercepted localhost requests are recorded in [fixture transport evidence](../qa/phase4/fixture-transport.json). No synthetic portfolio content enters the published collection.

## Reproduction commands

Start the frozen production preview and development server separately using Node 24.22.3 on ports 4200 and 5200. Do not rebuild the active output during browser execution. On this Windows setup, approved execution outside the sandbox was needed to launch the owned Edge process.

```powershell
$qaNode = 'C:\Users\Devamsh\AppData\Local\Temp\springwood-phase3-node\node-v24.22.3-win-x64\node.exe'
$env:QA_CHROME_CHANNEL = 'msedge'
& $qaNode node_modules/eslint/bin/eslint.js docs/qa/check-phase4.mjs docs/qa/measure-phase4.mjs docs/qa/check-estimate.mjs
& $qaNode docs/qa/check-phase4.mjs http://127.0.0.1:4200/
# Historical targeted retest; remove the filter for a full fresh run.
$env:QA_ONLY = 'local'
& $qaNode docs/qa/check-phase4.mjs http://127.0.0.1:4200/
Remove-Item Env:QA_ONLY
& $qaNode docs/qa/check-home.mjs http://127.0.0.1:4200/ --no-screenshots
& $qaNode docs/qa/check-estimate.mjs http://127.0.0.1:4200/ --no-screenshots
& $qaNode docs/qa/check-visual-refinement.mjs http://127.0.0.1:4200/ --no-screenshots
& $qaNode docs/qa/check-home-correction.mjs http://127.0.0.1:5200/ --no-screenshots
& $qaNode docs/qa/measure-phase4.mjs http://127.0.0.1:4200/
```

Lead-owned unit/type/build/release-gate/audit/clean-install results are recorded separately. This independent role did not perform those checks and does not substitute historical Phase 3 results for them.

## Final Contact refinement rechecks

After the 105/105 full CSS pass and all 62 existing regression checks, the lead removed the duplicate local notice and clarified the disabled completion button's label/appearance. The final rebuild received **24 passing focused rechecks**: three local/static checks, one staging fixture check, eleven Contact static/responsive/keyboard checks, one 200% text group and all eight estimate regression groups. These repeat existing groups and do not increase the 167 distinct-group total.

[Local notice/state checks](../qa/phase4/final-contact-local.log), [staging state fixture](../qa/phase4/final-contact-isolated-staging.log), [Contact route matrix](../qa/phase4/final-contact--contact-.log), [200% text](../qa/phase4/final-contact-200-.log), [estimate regression](../qa/phase4/final-contact-estimate.log). All completed with successful owned-browser cleanup. The full-run and focused results merge to **105 passing / 0 failed** in `results-current.json`.

Fresh captures were regenerated and inspected. A single accessible simulation notice remains; completion labels now read “Simulation complete” and “Inquiry accepted,” with a visibly disabled treatment. Local no-POST/no-storage and native selector ArrowDown keyboard operation pass. See [public local success at 375px](../qa/phase4/contact-local-success-375.png), [staging fixture success at 390px](../qa/phase4/fixture-retry-success-390.png) and [1440px](../qa/phase4/fixture-retry-success-1440.png).

## Production performance lab

All **six runs completed** after the lead confirmed build/install/audit work had stopped and the final build was frozen. Evidence: [raw lab output](../qa/phase4/performance.log), [full observations and static asset inventory](../qa/phase4/performance.json).

Protocol: Microsoft Edge 158.0.4370.45, Node 24.22.3, local normal production still-hero build, three runs each at 390×844 and 1440×900. Each run uses a new page, clears the browser cache and disables cache through CDP; the context is reused only within each viewport and service workers are blocked. CPU slowdown is **4×**, network latency **150ms**, download **200,000 bytes/s (1.6 Mbit/s)** and upload **93,750 bytes/s**. Reduced motion is enabled. Initial-load observers run through load/fonts plus a fixed one-second settling window before the first interaction; CLS uses the largest session window and excludes shifts after recent input. The host is a Windows desktop under simulated throttling, not measured phone hardware or a public CDN.

| Viewport | LCP runs (ms) | Median LCP | CLS each run | Initial transferred bytes each run | Longest observed scripted Event Timing duration |
| --- | --- | ---: | ---: | ---: | ---: |
| 390×844 | 896, 892, 924 | **896ms** | **0** | **169,857** | **128ms** |
| 1440×900 | 1000, 980, 948 | **980ms** | **0.000414** | **169,857** | **96ms** |

LCP is the actual text candidate in the still-hero page, not an invented photograph measurement. Initial transfer includes the HTML, three stylesheets, eight JavaScript resources, one loaded local font and favicon. Their encoded bodies total **165,657 bytes**; transfer sizes include the browser's response overhead. The loaded font body is **36,932 bytes**. The three CSS bodies total **6,440 encoded bytes**, including the final root stylesheet at **12,499 decoded/on-disk bytes**. Full per-resource sizes are retained in the JSON rather than inferred from build console gzip estimates.

The lead's pre-scope root CSS measurement was 36.05KB; the independently inspected final file is 12.49KB. Restricting Tailwind's source scan establishes that payload reduction. **No before/after LCP, CLS or field-CWV improvement is claimed:** this round has no matching pre-change lab baseline.

Measured scripted interactions are the phone menu toggle (desktop uses Tab), keyboard activation of the hero estimate CTA, Contact input and invalid submission. Event Timing is observed with a 16ms reporting threshold; individual event entries can share an interaction ID. The table reports the longest observed event duration, **not field INP**, a percentile or a representative user population. Entries below the reporting threshold are absent rather than assigned zero. No successful inquiry is sent in the lab; validation rejects the deliberately incomplete synthetic form. The lab figures also do not predict future approved photography, production hosting or live map performance.
