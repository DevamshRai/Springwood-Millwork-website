# Hallmark concept QA review

Reviewed the three standalone concepts in installed Chrome at 320, 390, 768 and 1440 CSS px. The browser found no horizontal overflow, visible navigation clipping, hero action overlap with slideshow controls, or failed images among the loaded assets. At 390 px, each menu opened from the keyboard, closed with Escape and restored focus. Selecting Services closed the menu and moved focus to the destination. In reduced motion, each concept used a zero-second slide transition and stayed paused after manual advancement.

| Concept | Feasibility and business fit |
| --- | --- |
| A · Millwork in proportion | The service list follows the hero, so visitors can quickly see all five confirmed services. Its full-width visual treatment fits the existing React hero, sections and inquiry action. Use the live portfolio empty state until Springwood photos are approved. |
| B · A place for everything | The introduction and built-in photo follow the hero, making the concept especially useful for residential work. Keep commercial millwork explicit in the introduction or project scope. The image-and-copy composition can use the existing responsive layout primitives. |
| C · Built around the way you work | The gallery follows the hero, so the design works best with approved project photography. Its commercial emphasis still leaves a place for residential kitchens. Verify the split hero crop and headline with the final photos before shipping. |

## Integration findings

- The standalone estimate actions use an absolute `http://127.0.0.1:5174/contact` URL. It works only when that local server is running. Use the app’s existing contact route helper when implementing a concept.
- The concept scripts temporarily pause rotation on hover and focus. Activating Play while focus or pointer remains in the hero therefore changes the label to Pause before any slide rotates. Reuse the existing React slideshow and verify the chosen interaction with keyboard and pointer.
- The page header sits inside the hero section, itself inside the main element. Use the app’s shared header outside main when integrating so the site banner and the main region stay distinct.
- The illustrative gallery photos have captions and the concept copy says project photos and details are pending. Preserve the live empty state until there are approved project records. If images are later published, write alt text for details the captions do not convey.

This review covers the standalone concept files. Firefox, WebKit, touch hardware, screen readers, automated contrast analysis over photographs and end-to-end estimate submission remain outside this run.
