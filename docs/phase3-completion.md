# Phase 3 local website structure

Date is December 1, 2026. This round stabilizes the existing application and completes its local route structure for owner review. It does not authorize public release or live inquiry delivery. The four reports in docs/audits remain the historical pre-Phase-3 baseline.

## Preserved work and Git checkpoints

The existing 24 modified tracked files and 274 individual untracked files, including the four audit reports, were preserved in checkpoint **24dbc68**, “Checkpoint reviewed Concept B prototype and project audit.” The review covered application/configuration diffs, the untracked file inventory, focused credential-pattern checks and prior audit evidence. Original vendor skill files and screenshots were preserved. A vendor trailing blank-line warning was retained in that checkpoint rather than altering third-party content.

Phase 3 integration is on **codex/phase3-structure**. The historical .worktrees/frontend and .worktrees/forms directories and branches are preserved. No existing source, asset, document or worktree was discarded. A final reviewed integration commit records this phase; use `git log -1 --oneline` on this branch for its identifier.

## Runtime and dependency stabilization

All final package checks use Node **24.22.3** with npm **11.19.1**. The official nodejs.org Windows archive was downloaded into `C:/Users/Devamsh/AppData/Local/Temp/springwood-phase3-node/` and checked against the published SHASUMS256 file before execution. Its SHA-256 is `E612AF99F626AB415EA225AF6BCE5C971FEB448CB5CAE250BB1C3FA50C5F7D9F`.

The system default Node remains 22.16.0. README now points to the verified temporary Node 24 runtime. This temporary installation may need replacing if Windows removes the temporary directory. The project still pins Node 24 through package.json/.nvmrc.

Dependency remediation was targeted. Registry package metadata and Node requirements were checked first. ESLint changed from 10.14.0 to **10.16.0**, typescript-eslint from 8.72.2 to **8.74.0**, and cross-spawn resolved from 7.0.6 to **7.1.2** within the dependency's existing permitted major range. React, Vite, React Router, Tailwind and Playwright versions were preserved. No forced audit upgrade or broad framework upgrade was used. The full npm audit after those updates reported **zero vulnerabilities**, resolving the previously reported critical Windows command-injection advisory and moderate lint-tool dependency entries.

## Implemented pages and honest content boundaries

| URL | Phase 3 result | Remaining content gate |
| --- | --- | --- |
| `/` | Existing composition, hero modes, services, folio empty state and CTA preserved. Navigation now reaches standalone pages. | Approved release photography, public contact details and final visual approval |
| `/services` | Five confirmed service categories, original descriptions, estimate CTA and shared shell | Owner review of final public wording |
| `/projects` | Reuses the asymmetric ProjectGallery and provides a deliberate empty state | Approved real projects and photograph rights, or explicit approval of an empty portfolio release |
| `/projects/:slug` | Typed detail template, metadata, cover/gallery, optional location, project description and estimate CTA | No approved record exists. Unknown/unpublished slugs receive a real local-preview 404. Positive rendering is exercised with isolated QA fixtures, never public project records. |
| `/about` | Toronto/GTA introduction and confirmed manufacturing/installation facts | Optional history, people or other facts require owner confirmation before use |
| `/our-process` | Inquiry preparation prompts with an explicit local-review notice about the unconfirmed detailed workflow | Owner-confirmed business process, scheduling and commitments |
| `/contact` | Existing local validation form and Toronto city map preserved. Field grid now stacks through 800 px and uses two columns from 801 px. | Live delivery, privacy/retention, public contact information and recipient decisions |
| `/404` and unknown URLs | Branded static error page, ordinary recovery links and HTTP 404 in production preview | Actual public host status verification after deployment authorization |

There are still **zero real approved project records** and **zero evidenced approved Springwood photographs**. The three temporary demo scenes remain clearly illustrative and outside normal static production assets. No synthetic fixture is inserted into the public content collection. No new stock photographs or invented business credentials were introduced.

The project model in app/content/projects.ts connects the homepage gallery, listing, detail template and approved-project prerender paths. It rejects malformed/duplicate approved slugs, incomplete copy and images without descriptive alternatives/dimensions. The build finalizer verifies local approved-image paths and file existence. Unpublished drafts belong outside application content modules.

## Shared behavior and static output

- Header appearance is independent of the current route. Light headers on interior pages link to Contact correctly. Header/footer normalize trailing slashes before setting current-page markers, including in prerendered HTML.
- The mobile disclosure closes when keyboard focus leaves it, so the next focused control is visible. Escape still closes it and returns focus to its summary. The 700 × 390 regression is covered by QA.
- Header wrapping and footer tracks accommodate enlarged text at narrow widths. Wordmark text can wrap within its available width. The footer keeps two columns where they fit and collapses when the text measure requires it.
- InteriorPage, PageIntro and EstimateSection reuse the selected Concept B colors, Georgia headlines, DM Sans body copy, spacing, wordmark, header and footer. The handoffs in design-system.md and agent-workflow.md now match the implementation.
- React Router prerenders the six fixed content routes, the /404 template and every approved project path. No project path is fabricated to populate the portfolio.
- scripts/finalize-static.mjs creates build/client/404.html from the /404 template. It removes route-specific scripts so the error document can be served at any missing URL without hydrating the wrong route payload. Native navigation remains functional. Its open mobile menu expands in document flow to keep content reachable without JavaScript.
- The local production-preview middleware preserves valid slashless paths and returns HTTP 404 for unknown pages and unapproved project slugs. It waits for the finalized error document, because React Router also uses a preview server internally during prerendering. The initial build failure from intercepting that internal request was diagnosed and fixed.
- Development fallback rendering can have a different HTTP status. Production preview is the local status acceptance target. No claim is made about an unconfigured public host.

Root noindex remains enabled for this local review. Canonicals, sitemap, release indexing and approved social metadata remain release work. The estimate form continues to check synthetic/local entries without sending or storing inquiries.

## Verification

Node 24 typecheck, lint, all **seven unit checks** and production build passed after integration. Lint now includes the build-finalization script. Unit coverage includes the existing three form cases and four project-publication cases. The full dependency scan reported zero advisories after remediation.

Final browser verification passed 145 checks across the five suites, with zero failures in each suite's latest completed run. Independent QA found the defects, but hit a usage limit before its final run; the Lead completed the harness and final verification. Browser evidence, environment workarounds, counts, failures and retests are recorded in [Phase 3 QA results](qa/phase3-results.md). That report is the source of truth for the final browser run. Browser screenshots are linked below. Chrome loopback transport and parallel browser teardown had environment failures during initial attempts; QA moved to installed Edge and serial execution. Firefox/WebKit and a native screen-reader pass remain unverified.

## Actual specialist execution and ownership

| Actual child | Responsibility | Files owned |
| --- | --- | --- |
| `/root/phase3_design` | Responsive specifications and existing Concept B consistency guidance | docs/phase3-responsive-spec.md |
| `/root/phase3_content` | Original factual copy, metadata proposals, owner unknowns | docs/phase3-content.md |
| `/root/phase3_frontend` | Six new route modules and shared interior presentation | New route files listed below, interior-page.tsx, interior.css |
| `/root/phase3_qa` | Independent browser checks, regression runner updates, fixtures, captures and results | docs/qa/check-phase3.mjs, assigned existing runners, phase3-results.md and phase3/ images |
| Lead | Git, dependencies, shared navigation, model, routing, static output, integration and final checks | Shared application/configuration/docs files |

Design and Content were spawned as real specialist children before either returned a final result. Frontend implementation and QA preparation were both dispatched before Frontend returned its completion, with separate file ownership. These tool events establish actual overlapping work, rather than simulated roles. Exact wall-clock durations were not logged and are not inferred. The execution runtime reset interrupted later running tasks; the same QA child resumed from its preserved files. No post-reset result is attributed to a child that did not return one.

The shared workspace was used with exclusive paths. Only the Lead changed shared routing, package files, project data contracts, tokens and navigation. Separate coding worktrees were unnecessary for this round's single page-implementation owner, and the old worktrees were retained. No Forms agent was run because live integration was outside scope.

## Files changed in this phase

| Area | Files |
| --- | --- |
| Shared presentation | app/brand.css, app/components/home-header.tsx, app/components/site-footer.tsx, new app/components/interior-page.tsx |
| Content and validation | app/content/home.ts, new app/content/projects.ts and projects.test.mjs |
| Routes | app/routes.ts, app/routes/contact.tsx, new app/routes/services.tsx, projects.tsx, project-detail.tsx, about.tsx, our-process.tsx, not-found.tsx and interior.css |
| Form layout | app/features/inquiry/estimate-form.css |
| Configuration/build | package.json, package-lock.json, react-router.config.ts, vite.config.ts, tsconfig.json, new scripts/finalize-static.mjs |
| Project instructions/docs | AGENTS.md, README.md, docs/architecture.md, design-system.md, agent-workflow.md, implementation-plan.md, new phase3-content.md, phase3-responsive-spec.md and this completion report |
| QA | docs/qa/check-phase3.mjs, check-home.mjs, check-visual-refinement.mjs, check-home-correction.mjs, check-estimate.mjs, browser.mjs, phase3-results.md, phase3-final-tests.log, phase3-slideshow-retest.log and new phase3/ captures. The QA result report identifies final runner changes. |

Historical audits, vendor skill content and previous screenshots are preserved as baseline evidence.

## Desktop and mobile captures

These are local production-preview screenshots with the still hero and an intercepted map for deterministic QA. They are not evidence of a live inquiry service or a populated company portfolio. Browser, viewport and revision context are recorded in the QA report. Unavailable-project captures show the honest recovery state because no project is approved.

| Page/state | Desktop 1440 × 900 | Mobile 390 × 844 |
| --- | --- | --- |
| Home | [Desktop](qa/phase3/home-1440x900.png) | [Mobile](qa/phase3/home-390x844.png) |
| Services | [Desktop](qa/phase3/services-1440x900.png) | [Mobile](qa/phase3/services-390x844.png) |
| Projects | [Desktop](qa/phase3/projects-1440x900.png) | [Mobile](qa/phase3/projects-390x844.png) |
| Project detail unavailable | [Desktop](qa/phase3/project-unavailable-no-approved-record-1440x900.png) | [Mobile](qa/phase3/project-unavailable-no-approved-record-390x844.png) |
| About | [Desktop](qa/phase3/about-1440x900.png) | [Mobile](qa/phase3/about-390x844.png) |
| Our Process | [Desktop](qa/phase3/our-process-1440x900.png) | [Mobile](qa/phase3/our-process-390x844.png) |
| Contact | [Desktop](qa/phase3/contact-1440x900.png) | [Mobile](qa/phase3/contact-390x844.png) |
| Branded 404 | [Desktop](qa/phase3/404-1440x900.png) | [Mobile](qa/phase3/404-390x844.png) |

Additional keyboard, text-enlargement and unknown-URL evidence is stored under docs/qa/phase3/ and described by QA. The ordinary production screenshot differs intentionally from the local illustrative slideshow. Review that demo at http://127.0.0.1:5198/ while its process is active.

## Updated completion and remaining launch gates

Full-project completion is now estimated at **about 60%**, with a reasonable range of 55–65%. This is a judgment against the original public website, not a measured fact or elapsed-effort percentage. Route/template implementation is substantially complete, but a portfolio template has no real project content and the inquiry system is still a local demonstration. A rough weighting of page delivery 50%, foundations 20%, design 10%, approved content/media 10% and launch operations 10% yields approximately this estimate. Owner review can change the remaining scope.

Local page structure is ready for owner review after the checks recorded by QA. Public launch still requires approved photography/project publication decisions, final copy and process facts, contact details, privacy/retention and recipient decisions, real form submission and notification verification, domain/hosting/account approval, release SEO/indexing, public-host status checks and broader accessibility/browser/performance validation. No public deployment, external account connection, live inquiry service or purchase was performed in this phase.

## Local review

Production preview is http://127.0.0.1:4198/ and the illustrative slideshow demo is http://127.0.0.1:5198/. These are local processes and may need restarting when the execution session ends. Use the Node 24 activation line in README, then the package scripts with the same ports. Owner review is the next step for this phase.
