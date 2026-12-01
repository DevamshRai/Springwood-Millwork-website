# Homepage design system

Status — Concept B selected by the owner. Phase 3 extends the same system across the local site. Final public content and release visuals await owner review.

## Reference observations

See the [expanded browser audit](reference-audit.md) for desktop and mobile screenshots, measurements and interaction notes.

- The three-viewport audit records full-height photography, a wider desktop text gutter, compact tablet and phone gutters, and a strong contrast between pale editorial sections and dark portfolio sections. It includes both first-load and settled hero captures, plus the complete page at each size. [Three-viewport inspection](reference-audit.md#three-viewport-homepage-inspection)
- Desktop home uses full-width photography, a compact overlaid header, oversized type, a cream introduction and a dark asymmetric work grid. Hero imagery changed without input during observation. [AB Millwork homepage](https://abmillwork.com/)
- At 390 × 844, the hero crops vertically and the navigation opens as a cream panel with full-width link rows and a project action. The portfolio presents one column of photo cards with concise project metadata. [Reference portfolio](https://abmillwork.com/portfolio/)
- The detail gallery’s Next button advanced the images and counter and retained button focus. The contact page offers structured intake and a separate email path for drawings. Touch swipe, reduced motion, full keyboard navigation and live submission were outside the observed audit. [Reference project](https://abmillwork.com/jinya-ramen-bar-macleod/) · [Reference contact](https://abmillwork.com/contact-us/)

## Springwood visual direction

Concept B, Material and Craftsmanship, is the selected Springwood direction. Warm cream and walnut surfaces, Georgia editorial headlines and DM Sans body text are implemented in `app/brand.css`. Every route reuses the same wordmark, header, footer and tokens. New pages use ruled content rows and readable text measures. [Phase 3 responsive handoff](phase3-responsive-spec.md)

| Element | Proposed specification |
| --- | --- |
| Measured reference surfaces | Cream `#F2EFE6`, proof strip `#D8D2C5`, gallery pale `#E7E2D6`, footer `#F6F4ED`, dark `#101111`, and dark secondary `#17191B`. The scrolled header is `rgba(241,238,230,.97)`. |
| Measured reference text and actions | White `#FFFFFF`, large red accent `#FF5459`, reference action red `#EC2229` and reference hover `#FF3037`. |
| Selected Springwood Concept B | Cream `#E8D5B8`, dark walnut `#2B1A12`, accent `#744122`, hover `#59301A`, sand/footer `#CFB38E`, warm white `#FFF8EB`, muted `#554331`, rule `#A4896D`. These are Springwood tokens, distinct from the historical measured reference palette above. |
| Typography | Georgia for editorial page headings and DM Sans Variable for body copy, navigation and controls. Both derive from shared brand tokens. Use fluid headings and regular body text. |
| Layout | Use 18 px gutters on compact screens and up to 68 px on desktop. Keep one primary navigation presentation per width. Navigation changes to a native disclosure through 800 px. Contact fields stack through 800 px and use two columns from 801 px. |
| Photography | The local review uses labelled illustrative photos in the hero, company and closing estimate sections. Portfolio cards require approved Springwood images and descriptions. [Local image sources](demo-images/README.md) |
| Interaction | Six-second slideshow with a counter and labelled previous, next and pause controls. Support keyboard navigation and honour reduced motion. |

## Component inventory

| Component | Use |
| --- | --- |
| Site header, mobile menu, footer, skip link | Shared page shell and inquiry navigation |
| Page introduction, section heading, image, estimate link and CTA section | Shared text, imagery and actions |
| Service cards and service list | Home and Services |
| Project card, grid, empty state, project information and photo gallery | Home and portfolio pages |
| Process steps | Our Process and optional Home summary |
| Inquiry form, field, error summary and submission status | Contact |
| Not-found page | Invalid URLs and unavailable project slugs |

## Phase 3 page system

InteriorPage, PageIntro and EstimateSection in app/components/interior-page.tsx share the existing shell. app/routes/interior.css styles the Services, Projects, detail, About, Process and error views. Project cards reuse ProjectGallery. Approved projects remain empty; no stock imagery is used as portfolio work. Detailed process information is marked for owner confirmation in local review.

## Phase 4 consistency and payload correction

Concept B remains the selected direction; no homepage redesign or new portfolio photography was introduced. Form status/notice styling uses the existing warm-white/walnut/cream tokens. A persistent Company helper wraps at narrow widths and remains associated with its field. Tailwind source scanning is scoped to app/ using source("./") in app/styles.css so documentation/agent examples do not generate product CSS. Root CSS changed from 36.05 KB to 12.49 KB (gzip 7.78 to 3.77 KB); this is a measured payload reduction, not a field Core Web Vitals claim. Fresh QA evidence is in docs/phase4/FINAL-QA-REPORT.md.
