# Homepage correction QA

The local demo at `http://127.0.0.1:5174/` passed all 12 Playwright checks in installed Chrome. The viewport and full-page captures use reduced motion and the first decoded slide, so the image and layout are comparable across widths.

| Viewport | Measured hero | Header height | H1 start, x and y | Evidence |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 1440 × 900 | 84 px | 68, 391 px | [Viewport](correction-1440x900-viewport.png) · [Full page](correction-1440x900-full.png) |
| 768 × 1024 | 768 × 942 | 68 px | 18, 580 px | [Viewport](correction-768x1024-viewport.png) · [Full page](correction-768x1024-full.png) |
| 390 × 844 | 390 × 776 | 68 px | 18, 458 px | [Viewport](correction-390x844-viewport.png) · [Full page](correction-390x844-full.png) · [Open menu](correction-390x844-menu.png) |

## Reference comparison

- At 1440 px, both sites place an overlaid header over a 900 px edge-to-edge hero and start the large heading at approximately x 68, y 390. Both use a white sans-serif headline, an italic red accent, and a compact red header action. Springwood also offers the estimate link in the hero and leaves its slideshow controls visible. [Desktop reference capture](../reference-screenshots/home-desktop.jpg)
- At 390 px, both heroes are 776 px high and start the heading at x 18. Springwood places its heading at y 458, compared with y 548 in the reference, leaving room below for the estimate action, demo image label, and carousel controls. The Springwood heading occupies two lines and the menu opens a cream panel with ruled links. [Mobile reference capture](../reference-screenshots/home-mobile.jpg) · [Reference menu](../reference-screenshots/home-mobile-menu.jpg)
- Springwood uses the reference sequence of photographic hero, light positioning section and dark projects section. The projects section displays the approval-pending empty state. Services, company, scope and process lead into the photographic estimate call to action and light footer. Demo photographs carry illustrative labels. [Reference audit](../reference-audit.md)

## Browser evidence

- The document fit all three capture widths and the additional 320 and 801 px checks. Desktop navigation was visible at 1440 and 801 px, and the mobile menu was visible at 768, 390 and 320 px. At 390 and 320 px, the estimate action ended 9.4 px above the slideshow controls.
- Images loaded and the checked flows showed no page or console errors. Chrome canceled a favicon request during one successful navigation. The test allows that specific cancellation and separately checks that the favicon returns HTTP 200 with an SVG content type.
- Each width had one main landmark and H1. The keyboard skip link moved focus to main. The hero estimate action opened `/contact`. At 390 px, Escape closed the mobile menu and restored trigger focus, and the menu estimate link worked by pointer.
- Desktop scrolling hid the header on downward movement and restored it with a light background on upward movement.
- The carousel loaded three distinct images and wrapped from slide three to slide one. Pause, Play, previous and next worked. Hover and keyboard focus paused rotation, and manual navigation left it paused. Reduced-motion mode started paused and still allowed manual navigation.

Reproduce with `node docs/qa/check-home-correction.mjs http://127.0.0.1:5174/` while the local demo is running. The script uses installed Chrome. Firefox, WebKit, touch hardware, and a screen-reader or complete WCAG audit were outside this run. The lead is separately verifying the normal production build.
