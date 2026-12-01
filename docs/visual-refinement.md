# Springwood homepage and Contact visual refinement

## Evidence and palette

The reference uses cream editorial sections, near-black work sections, a light footer and red inquiry actions. Its desktop Contact capture puts a wide form beside a narrower information column. The mobile capture confirms that the contact introduction and inquiry headings stack. The captured phone viewport ends before the fields. [Reference audit](reference-audit.md#three-viewport-homepage-inspection) · [Desktop form](reference-screenshots/contact-desktop-content.jpg) · [Mobile Contact](reference-screenshots/contact-mobile.jpg)

| Role | Browser-measured AB Millwork colours | Springwood refinement |
| --- | --- | --- |
| Light page and dark sections | Page `#F2EFE6`, featured work `#101111`, proof strip `#D8D2C5`, statistics `#17191B` | Share the homepage’s cream and near-black tokens with Contact. Use the dark surface for selected work and the cream surface for form content. |
| Footer and scrolled header | Footer `#F6F4ED`, scrolled header `rgba(241,238,230,.97)` | Use the shared light footer on both routes. On Contact, start with a solid light header and dark navigation. On Home, retain the transparent hero header and existing scroll treatment. |
| Hero text and accent | White `#FFFFFF` and accent red `#FF5459` | Keep white over the scrim and the existing red accent on dark surfaces. Check the actual rendered scrim over every photo. |
| Primary action | Red `#EC2229`, hover `#FF3037` | Use the existing Springwood action red `#CC1D26` and hover `#A91A20` with white text. |
| Supporting text and boundaries | See original surface measurements | Use `#55534D` supporting text and `#CBC6B9` for decorative light rules. Use a stronger tone such as `#777268` where an input outline identifies a control. |

Computed solid-colour contrast is 16.45:1 for charcoal on cream, 6.69:1 for supporting text on cream, 5.57:1 for white on the Springwood action, and 7.35:1 on its hover. White on the measured AB action yields 4.35:1, and its hover yields 3.66:1. The decorative light rule yields 1.48:1 against cream. A `#777268` input boundary yields 4.16:1. These calculations use the recorded or proposed colour values. Photography, transparency and state combinations need rendered verification. [WCAG 2.2 contrast criteria](https://www.w3.org/TR/WCAG22/#contrast-minimum)

## Shared brand and navigation

The current Home owns its revised palette and full navigation. Contact uses the earlier pine and paper base, a back link and a single 40 rem content column. Use one set of brand tokens and the same Springwood wordmark, typography, spacing and footer content for both routes. Keep the existing homepage DM Sans heading treatment and serif accent. Contact can use a light header variant with the same links and responsive disclosure. Give its estimate link a current-page state where that link remains visible. On Contact, homepage section links use `/#about`, `/#services`, `/#projects` and `/#process`. [Design system](design-system.md) · [Homepage specification](homepage-visual-spec.md)

Use one navigation pattern per viewport. Keep the mobile menu at widths through 800 px and the inline header from 801 px, subject to the existing link labels fitting without collision. Preserve Escape dismissal, visible focus and focus movement to the target on activation. Verify direct loads of both routes, the wordmark link, homepage section links from Contact and the estimate link from Home.

## Image-led services and portfolio

Place the five confirmed services in a single grid with three columns above 800 px, two at 641–800 px and one through 640 px. Give each card a consistent 4:3 crop with the service name and concise description below it. Use category-specific imagery where suitable preview material is available and place a visible “Concept imagery” note beside the section heading when it is illustrative. Choose cropping per image so cabinet fronts, counters and joinery remain identifiable at the narrowest size. Reserve image dimensions and lazy-load below the hero. If no suitable image is available for a category, the service title and text should still form a complete card. Avoid links until their destinations exist.

The unapproved portfolio is a compact charcoal section with a heading and short empty-state note. At desktop widths use a single ruled row with heading and note side by side. On mobile stack them with one divider and a 16–24 px gap. Keep section padding closer to 48–72 px so an empty portfolio does not occupy the space needed by finished work. Approved photography and project details can later support linked cards with genuine captions. [Requirements](requirements.md)

## Contact layout and form

Use a page heading and concise introduction, followed by a visibly labelled local-preview notice immediately before the form. On wide screens, use a main form column and an optional narrower guidance column, around a 2:1 ratio and a 40–64 px gap. Guidance can say what information helps Springwood understand the project. Confirmed public contact details can be added when the owner supplies them. Avoid an empty sidebar.

At 801 px and wider, the short fields may use two equal columns if labels fit. Keep DOM and visual order aligned from left to right, then top to bottom. The project details field, error summary and submission status span both columns. Use one field column at 800 px and below, with every label above its field and the action after the details. Keep inputs at least 44 px high, with visible labels and focus outlines. Style the submit control with the shared action colour. Preserve the current local-only form contract and its validation, retained input, retry and announced status.

Check at 320, 390, 640, 768, 800, 801, 1024 and 1440 CSS px. On each route, check overflow, readable content and navigation. On Contact, check keyboard order, visible focus, error summary and field links, pending and result messages, and whether the preview notice stays visible before input. Compare 390 and 1440 px screenshots side by side with the existing Home and Contact evidence. [Homepage acceptance plan](qa/homepage-acceptance-plan.md)
