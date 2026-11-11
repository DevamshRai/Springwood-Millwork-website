# AB Millwork reference audit

Reviewed November 11, 2026 for Springwood Millwork. The reference is a Calgary commercial millwork business. The audit focuses on how the site presents work and guides people to an inquiry.

**Observed** describes a rendered page or an interaction exercised in a browser. **Measured** describes browser dimensions and computed style values. **Estimated** describes visual judgments from a capture. **Proposed** describes a Springwood design choice.

## Browser captures

The JPGs record rendered browser pages for reference research.

| Page | Desktop at 1440 × 900 | Mobile at 390 × 844 |
| --- | --- | --- |
| Home | [Hero](reference-screenshots/home-desktop.jpg) · [Opening animation](reference-screenshots/home-desktop-intro.jpg) · [Positioning section](reference-screenshots/home-desktop-intro-section.jpg) · [Featured grid](reference-screenshots/home-desktop-content.jpg) · [Footer](reference-screenshots/home-desktop-footer.jpg) | [Hero](reference-screenshots/home-mobile.jpg) · [Expanded menu](reference-screenshots/home-mobile-menu.jpg) |
| Portfolio | [Page opening](reference-screenshots/portfolio-desktop.jpg) · [Project grid](reference-screenshots/portfolio-desktop-content.jpg) | [Page opening](reference-screenshots/portfolio-mobile.jpg) · [Project cards](reference-screenshots/portfolio-mobile-content.jpg) |
| Project detail | [Page opening](reference-screenshots/project-desktop.jpg) · [Gallery](reference-screenshots/project-desktop-content.jpg) | [Page opening](reference-screenshots/project-mobile.jpg) |
| Contact | [Page opening](reference-screenshots/contact-desktop.jpg) · [Inquiry section](reference-screenshots/contact-desktop-content.jpg) | [Page opening](reference-screenshots/contact-mobile.jpg) |

## Homepage

- **Observed.** The overlaid desktop header pairs a logo lockup at left with Projects, About, Careers, Contact, and a pill-shaped project CTA at right. The header left the viewport during downward wheel scrolling and appeared on a cream surface in the footer capture. The hero fills the first screen with finished interiors, dark shading behind left-aligned copy, and a red graphic over the right side. The current and total image counts sit in the lower right. Hero photography changed without input across observations, consistent with autoplay.
- **Observed.** An initial desktop visit briefly displayed a cream loading screen with a red line drawing of a cabinet elevation and four delivery stages before the photographic hero appeared.
- **Observed.** Page order is hero, positioning statement, selected projects, three proof points, company introduction, experience statistics, three delivery stages, photographic inquiry banner, and footer. The proof and statistics use business-specific claims. The three delivery links route to contact.
- **Observed.** The cream introduction puts a small label in a narrow left column and the large statement and supporting text in a broad right column. A near-black section follows with a two-line heading, portfolio link, and an asymmetric grid led by a wider project image. Category and location sit with each project title.
- **Estimated.** In the initial desktop capture the hero begins about 50 px in from the left for text, while the photograph reaches the viewport edge. The featured grid has a dominant card about 2.7 times the width of either adjacent card, with gaps of about 24 px. The first screen uses a bold geometric sans paired with a large italic serif accent.
- **Observed at 390 × 844.** Hero copy moves near the bottom, the image crops vertically, and the slide counter disappears. The header shows a compact logo and a circular menu button. Opening the menu reveals a cream overlay with four ruled navigation rows, an inquiry CTA, and a close button. The Projects item navigated to the portfolio.

[Homepage](https://abmillwork.com/)

## Portfolio and project detail

- **Observed.** The portfolio opens on cream with a large heading, a short description, and a count of five projects. Cards identify the project, category, and city. The mobile version has one card per row. The captured page includes hospitality, fitness, and cultural work, followed by a pricing inquiry.
- **Observed.** The case study opens with a portfolio back link, category and location, a project title and description, project index, and a large image. A metadata block records project type, location, and scope. A short narrative leads into a separate detail gallery, a next-project link, and an inquiry CTA.
- **Observed.** Activating the case study’s Next project image button on mobile advanced the count from 01 to 02 of 03 and changed the image set. Focus stayed on the button. Descriptive alternative text identified the millwork shown in the images.

[Portfolio](https://abmillwork.com/portfolio/) · [Case study](https://abmillwork.com/jinya-ramen-bar-macleod/)

## About, contact, and footer

- **Observed.** About pairs a large project photograph with the shop story, a four-stage delivery sequence, and client expectations about coordination, communication, and installation. Careers has a separate recruiting page with an opening and a description of the work.
- **Observed.** Contact introduces pricing requests before a structured form. On desktop, eight single-line controls form four two-column rows above a full-width scope field. A shop-information sidebar sits to the right. Fields cover name, company, email, phone, project name, location, type, timing, and scope. Required fields are marked. A separate email link handles drawings and tender documents. Address, telephone, email, shop hours, a map link, and a final inquiry link provide other ways to proceed.
- **Observed.** The shared footer has a logo and service description followed by contact details, address, hours, and page links. The closing line contains copyright and service geography. Phone and email are actionable links.

[About](https://abmillwork.com/about-custom-millwork/) · [Careers](https://abmillwork.com/careers/) · [Contact](https://abmillwork.com/contact-us/)

## Browser measurements

Values are CSS pixels from Chromium at 1440 × 900 and 390 × 844. Dimensions rounded to whole pixels where appropriate. Positions and type sizes describe the sampled viewports.

| Element | Desktop at 1440 px | Mobile at 390 px |
| --- | --- | --- |
| Home hero | 1440 × 900. H1 box starts at x 68, y 385. | 390 × 776. H1 box starts at x 18, y 548. |
| Home H1 | 129.6 px / 106.3 px line height | 58.5 px / 51.5 px line height |
| Home introduction | 216 px vertical padding. Heading starts at x 502 and uses 108 px type. | 66 px vertical padding. Heading starts at x 18 and uses 48.75 px type. |
| Home featured-work section | 170 px vertical padding. A 1305 px outer grid uses 714 px and 561 px tracks with a 28.8 px gap. The narrower track contains smaller tiles. | 64 px vertical padding. One 354 px track with 14 px gaps. |
| Desktop inquiry button | Approximately 141 × 47 px on Home and 144 × 48 px on the sampled interior pages. 14 px type. | Main desktop button gives way to the expanded menu action. |
| Footer inner wrapper | 1328 px wide, starting at x 56 | 351 px wide, starting at x 20 |
| Portfolio H1 | 144 px / 118.1 px. Intro and first card use a 68 px outer gutter. | 85.8 px with a 20 px gutter. Cards stack. |
| Case-study H1 | 121 px / 101.6 px. Intro title begins at x 409. | 60.45 px with a 20 px gutter. The lead photo fills the viewport width below it. |
| Contact H1 | 115.2 px / 99.1 px. Intro title begins at x 450. | 62.4 px with a 20 px gutter. The inquiry section follows the introduction. |

**Measured typography.** The display and text styles request DM Sans, with system fallbacks. The hero accent requests italic Georgia at weight 400. The main hero headline uses weight 500. The uppercase hero label uses 10 px type at weight 700.

**Measured colors.** Hero and featured-work background `#101111`, light company and delivery sections `#F2EFE6`, dark statistics section `#17191B`, pale gallery section `#E7E2D6`, hero foreground `#FFFFFF`, hero accent `#FF5459`, and the desktop inquiry button `#EC2229`.

**Measured navigation.** The 390 px home menu button is 42 × 42 px, 13 px from the top. The corresponding button on the three interior routes is 44 × 44 px. At 1440 px the row of desktop navigation links is about 316 × 21 px, starting at y 32. The homepage uses the hamburger at 390 px and shows the desktop navigation at 800 px. Checks near 768 px differed between rendered geometry and role queries during viewport changes, so the exact switch point remains unverified.

## Springwood application

**Proposed.** Lead with Springwood’s cabinetry and architectural millwork photography, including room-wide views and detail crops that show joinery, finishes, and hardware. Follow the hero with a brief service statement, selected work, the design-to-installation process, and an inquiry prompt. Use an original oak, cream, and charcoal palette, a distinct typographic pairing, and verified Springwood project metadata. Ask homeowners and trade partners for the minimum information needed to start a project conversation. Use a simple, clearly labelled gallery and make the inquiry path available in both navigation and the footer.

## Verification limits

Touch swipe, complete keyboard coverage, reduced motion, and submission were outside this pass. Some portfolio image slots were still resolving in the first browser observation. The initial desktop view exposed a horizontal scrollbar, while the measured 1440 px desktop and 390 px mobile Chromium captures showed no excess document width.
