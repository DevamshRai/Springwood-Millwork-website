# Remaining work backlog

Audit date is December 1, 2026. This is a proposed backlog, with no implementation authorization implied. Current AGENTS.md permits the local Home/Contact prototype and requires owner approval for additional pages, live services, account connections and public release. No changes from this backlog were made during the audit.

P0 prevents a safe, functional or representative launch. P1 completes the requested professional website. P2 improves an already working release. Effort is relative engineering effort, excluding owner response time and photography procurement. Small is roughly up to one focused day, Medium is several focused days, and Large spans several days or dependent work rounds. These are planning estimates, not quotations or completion dates.

## P0 — Launch blockers

### 1. Establish and verify the supported runtime

- **Work** — Use the pinned Node 24 runtime for local and release checks. Verify a clean lockfile installation in a later implementation round, then standard test/type/lint/build commands. Installed Node 22.16.0 currently fails npm test and triggers router warnings.
- **Affected files/pages** — `.nvmrc`, `package.json`, lockfile, README, release environment and all builds.
- **Dependencies** — Availability of the already-declared runtime. Audit permits no installation, so this was left for execution.
- **Responsible** — Lead Engineering, QA verification.
- **Acceptance** — A fresh supported-runtime environment installs from lockfile and all package scripts succeed without engine warnings. Record runtime, commands and output.
- **Effort** — Small.

### 2. Triage and remediate critical development-tool advisory

- **Work** — Review cross-spawn 7.0.6 Windows batch command injection in the ESLint tree and select a compatible fixed dependency path. Address moderate minimatch propagation with the smallest compatible tooling update where possible.
- **Affected files/pages** — `package.json`, `package-lock.json`, development and CI tooling.
- **Dependencies** — Supported runtime and authorization for the later dependency-change round. No account connection is needed for local remediation.
- **Responsible** — Lead Engineering, QA verification.
- **Acceptance** — Full and production-only scans rerun, no unresolved critical advisory in the active toolchain, compatibility and test/build results recorded. Any remaining advisory has a documented exposure assessment. No blind force update.
- **Effort** — Small to Medium.

### 3. Obtain public business and inquiry decisions

- **Work** — Confirm phone, email, hours if desired, recipient/backup, permitted data, retention/access rules and privacy wording. Confirm process copy and final wordmark/color approval. Choose whether a street address is public; the current city map can remain if appropriate.
- **Affected files/pages** — `app/routes/contact.tsx`, `app/components/site-footer.tsx`, `app/content/home.ts`, future content and owner decision records.
- **Dependencies** — Owner input.
- **Responsible** — Owner with Content Strategy and Lead coordination.
- **Acceptance** — Written approval for all published contact information and claims, selected inquiry destination and an accurate approved privacy notice. No pending contact text in the public release.
- **Effort** — Small engineering effort, owner wait time unknown.

### 4. Implement the actual estimate delivery workflow

- **Work** — Convert the local checker into the approved production inquiry system. Implement named payload fields/static definition where required, pending/success/failure states, retained input and retry, duplicate in-flight prevention and spam handling. Supply a usable fallback contact path.
- **Affected files/pages** — `app/features/inquiry/`, Contact, future host/form configuration, tests.
- **Dependencies** — Item 3, approved platform/account/staging setup and separate live service authorization. Netlify Forms is currently a proposal only.
- **Responsible** — Forms and Integration, Lead integration, independent QA.
- **Acceptance** — Local synthetic tests cover validation, pending, success, non-success response, offline failure, retry and duplicate clicks. After staging approval, one clearly labeled synthetic inquiry appears with correct fields and reaches the agreed notification destination. No production claim of success solely from client validation.
- **Effort** — Medium.

### 5. Resolve production photography and visual approval

- **Work** — Obtain approved Springwood imagery and usage rights, or obtain explicit approval of a photo-free release. The requested photographic slideshow currently exists only in the local demo. Keep illustrative images distinguishable and outside the public portfolio.
- **Affected files/pages** — `app/routes/home.tsx`, `home-slideshow.tsx`, media content model, approved asset location and source/approval records.
- **Dependencies** — Owner imagery and portfolio decisions.
- **Responsible** — Owner, UI/UX, Content Strategy and Frontend Engineering.
- **Acceptance** — Normal production build matches the approved hero treatment, has no temporary `/__demo/` dependencies, reserves image dimensions, has appropriate crops/contrast and clear image rights. Owner approves desktop/phone release captures.
- **Effort** — Medium after assets arrive.

### 6. Fix obscured keyboard focus in the mobile menu

- **Work** — Close the disclosure when keyboard focus leaves it and preserve Escape focus return and link activation. At 700 × 390, tabbing past the menu currently focuses a hero link hidden by the menu.
- **Affected files/pages** — `app/components/home-header.tsx`, header rules in `app/brand.css`, homepage browser checks.
- **Dependencies** — None beyond an authorized fix round.
- **Responsible** — Frontend Engineering, QA reproduction and retest.
- **Acceptance** — Open Menu with Enter and Tab through all links at short tablet/phone sizes. Every focused control is visible and operable. Escape returns to summary. Existing pointer/menu/anchor checks pass.
- **Effort** — Small.

### 7. Complete release SEO, real 404 and hosting verification

- **Work** — Add a branded error/recovery view and static 404 strategy. Validate actual host status codes. Configure approved canonical domain, metadata/social image, sitemap, robots and staging/production indexing policy. Root currently emits noindex everywhere.
- **Affected files/pages** — `app/root.tsx`, routing, future 404 route/error component, `public/`, prerender config and authorized host config.
- **Dependencies** — Final route/content inventory, domain decision and hosting authorization. Local preview behavior is insufficient proof of hosted 404 responses.
- **Responsible** — Lead, Frontend Engineering and QA.
- **Acceptance** — Direct valid URLs contain correct static content and metadata. Unknown paths and unpublished slugs return HTTP 404 with branded recovery links. Production is indexable only after approval, staging remains excluded, and canonical/sitemap URLs match the approved domain.
- **Effort** — Medium.

### 8. Review and capture a reproducible release candidate

- **Work** — Review the 24 tracked modifications and 270 individual untracked files recorded at audit start, preserve required assets/skill provenance and commit a tested candidate. Reconcile stale worktrees and handoffs before further concurrent editing. Set up approved remote/host only when authorized.
- **Affected files/pages** — Git working tree, `.worktrees/`, `.gitignore`, docs, approved GitHub/Netlify settings.
- **Dependencies** — Prior release work and explicit account/publishing permission.
- **Responsible** — Lead.
- **Acceptance** — Reviewed commit identifies the complete candidate; a fresh checkout builds from lockfile and has required media. Deployment environment, rollback target and post-release checks are documented. Owner gives explicit publication approval.
- **Effort** — Medium.

## P1 — Essential improvements

### 9. Approve and implement missing standalone pages

- **Work** — Build Services, About and Our Process using approved original content and existing components. The current homepage anchors serve the prototype only.
- **Affected files/pages** — New route modules/styles, `app/routes.ts`, prerender list, navigation/content modules.
- **Dependencies** — Separate page implementation approval under AGENTS.md, service boundaries and process/company facts from owner.
- **Responsible** — Frontend Engineering, Content Strategy, Lead route integration.
- **Acceptance** — `/services`, `/about`, `/our-process` load directly, refresh correctly and work through navigation. Original approved content, titles/descriptions, keyboard and responsive checks pass. No invented credentials or promises.
- **Effort** — Medium.

### 10. Implement portfolio listing and project detail templates

- **Work** — Reuse the existing asymmetric gallery, add typed project records/slugs and detail templates, support an approved empty listing where photos are unavailable. Add focused populated-gallery tests using explicitly synthetic fixtures.
- **Affected files/pages** — `app/components/project-gallery.*`, project content model, `/projects`, `/projects/:slug`, routes/prerender config.
- **Dependencies** — Additional page approval, owner-approved projects/photos or an approved empty launch, release 404 strategy.
- **Responsible** — Frontend Engineering, Content Strategy, QA.
- **Acceptance** — Real approved records generate correct cards/details/static URLs and descriptive alternatives. Duplicate slugs/broken assets are rejected. Unknown/unpublished slugs reach 404. Synthetic fixtures never enter the public project collection.
- **Effort** — Large including content handoff, Medium for templates alone.

### 11. Correct tablet form layout and reconcile design documents

- **Work** — Resolve the 560 px form breakpoint against the approved single-column-through-800 handoff. Update outdated red palette guidance, old field contract and architecture statements that say only Home is implemented. Record Concept B selection separately from final release signoff.
- **Affected files/pages** — `estimate-form.css:74`, `docs/design-system.md`, `architecture.md`, `agent-workflow.md`, visual specification/approval records.
- **Dependencies** — None for aligning the recorded spec. Owner resolves any intended design change.
- **Responsible** — Lead shared contracts, UI/UX handoff, Forms presentation.
- **Acceptance** — At 800 px fields stack and at 801 px the agreed desktop grid applies, or a newly approved alternative is recorded. Documents match actual tokens, fields, routes and scope. Both existing routes retain shared branding.
- **Effort** — Small.

### 12. Make browser tests deterministic and document one release entry point

- **Work** — Use a local map fixture for unrelated visual/form/navigation checks and make live-map verification explicit. Keep the production still-hero branch and demo slideshow branch clearly identified. Provide an entry point that runs the relevant existing suites without silently overwriting evidence.
- **Affected files/pages** — `docs/qa/check-visual-refinement.mjs`, `check-home.mjs`, `check-estimate.mjs`, `check-home-correction.mjs`, test documentation/package scripts if appropriate.
- **Dependencies** — Supported runtime, final test ownership and approved release behavior.
- **Responsible** — QA, Lead review of any shared script/config changes.
- **Acceptance** — Local acceptance suites pass without external map service access, fail on local UI regressions, preserve intentional evidence outputs and cover the known focus regression. Optional live-map check distinguishes tile/network errors from form errors.
- **Effort** — Small to Medium.

### 13. Complete accessibility and browser coverage

- **Work** — Test Firefox/WebKit as available, keyboard focus through the full pages, screen-reader form messages, 200% zoom, reflow, touch targets and contrast across all approved hero crops. Add an appropriate automated accessibility pass when tooling is approved.
- **Affected files/pages** — Both implemented pages, new pages when authorized, shared navigation/form/gallery and QA evidence.
- **Dependencies** — Known focus fix, final assets/content, available browser/assistive tooling.
- **Responsible** — QA and Accessibility, fixes assigned to component owners.
- **Acceptance** — Release matrix records browser/device/viewport, no unresolved severe accessibility issue, correct error/status announcements and documented manual limitations. A passing Chrome script alone is insufficient.
- **Effort** — Medium.

### 14. Establish a production performance budget

- **Work** — Measure production LCP/CLS and representative interaction behavior, route JS/CSS and real-image delivery under repeatable network/device conditions. Check map loading and photo payloads before optimizing measured bottlenecks.
- **Affected files/pages** — Home, Contact, approved media, shared asset loading and performance evidence.
- **Dependencies** — Production photography, supported build environment and representative hosted preview after authorization.
- **Responsible** — Frontend Engineering, QA measurement.
- **Acceptance** — Reproducible lab results and budgets recorded, avoidable oversized assets corrected, no layout shift from hero/media. Field INP and other field metrics remain pending until enough real traffic exists.
- **Effort** — Medium.

## P2 — Enhancements

### 15. Improve portfolio browsing after genuine content exists

- **Work** — Add filtering or richer galleries only if the approved project count and user needs warrant them. Current asymmetric card component is a useful starting point.
- **Affected files/pages** — Future Projects/detail pages and project gallery.
- **Dependencies** — Items 10 and approved project volume.
- **Responsible** — UI/UX and Frontend Engineering.
- **Acceptance** — Visitors find relevant residential/commercial work with accessible controls and stable URLs, supported by browser tests.
- **Effort** — Medium.

### 16. Refresh visual evidence and record agent execution provenance

- **Work** — Capture current release desktop/tablet/phone views after fixes, and attach role/file ownership plus spawn/start/end evidence to future parallel rounds. Retire obsolete evidence only after a reviewed retention decision.
- **Affected files/pages** — QA/reference evidence, agent workflow records, worktree handoffs.
- **Dependencies** — Stable candidate and authorized implementation round.
- **Responsible** — QA, UI/UX and Lead.
- **Acceptance** — Every screenshot identifies revision, viewport, runtime mode and date. Any claim of concurrent agent execution has actual overlapping execution evidence. Shared file ownership has one assigned editor.
- **Effort** — Small.

### 17. Remove residual obsolete styles and local tool drift

- **Work** — After whole-tree usage checks, remove remaining obsolete theme rules/tokens and normalize installed packages through the approved lockfile installation. Keep only tool artifacts and worktrees that serve an active task.
- **Affected files/pages** — `app/styles.css`, local extraneous Instrument packages, ignored tools/worktrees and documentation.
- **Dependencies** — Supported clean install and checked release candidate. No destructive cleanup is authorized by this audit.
- **Responsible** — Lead with component owners.
- **Acceptance** — No active styles or evidence lost, npm ls has no unintended extraneous packages, current build/test commands still pass and active worktrees remain usable.
- **Effort** — Small.

The next implementation round should select a bounded group of these items, assign exact writable files and maintain one lead for routing, shared styles, lockfiles and integration. Owner-dependent tasks should proceed only when the required facts or authorizations are available.
