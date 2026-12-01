# Phase 4 SEO implementation

Implemented December 1, 2026 by the Frontend Engineering specialist. This is local release preparation; it grants no publishing or indexing approval. Existing page titles and descriptions from the content review remain unchanged. The selected Concept B design and page body copy were outside this specialist's changes.

## Changed files and contract

- `app/seo.ts`: typed central metadata builder, canonical generation, verified business data and safe JSON-LD serialization, plus pure robots/sitemap generators.
- `app/seo.test.mjs`: seven focused Node tests covering metadata, release indexing modes, canonical paths, optional configured social images, unavailable pages, crawl files, XML escaping, structured-data safety and route integration.
- `app/components/site-seo.tsx`: `SiteSeo` renders JSON-LD only for known public routes and approved project URLs. Unknown/unpublished URLs and `/404` omit it.
- Metadata exports/imports only in `app/routes/home.tsx`, `services.tsx`, `projects.tsx`, `project-detail.tsx`, `about.tsx`, `our-process.tsx`, `contact.tsx` and `not-found.tsx`.
- This report.

`createSeoMeta({ title, description, path, unavailable? }, config = release)` emits the title, description, one robots directive, Open Graph type/title/description/site/locale and Twitter card/title/description. With a configured validated HTTPS origin, available pages also emit canonical and Open Graph URL. An optional approved local raster social image enables image tags and the large-image card. There is no invented domain or default image.

Local/staging/unapproved production metadata uses `noindex`. Indexing requires the production environment, configured origin and approval flag supplied by the lead-owned release configuration. Unavailable pages always remain `noindex` and omit canonical/Open Graph URL. Approved project metadata derives exclusively from the approved collection; unknown, unpublished and errored project lookups use the unavailable state.

`canonicalUrl(path, config = release)` returns a normalized slashless URL (root retains its slash), or null with no origin. `createRobotsTxt(config = release)` blocks local/staging/unapproved production. `createSitemapXml(paths, config = release)` emits no URL entries unless production indexing is enabled. The caller must supply only public fixed routes and approved project paths; `/404` is excluded and duplicate paths are removed. `publicRoutePaths` provides the six fixed public routes, including home. Generated XML escapes markup characters and JSON-LD serialization escapes `<`, U+2028 and U+2029.

Business data is limited to `LocalBusiness`, Springwood Millwork, Toronto, Ontario, CA, the Greater Toronto Area and the configured site URL when available. No street address, hours, contact details, reviews, credentials, people or unsupported service claims were added.

## Verification and integration

- Node 24.22.3 `node --test app/seo.test.mjs`: **7 passed, 0 failed** after final SEO edits.
- Direct TypeScript `node node_modules/typescript/bin/tsc --noEmit`: **passed**.
- ESLint across the assigned implementation files: **passed**.
- `npm run typecheck` reached React Router type generation but was blocked by an environment `EPERM` creating `.react-router/types/app/routes`; direct TypeScript verification above succeeded. The lead must run final type generation/build with the working environment permissions.

The lead owns `app/root.tsx`, package/configuration/build finalization and final browser/static-output QA. Integration requires rendering `<SiteSeo />` in the root head, removing the old hardcoded root robots tag, adding this unit file to the test script, and calling the pure crawl-file generators from the finalizer. No runtime JSX imports are needed by the Node tests. No specialist browser session, production build, live host check, external requests, dependency install, account connection or deployment was performed. The lead/QA must verify emitted HTML contains one robots directive, route-specific metadata and conditional schema/canonicals before final completion.

Public copy, domain, photography/social-image rights and publication remain owner approval dependencies. No subagents were spawned by this specialist.

## Phase 4 integration verification — Lead

The preceding specialist handoff is historical. Lead completed root SiteSeo integration, removed the duplicate robots tag, included the tests, and connected robots/sitemap/static-form generation in scripts/finalize-static.mjs. Final Node 24 type generation, lint, all 27 unit tests and production build passed (final-verification.log), resolving the specialist sandbox typegen limitation. Release-gate-retest.log verifies synthetic staging remains noindex and explicit synthetic approved production emits six canonical sitemap routes; restored final output is local/noindex. Browser/static output verification and unknown-project/404 evidence are in FINAL-QA-REPORT.md. The internal form-definition document stays noindex and is disallowed in indexable robots output. No real domain, social raster approval or hosted status verification is implied.
