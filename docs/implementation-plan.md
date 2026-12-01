# Springwood Millwork implementation plan

Status — Phase 3 local structure work authorized on December 1, 2026. Original milestone acceptance below remains the full release target. Current outcomes and remaining release gates are tracked in docs/phase3-completion.md.

**Goal** Build an original, accessible site that shows Springwood’s capabilities and gives GTA prospects a straightforward way to request an estimate.

**Basis** [Requirements](requirements.md), [architecture](architecture.md) and [design system](design-system.md).

## Milestones and acceptance criteria

| Milestone | Work | Acceptance criteria |
| --- | --- | --- |
| 0. Plan approval | Review the visual direction, routes, owner inputs and inquiry workflow. | Owner authorizes implementation. Record unresolved content separately from launch authorization. |
| 1. Foundation | Lead establishes local Git history, Node version and npm scripts. Frontend sets up routing, shared layout, design tokens and local build. | Clean install from lockfile. Type check, lint and production build pass. Playwright opens the production preview and verifies navigation and mobile menu. |
| 2. Pages and portfolio | Frontend builds seven page types, approved project records, empty state, 404, route metadata and sitemap generation. | Six fixed routes load directly and through navigation. Approved project records generate matching detail pages. Synthetic project data exercises the detail template in tests if photos are pending. Unknown slugs reach the 404. No unapproved project enters the release build. |
| 3. Estimate inquiries | Forms agent builds the accessible form, validation and submission workflow. | Local tests cover invalid input, success, failure, retries and duplicate clicks. The build contains the static form definition. With staging approval, one labelled synthetic inquiry appears in Netlify with correct values and reaches the agreed inbox or dashboard. |
| 4. Independent QA and owner review | QA tests a production build and reports issues. Lead integrates fixes, verifies content and shows owner the result. | Release checks below pass. Owner reviews mobile and desktop, copy and any portfolio gaps. Owner signs off on public contact details and data handling. |
| 5. Authorized launch | Lead connects approved accounts and domain, deploys, and runs post-launch checks. | Explicit launch authorization recorded. Public domain serves HTTPS, direct links and correct 404 status, canonicals and sitemap are correct, and the approved inquiry workflow is verified. Record deploy and rollback details. |

## Release checks

- Run clean install, type check, lint, production build and Playwright against that build. Cover Chromium, Firefox and WebKit with desktop and mobile sizes, plus 320 px reflow and tablet layout. Check for broken links, broken media and browser errors.
- Test keyboard navigation, visible and unobscured focus, menu focus return, route changes, skip link, 200% zoom, touch targets, contrast, reduced motion and descriptive image alternatives. Use automated accessibility scans and manual checks against [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Use NVDA with Chrome or Edge to verify navigation and form announcements.
- Verify direct load, refresh and back/forward. Inspect pre-rendered HTML with JavaScript disabled for content, links and titles. Verify unique descriptions and social metadata, canonical URLs, production robots and sitemap, and staging noindex.
- Test form labels, required inputs and malformed email, keyboard and mobile use, pending status, success, failure with retained values, retry, and duplicate-click prevention. Use synthetic data only.
- Verify the published site contains approved claims and images. Check that the contact fallback works and privacy wording accurately describes inquiry handling.

## Agent ownership

The planning agents work read-only. The lead owns the planning files, repository setup, routing and shared configuration. After approval, assign the frontend agent the page modules, design tokens and shared presentation components. Assign the forms agent `app/features/inquiry/` and the static form definition. Give QA the browser test files and test reports. Design research owns reference analysis and reviews visual fidelity to the approved direction.

Before parallel implementation, agree on the route and content contracts, the form component interface and field names, and the test entry points. Use separate Git branches and working directories when available. Assign each shared file to one owner and send cross-boundary changes to the lead. Integrate in small batches after review, with frontend and forms joined at the agreed interface and QA testing the integrated build. If a contract must change, pause the dependent edits until the lead updates it and both agents acknowledge it.
