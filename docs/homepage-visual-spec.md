# Springwood Millwork homepage visual specification

Design handoff for the approved local homepage and estimate round. The prototype establishes the pine hero, cream surfaces, Instrument type, and text wordmark. Preserve that visual identity and use the sections below to guide the handoff.

## Supplemental reference audit

The live homepage HTML retrieved November 11, 2026 confirms three opportunities to start an inquiry: the header, the closing banner, and footer contact links. Project cards provide their own path to detail pages. These observations establish page structure and link destinations. [AB Millwork homepage](https://abmillwork.com/)

The following annotations are a fresh review of existing Chromium captures, using the recorded 1440 × 900 and 390 × 844 viewports. Screenshot positions are approximate. The original audit contains computed measurements and previously tested interactions.

| Capture | What the capture adds | Springwood decision |
| --- | --- | --- |
| [Desktop introduction](reference-screenshots/home-desktop-intro-section.jpg) | The small label sits in the left column and aligns near the middle of the heading block. The headline and paragraph share a left edge. Empty space makes this section a pause after the hero. | Keep the short company description on warm paper. Use a narrow label column and one wider reading column on larger screens. |
| [Desktop featured work](reference-screenshots/home-desktop-content.jpg) | The portfolio link sits at the bottom of the large title block. All three visible images share a top edge. The dark surface ties wide and narrow images into one section. | Keep a dark projects band and one obvious section heading. Show a single bordered empty state until projects are approved. If genuine projects arrive, use consistently sized crops with captions below them. |
| [Expanded mobile menu](reference-screenshots/home-mobile-menu.jpg) | The cream panel takes up roughly the first half of the viewport. Four ruled links sit above a full-width inquiry button. Part of the hero remains visible below. | Keep Springwood’s in-place disclosure. Give every link a full row and use the final row for the estimate action. |
| [Desktop closing banner and footer](reference-screenshots/home-desktop-footer.jpg) | A horizontal rule groups the inquiry paragraph and action across one row. The footer changes to a light surface and has grouped information with a separate lower row. | Pair an estimate heading and supporting text on a light sage band, followed by a compact dark footer for Springwood’s wordmark, service area and approved contact information. |
| [Desktop inquiry form](reference-screenshots/contact-desktop-content.jpg) and [mobile contact opening](reference-screenshots/contact-mobile.jpg) | Desktop uses two input columns within the form area, a full-width scope field, and a distinct contact-information sidebar. The mobile capture shows the contact introduction and pricing section stacked. The input fields are below the captured mobile viewport. | Put the purpose of the form before the first field. Keep Springwood’s compact form single-column at phone widths, with labels above controls. Keep information about preview delivery adjacent to the form. |

The live contact HTML confirms visible labels, required-field language, and a separate path for drawings. The capture review covers the mobile contact introduction and the desktop form. The reference’s exact navigation breakpoint, motion preferences, keyboard behavior, and form submission remain unverified. Use the recorded reference screenshots for design discussion only. [AB Millwork Contact](https://abmillwork.com/contact-us/) · [Original reference audit](reference-audit.md)

## Design tokens

| Role | Value and use |
| --- | --- |
| Paper and soft white | `#F4F0E8` for header, introduction and process. `#FFFCF6` for services and light text. |
| Charcoal and pine | `#222521` for primary text, projects and footer. `#30483D` for the hero and dark action buttons. |
| Supporting colour | `#555A50` for muted text on light surfaces. `#DCE2D4` for the estimate band and `#D0D8C3` for text accents on dark surfaces. |
| Borders and accents | `#CBC9BD` for light dividers. Brass `#A46D46` is a decorative option from the design system. |
| Type | Self-hosted Instrument Serif at 400 for headings, Instrument Sans Variable for body and actions. Body 16 px with 1.55 line height. Labels 12 px at weight 650. Use existing serif and system fallbacks. |
| Headings | H1 uses 44 px through 375 px, 50 px at 390 px, about 98 px at 1440 px, and a 120 px cap, with 0.98 line height. H2 scales from 38 to 80 px with 1.04 line height. H3 scales from 26 to 42 px with 1.12 line height. These values describe the current CSS at the default root font size. |
| Layout | Max content width 1280 px. Side gutters use 5vw bounded between 20 and 64 px. Section padding uses 9vw bounded between 64 and 132 px. Use 8 px increments for new fixed spacing where practical. |

Calculated contrast ratios for solid pairs are 9.67:1 for soft white on pine, 6.74:1 for the pale accent on pine, 13.64:1 for charcoal on paper, 11.72:1 for charcoal on sage, and 6.23:1 for muted text on paper. Brass on paper is 3.81:1. Use it for decorative details and retest any text, control state or overlay that introduces a new pairing.

## Section and component handoff

| Section | Larger screens | At 640 px and below |
| --- | --- | --- |
| Header | Paper surface, 86 px minimum height above 800 px. Wordmark left, four section links centred, estimate action right. Header stays in normal document flow. | 72 px minimum height through 800 px. Wordmark and Menu occupy one row. Opening the disclosure reveals a paper panel beneath it with 48 px minimum link rows. |
| Hero | Pine background, left-aligned eyebrow, one H1, supporting sentence and light estimate button. Use the existing 1.25:1 grid with a 32 px gap and the original square architectural drawing on the right. | Put the copy and estimate action before the drawing. Use a 44 px gap. Align the drawing to the right and cap it at 360 px. Allow headings to wrap and let the section grow with text size. |
| Company introduction | Use a narrow label column and a reading column, with a heading followed by one paragraph at up to 55 characters per line. | Stack label, heading and paragraph with a close label-to-heading relationship. |
| Services | Soft white surface and two columns. Section heading left, five services in a ruled list on the right. Each row uses a heading and one short description. | Stack heading and list. Keep the existing order and keep text in normal flow. |
| Projects | Charcoal surface. Present the heading and bordered empty state as the current two-column layout. When approved assets exist, replace the empty state with up to three linked cards, using a responsive two or three-column grid according to card width. Use 4:3 crops with visible text captions. | Stack the heading and the empty state or cards. Use a single card column and retain aspect ratio and captions. |
| Process | Paper surface. Use two columns for the confirmed manufacturing and installation descriptions. Give each a top divider and avoid claims about additional steps or timelines until confirmed. | Stack both steps with dividers and natural text wrapping. |
| Estimate | Pale sage band, heading left, supporting copy and a pine estimate button right. The button opens `/contact` on the integrated preview. | Stack the heading, supporting copy and action in that order. Keep the button in the normal flow with enough width for its full label. |
| Footer | Charcoal surface with wordmark, service area and draft contact action. Use explicit email and phone placeholders pending approval. | Allow the footer to wrap. Preserve logical keyboard and screen reader order when stacking. |

With approved Springwood photography, use a single still image in the hero’s right column and keep the copy on a solid pine panel. Request a wide view with enough room around the millwork for responsive cropping. Reserve image dimensions, supply responsive sources and descriptive alt text where the image communicates project content, and keep the drawing decorative when it is in use. Reference assets stay in the research captures. [Requirements](requirements.md)

## Estimate path for the local preview

- Use “Request an estimate” for the header, mobile menu, hero and closing section. Use real links to `/contact` once the lead registers and pre-renders it. The footer Contact link shares that destination. Keep the homepage’s `#estimate` section addressable for existing links.
- On Contact, show “Request an estimate” as the main heading. Follow it with a short explanation of what to share, the visible local-preview delivery notice, then the form. Use the same paper, charcoal and pine tokens as the homepage and a reading width of roughly 40 rem for the form. Use a single field column so labels, errors and focus follow a predictable order.
- Keep labels visible, identify optional fields, and connect each field error to its input. Use clear messages for sending, local success and failure. Success copy should explain the preview result without promising delivery or a response time. On failure, retain input and offer retry. The Forms agent owns the field contract and feedback. [Agent workflow](agent-workflow.md)
- At 390 and 1440 CSS px, follow the hero and closing CTAs and verify that the destination loads directly and presents the heading and the form. At 390 px, test the disclosure CTA by keyboard and confirm that it closes and the route change moves focus to the new page content. Check that browser Back returns to the homepage and that refreshing Contact loads the same local form.

## Behavior and implementation checks

- Preserve the current `#main`, `#about`, `#services`, `#projects`, `#process`, and `#estimate` targets. One H1, native landmarks and sequential heading levels provide structure. Decorative arrows and the line drawing stay hidden from assistive technology.
- Use native disclosure controls on mobile. Enter and Space toggle the menu. Escape closes it and returns focus to Menu. Selecting a homepage section closes it and moves focus to that section. Make the skip link visible on focus and put focus on main when activated.
- Retain 44 px minimum primary touch targets and 46 px minimum button height. Use underlines on hovered text links, a colour change on filled buttons and a clearly visible 2 px focus outline. Check focus visibility on each surface. Keep motion optional and respect reduced-motion preferences if transitions are introduced.
- Verify at 320, 390, 640, 641, 800, 801 and 1440 CSS px. Check the exact widths on either side of both switches, text zoom to 200%, horizontal reflow, reading order, menu focus behavior, genuine project image crops or the empty state, and the estimate destination.
- The frontend agent applies this specification through assigned components and CSS. The lead coordinates route and CTA destination changes. The QA agent compares desktop and mobile captures with the section table and checks keyboard behavior independently. [Current desktop prototype](qa/home-1440.png) · [Current mobile prototype](qa/home-390.png)

Owner input is still needed for brand assets, approved project photography and descriptions, public contact details, and any additional service or process commitments. [Requirements](requirements.md)
