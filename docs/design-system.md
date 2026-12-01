# Homepage design system

Status: Corrected homepage ready for visual review after QA.

## Reference observations

See the [expanded browser audit](reference-audit.md) for desktop and mobile screenshots, measurements and interaction notes.

- The three-viewport audit records full-height photography, a wider desktop text gutter, compact tablet and phone gutters, and a strong contrast between pale editorial sections and dark portfolio sections. It includes both first-load and settled hero captures, plus the complete page at each size. [Three-viewport inspection](reference-audit.md#three-viewport-homepage-inspection)
- Desktop home uses full-width photography, a compact overlaid header, oversized type, a cream introduction and a dark asymmetric work grid. Hero imagery changed without input during observation. [AB Millwork homepage](https://abmillwork.com/)
- At 390 × 844, the hero crops vertically and the navigation opens as a cream panel with full-width link rows and a project action. The portfolio presents one column of photo cards with concise project metadata. [Reference portfolio](https://abmillwork.com/portfolio/)
- The detail gallery’s Next button advanced the images and counter and retained button focus. The contact page offers structured intake and a separate email path for drawings. Touch swipe, reduced motion, full keyboard navigation and live submission were outside the observed audit. [Reference project](https://abmillwork.com/jinya-ramen-bar-macleod/) · [Reference contact](https://abmillwork.com/contact-us/)

## Springwood visual direction

Use full-width architectural photography with a dark scrim, oversized display type, and alternating cream and charcoal sections. Springwood’s text wordmark and original copy identify the business. Home and Contact share their wordmark, navigation, footer and palette in `app/brand.css`. [Visual refinement handoff](visual-refinement.md)

| Element | Proposed specification |
| --- | --- |
| Measured reference surfaces | Cream `#F2EFE6`, proof strip `#D8D2C5`, gallery pale `#E7E2D6`, footer `#F6F4ED`, dark `#101111`, and dark secondary `#17191B`. The scrolled header is `rgba(241,238,230,.97)`. |
| Measured reference text and actions | White `#FFFFFF`, large red accent `#FF5459`, reference action red `#EC2229` and reference hover `#FF3037`. |
| Springwood adjustments | Buttons use `#CC1D26` and a darker `#A91A20` hover for readable white labels. Muted text uses `#55534D`. Light and dark borders use `#CBC6B9` and `#4D4F4E`. These are Springwood choices. |
| Typography | Self-hosted DM Sans Variable for headings, text and controls. Italic Georgia carries display emphasis. Use large fluid headings and regular body text. |
| Layout | Use 18 px gutters on compact screens and up to 68 px on desktop. Keep one primary navigation presentation per width. |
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
