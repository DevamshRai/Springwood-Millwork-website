# Page completion matrix

Audit date is December 1, 2026. Source of truth is `app/routes.ts`, inspected route modules and fresh local Chrome tests. Percentages estimate public-release completion. Each page has five equally weighted areas worth 20 points each: approved content/media, desktop/mobile design, required functionality, SEO/static/error handling and acceptance evidence. Partial credit reflects observed work. Shared components do not count as a missing page implementation. Scores are rounded and are not elapsed effort estimates.

“Desktop/mobile complete” means release-complete, including final content and known accessibility gaps. A No can coexist with a functional, tested prototype layout.

| Page | Route exists | Actual state | Desktop complete | Mobile complete | Content | Navigation/actions | SEO | Accessibility/testing | Estimate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home `/` | Yes | Partially implemented, local prototype verified | No, draft photo/content release work | No, keyboard focus failure | Original service/company copy, demo imagery only in dev, honest empty folio | Anchors and Contact CTA passed | Title, description, static HTML, noindex. No canonical/social metadata | 24 production homepage checks and 12 demo checks passed. Additional 700 × 390 check reproduced obscured focus | 65% |
| Services `/services` | No | Planned only | No | No | Five short descriptions on Home are reusable, no standalone page | Direct URL shows default 404 in preview. Nav uses #services | None for a Services page | No page-specific tests | 0% |
| Projects `/projects` | No | Planned route, reusable gallery only | No | No | Zero approved project records. Home empty state implemented | Nav uses #projects. No listing/filter/detail navigation | None for a Projects page | Empty state exercised. Nonempty gallery untested | 0% for page, shared component credit in dashboard |
| Project Detail `/projects/:slug` | No | Planned only | No | No | No slugs or project detail records | `/projects/example` shows default 404 | No per-project metadata or prerender generation | No template, slug or gallery acceptance tests | 0% |
| About `/about` | No | Planned only | No | No | Home has short company introduction | Nav uses #about | None for an About page | No page-specific tests | 0% |
| Our Process `/our-process` | No | Planned only | No | No | Home has brief/manufacturing/installation preview | Nav uses #process | None for a Process page | No standalone tests or owner-confirmed journey | 0% |
| Contact `/contact` | Yes | Partially implemented, local form prototype verified | No, public inquiry/contact details missing | No, tablet handoff mismatch | Confirmed Toronto/GTA and explicit pending details | Local checking works, no live submission | Title/description and static HTML, noindex. No canonical/social metadata | 8 local browser checks passed, 9 labels and 6 required fields. Screen-reader/full contrast review absent | 50% |
| 404 / Not Found | Default router fallback only | Partial framework behavior, no custom page | No | No | Generic “404 Not Found” | No branded recovery navigation. No catch-all route or custom ErrorBoundary | Empty title and HTTP 200 in local preview | Six missing-route probes displayed default 404, no dedicated 404 suite | 10% |

Home scoring is content 10/20, layout 15/20, functionality 15/20, SEO 10/20 and acceptance evidence 15/20. Contact scoring is 10, 15, 5, 10 and 10. Default 404 receives 5 for generic content and 5 for generic fallback functionality. Missing pages receive zero because their route/template does not exist. Five absent page types are Services, Projects, Project Detail, About and Our Process.

## Home evidence and gaps

- `app/routes/home.tsx` implements hero, company, five services, portfolio empty state, process and estimate CTA. `app/components/home-header.tsx` and `site-footer.tsx` provide shared shell.
- `app/components/home-slideshow.tsx` supports three slides, six-second rotation, manual navigation, pause and reduced motion. `app/routes/home.css` supplies 750 ms fades and cropping. Photo mode is gated at home.tsx:8. Ordinary production uses a still hero.
- `app/content/home.ts:12` declares an empty publishedProjects array. `project-gallery.tsx` has a populated state but no records or focused populated-state test.
- Home navigation reaches existing sections. It does not lead to the planned independent pages. It has no dead local fragment in the exercised production suite.
- Major remaining work includes approved imagery and content, public contact footer, owner review of the production visual output, short-viewport keyboard behavior and final SEO. Separate quality/experience sections from earlier briefs are consolidated or absent.

## Contact evidence and gaps

- `app/routes/contact.tsx` integrates EstimateForm, sidebar, city map, shared header and footer. Both desktop and mobile patterns render and reflow.
- `app/features/inquiry/estimate-form.tsx` contains nine labeled fields and a local-only notice/status. `estimate-validation.ts` checks six required fields, whitespace, email and allowed project type.
- `estimate-form.css:74` starts two columns at 560 px. A fresh browser check at 700 px confirmed two columns, while `docs/visual-refinement.md:33` specifies stacking through 800 px.
- Loading, live success, network failure, retry, spam prevention, actual form delivery, notification receipt and approved privacy/contact details are missing. Local success is only a validation result.
- Map bounds show Toronto without an unconfirmed street marker. Test fixtures verify embedding and attribution-shaped content without proving live tile availability.

## Direct URL observations

Fresh Chrome navigation against the production Vite preview at http://127.0.0.1:4197/ produced the following. These are preview responses, not a statement about an unconfigured Netlify host.

| URL | HTTP | Rendered H1 after hydration | Title |
| --- | --- | --- | --- |
| `/` | 200 | A place for everything. | Springwood Millwork \| Custom Cabinetry & Millwork in the GTA |
| `/contact` | 200 | Request an estimate | Request an Estimate \| Springwood Millwork |
| `/services` | 200 | 404 Not Found | Empty |
| `/projects` | 200 | 404 Not Found | Empty |
| `/projects/example` | 200 | 404 Not Found | Empty |
| `/about` | 200 | 404 Not Found | Empty |
| `/our-process` | 200 | 404 Not Found | Empty |
| `/not-a-page` | 200 | 404 Not Found | Empty |

All sampled documents retained root noindex and had zero canonical links. Home and Contact had correct static content with JavaScript disabled in their existing suites. `react-router.config.ts` prerenders `/` and `/contact` only. `public/` contains favicon.svg only. There is no sitemap, robots.txt or static custom 404.

No standalone page should be marked complete on the strength of a homepage section or architecture table. Owner approval is still required before building the additional pages under the current AGENTS.md scope.
