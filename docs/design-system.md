# Reference audit and proposed design system

Status: Proposed for owner review.

## Reference observations

See the [expanded browser audit](reference-audit.md) for desktop and mobile screenshots, measurements and interaction notes.

- Desktop home uses full-width photography, a compact overlaid header, oversized type, a cream introduction and a dark asymmetric work grid. Hero imagery changed without input during observation. [AB Millwork homepage](https://abmillwork.com/)
- At 390 × 844, the hero crops vertically and the navigation opens as a cream panel with full-width link rows and a project action. The portfolio presents one column of photo cards with concise project metadata. [Reference portfolio](https://abmillwork.com/portfolio/)
- The detail gallery’s Next button advanced the images and counter and retained button focus. The contact page offers structured intake and a separate email path for drawings. Touch swipe, reduced motion, full keyboard navigation and live submission were outside the observed audit. [Reference project](https://abmillwork.com/jinya-ramen-bar-macleod/) · [Reference contact](https://abmillwork.com/contact-us/)

## Springwood visual direction

Use wide architectural compositions, generous spacing and concise captions that identify what Springwood made. Start with a single hero image when an approved photo is available. Until then, use a type-led layout. Use a simple Springwood wordmark pending brand assets and make “Request an estimate” easy to find in the header and at the end of key pages.

| Element | Proposed specification |
| --- | --- |
| Colour | Warm paper `#F4F0E8`, soft white `#FFFCF6`, charcoal `#222521`, pine `#30483D`, and warm brass `#A46D46` for small decorative accents. Check contrast for every text, control and focus combination. |
| Typography | Instrument Sans for body and controls, Instrument Serif for display headings. Body starts at 16 px with 1.5 line height. Keep long text around 65 characters wide. |
| Layout | Maximum content width 1280 px, fluid side gutters from 20 to 64 px, and consistent 8 px spacing increments. Use one column on phones and expand the work grid when cards can retain readable captions. |
| Photography | Use approved finished-work photos with wide views and joinery details, responsive sizes and reserved dimensions. Review crop at narrow widths. Use an empty state when the portfolio has no approved records. |
| Interaction | Use a responsive menu with clear focus and Escape support, a still hero, and a gallery with explicit controls only when useful for the approved photo set. Prefer short transitions and honour reduced-motion preferences. |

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
