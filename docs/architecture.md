# Project architecture

Status — Phase 3 local structure implementation authorized, December 1, 2026. Publishing and live inquiry delivery require separate approval.

The site implements Home, Services, Projects, project detail template, About, Our Process, Contact and a branded not-found view. Approved project records remain empty. The estimate form remains a local checker.

## Local environment

The Windows project folder began empty, with no Git repository or app scaffold. System Node.js 22.16.0, npm 10.9.2, Git 2.53.0 and the GitHub CLI were present. Phase 1 verified the homepage using the official Node 24.22.3 Windows runtime in a temporary folder, leaving the system Node installation in place. Chrome and Edge are present and Playwright is a locked development dependency. See [local preview instructions](../README.md).

## Compatibility baseline

Versions checked on November 11, 2026. Recheck the current compatible patch releases and confirm clean installation and a production build at kickoff.

| Package or runtime | Proposed version and requirement |
| --- | --- |
| Node.js | Pin a current Node 24 LTS patch for local work, CI and Netlify. The installed Node 22.16.0 is below React Router 8’s Node 22.22.0 floor. |
| React and React DOM | [19.3.1](https://github.com/react/react/releases/tag/v19.3.1) |
| Vite | [8.3.8](https://github.com/vitejs/vite/releases/tag/v8.3.8). See [Node requirements](https://vite.dev/guide/). |
| Tailwind CSS and its Vite plugin | [4.3.5](https://github.com/tailwindlabs/tailwindcss/releases/tag/v4.3.5). The [plugin declares Vite 8 support](https://raw.githubusercontent.com/tailwindlabs/tailwindcss/v4.3.5/packages/@tailwindcss-vite/package.json). |
| React Router | [8.5.1](https://reactrouter.com/changelog) in Framework Mode. See [package requirements](https://raw.githubusercontent.com/remix-run/react-router/react-router@8.5.1/packages/react-router-dev/package.json). |
| Playwright | [1.65.0](https://github.com/microsoft/playwright/releases/tag/v1.65.0). Install Playwright-managed Chromium, Firefox and WebKit. [Installation requirements](https://playwright.dev/docs/intro) |
| Netlify | Build with `npm run build`, publish `build/client`, and use the same Node version as local development. [Build image and Node selection](https://docs.netlify.com/build/configure-builds/available-software-at-build-time/) |

## Application structure

Use React and React Router with TypeScript, Vite, Tailwind’s Vite integration, and a static Netlify deploy. Pre-render the known routes at build time so each page has readable HTML, its own title and description, and crawlable links. Use React Router’s framework static pre-rendering with server rendering disabled at runtime. Keep business content in tracked modules so adding projects and updating approved copy requires no database or CMS.

Framework Mode adds route registration and a build configuration, but handles static HTML generation and project URL expansion using the same router. A client-only Vite setup would need a second step to generate route HTML and metadata. Phase 3 keeps Framework Mode and pre-renders the six fixed public routes, the 404 template, and each approved project URL. Publish only `build/client` when authorized. The build also generates a fallback file. No catch-all rewrite is configured.

| Route | Implemented route module |
| --- | --- |
| `/` | `app/routes/home.tsx` |
| `/services` | `app/routes/services.tsx` |
| `/projects` | `app/routes/projects.tsx` |
| `/projects/:slug` | `app/routes/project-detail.tsx` |
| `/about` | `app/routes/about.tsx` |
| `/our-process` | `app/routes/our-process.tsx` |
| `/contact` | `app/routes/contact.tsx` |
| unmatched URL and `/404` | `app/routes/not-found.tsx` |

- `app/root.tsx` owns the document shell and review noindex policy. Shared header/footer own route-aware navigation. `app/routes.ts` owns route registration. `app/brand.css` holds Concept B tokens and `app/styles.css` supplies base styles.
- `app/components/` holds reusable UI. `app/content/` holds services, company information and approved project records. `app/features/inquiry/` owns inquiry fields, validation and submission states.
- Each approved project needs a unique slug, public title, scope, summary, cover, and approved image records with alt text and dimensions. The published project collection drives cards, detail pre-rendering and the sitemap. Validate duplicate slugs and asset references at build time. Ship a branded static `404.html`. Verify that unknown direct requests return HTTP 404 without a blanket success-status rewrite.
- Produce titles, descriptions and social metadata per route. Generate sitemap and canonicals from the approved domain and actual public routes. Use slashless paths except for the root, subject to confirming Netlify’s deployed redirects. Apply the verified policy to internal links and the sitemap. Add a staging noindex header and keep drafts out of public build output. Place the approved privacy notice inline on Contact unless the owner needs a standalone policy.
- Use npm with a lockfile, a pinned supported Node version and Git for history. GitHub and Netlify account connections follow owner approval.

## Estimate inquiries

The Contact preview requires name, company, email, project name, project type and scope. Homeowners can enter Homeowner in the company field. Phone, project location and desired timeline or tender closing are optional. The preview has no file upload or live delivery. The city-level OpenStreetMap embed below the form shows Toronto and does not identify a street address.

Use Netlify Forms as the proposed first release workflow. Publish a static HTML form definition in the build output with the exact form and field names used by React. Submit URL-encoded data to a real same-origin path and treat non-success responses as failures. Enable a honeypot and use Netlify’s built-in spam handling. Preserve input and support retry on errors, prevent duplicate in-flight sends, and announce progress and outcome to assistive technology. Provide an approved contact fallback. A success response acknowledges the submission attempt accepted by the endpoint. Verify actual receipt separately through the dashboard and approved notification workflow.

Test locally using synthetic data and intercepted responses. After account and staging approval, send one clearly labelled test inquiry and verify the expected values in the dashboard and the agreed notification destination. Remove test data after verification. Confirm who can access inquiries, how long they are retained, and what the privacy notice says before enabling public collection.

- [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/)
- [Netlify spam filters](https://docs.netlify.com/manage/forms/spam-filters/)
- [Netlify notifications](https://docs.netlify.com/manage/forms/notifications/)
- [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering)

## Phase 3 static output and project contract

app/content/projects.ts holds the owner-approved portfolio contract. Keep unpublished drafts outside application modules. The collection currently contains zero records. Approved records require valid unique slugs, copy and local images with dimensions and descriptive alternatives. scripts/finalize-static.mjs checks referenced public files before completing the build. Synthetic fixtures live only in tests.

The build finalizer creates build/client/404.html from the prerendered /404 template and removes route-specific scripts. The error document uses native disclosure navigation and ordinary recovery links, so it can be served at any unknown URL without hydrating a mismatched route payload. The local Vite production preview serves this document with HTTP 404 for missing pages and unpublished slugs, and rewrites valid slashless requests to their static directories. Development routing can render the branded fallback with a different HTTP status; production-preview status checks are the local acceptance source. Actual hosting behavior still requires authorized deployment verification.

Node 24.22.3 is pinned. Phase 3 verified the official Windows archive against its published SHA-256. Local invocation uses the downloaded temporary runtime without replacing system Node. ESLint and typescript-eslint were updated within their existing major versions, and cross-spawn was refreshed within its allowed semver range. See the Phase 3 completion record for exact versions and checks.

## Phase 4 release and form integration

The local-only form description above is historical. app/config/release.ts centralizes explicit environment, inquiry and indexing gates. app/seo.ts supplies shared metadata, schema and crawl generators. Root integrates SiteSeo; scripts/finalize-static.mjs writes crawl files, noindex headers and validated hidden form-definition.html. Default local output removes the Netlify detector activation attribute; explicit nonlocal inquiry opt-in retains it. No hosting account was configured. See docs/phase4/FORM-ACTIVATION.md and LAUNCH-READINESS-CHECKLIST.md for activation dependencies. The same-origin transport acknowledges acceptance, never guaranteed email delivery. Both pending and accepted states prevent duplicate UI submission, but timeout/network ambiguity cannot guarantee server-side exactly-once delivery.
