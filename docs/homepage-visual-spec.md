# Springwood Millwork homepage visual specification

The corrected homepage uses the reference’s photographic scale, cream and dark section rhythm, and sans-serif headings with italic serif emphasis. Springwood uses original copy, its own wordmark, and a separate portfolio empty state. [Live reference audit and browser evidence](reference-audit.md#three-viewport-homepage-inspection)

| Reference measurement | Desktop 1440 × 900 | Tablet 768 × 1024 | Mobile 390 × 844 |
| --- | --- | --- | --- |
| Hero height | 900 px | 942 px | 776 px |
| Header height | 84 px | 68 px | 68 px |
| Hero H1 size / line height | 129.6 / 106.27 px | 70 / 61.60 px | 58.5 / 51.48 px |
| Hero headline left edge | 68 px | 18 px | 18 px |
| Introduction vertical padding | 216 px | 66 px | 66 px |
| Featured work vertical padding | 170 px | 64 px | 64 px |

These are measurements of AB Millwork. Springwood uses fluid type and spacing to accommodate its own copy. Design tokens and approved uses are in the [design system](design-system.md).

| Order | Springwood treatment |
| --- | --- |
| 1. Navigation | Overlay the hero at the top. Use inline links and a red estimate button on desktop and a single disclosure on tablet and phone. Reveal a cream header when the visitor scrolls back up. Keep focus and an open menu visible. |
| 2. Hero | Use full-width cover crops and a dark scrim behind the left-aligned headline. Place the headline near the bottom at smaller sizes. Use six-second auto-advance, crossfades, a counter, and labelled pause, previous and next controls. Start paused and remove crossfades with reduced motion. |
| 3. Introduction | Set a large positioning statement on cream. Use a narrow label column on desktop and stack the label and heading on compact screens. |
| 4. Featured projects | Use a dark section with a large heading and a bordered empty state. The reference uses a 714 px and 561 px outer grid on desktop and a single track on compact screens. Actual project cards require approved photos and descriptions. |
| 5. Quality and capabilities | Show the five confirmed service categories in a ruled grid. Use text that describes the work Springwood can provide. |
| 6. Company | Pair the Toronto and GTA introduction with a large illustrative photo in local preview. Stack the layout on narrow screens. |
| 7. Experience and capabilities | Use a dark band with residential interiors, commercial interiors and the GTA service area as the three confirmed items. |
| 8. Process | Present the visitor’s project brief, manufacturing and installation in order. Use a horizontal grid where space permits and stacked rows on phones. |
| 9. Estimate | Use a dark banner with a large heading, concise copy and red action. The local preview adds a labelled illustrative image. Route the action to the existing local estimate form. |
| 10. Footer | Group the Springwood wordmark, service area, section links and contact placeholders on a light surface. Use a ruled closing row. |

The reference overlaps two navigation patterns at 761–780 px and uses an indicator without interactive controls. Springwood uses one navigation pattern per width and adds labelled controls. The preview skips the reference’s introductory animation and uses Springwood’s own visual treatment.

Use the locally served, licensed images only in the clearly labelled preview. Load the first slide eagerly and offer responsive 800 and 1600 px WebP variants. Later slides load at lower priority. Reserve the hero space independently of the images. A regular build shows a dark, type-led hero while owner-approved Springwood photography is pending. [Image sources](demo-images/README.md)

Preserve the homepage’s section anchors, single H1, skip link and visible focus. Escape closes the disclosure and returns focus to its trigger. When a section link is selected, close the disclosure and move focus to the target. Test desktop, tablet and phone screenshots with a stable first frame, plus controls, autoplay, reduced motion, keyboard navigation and the estimate path.
