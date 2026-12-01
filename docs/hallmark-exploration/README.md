# Springwood Millwork concept review

Choose a direction for the existing React homepage. The three custom studies share confirmed Springwood facts, a full-height photographic carousel, five services, an illustrative gallery study, about and process content, and an estimate link to the existing local Contact route. Gallery imagery is labelled illustrative. Approved Springwood photos and project details are pending. [Image credits](../demo-images/README.md)

| Direction | Desktop and mobile | Palette | Typography and signature | Estimated implementation |
| --- | --- | --- | --- | --- |
| A. Architectural Minimalism | [Interactive mockup](concept-a.html) · [Desktop](concept-a-home-desktop.png) · [Mobile](concept-a-home-phone.png) | `#F3F4EF` `#18231F` `#31584D` `#DDE4DC` `#F8FAFF` `#43544B` | Manrope recommended, with system sans in the mockup if unavailable. A broad reception crop, aligned edges, a simple service index, quiet gallery rails and a dark estimate panel. | 2–3 engineering days |
| B. Material and Craftsmanship | [Interactive mockup](concept-b.html) · [Desktop](concept-b-home-desktop.png) · [Mobile](concept-b-home-phone.png) | `#E8D5B8` `#2B1A12` `#744122` `#CFB38E` `#FFF8EB` `#554331` | Georgia with DM Sans. A close wood crop, an early company story, a warm service panel, a folio-style gallery and a concise brief prompt. | 3–4 engineering days |
| C. Contemporary Design Studio | [Interactive mockup](concept-c.html) · [Desktop](concept-c-home-desktop.png) · [Mobile](concept-c-home-phone.png) | `#E6EAF6` `#171A38` `#323E89` `#C8D3F4` `#F8FAFF` `#38416D` | Arial Black with DM Sans. A centre-height typographic composition, indigo field, early asymmetric gallery and a high-contrast estimate close. | 4–5 engineering days |

Estimates assume one approved direction, a content handoff, reuse of the current routes and Contact form, and one responsive review pass. They exclude photography production and deployment. The mockup estimate links use the local preview at port 5174.

## Recommended direction

Choose A as the starting point. Its service index gives visitors a useful next step while genuine projects are pending, and the calm grid works across commercial and residential photography. During implementation, use B’s close-up material photography as a supporting beat and refine the hero crop so it feels specific to Springwood. B depends more heavily on an approved photo set with both residential and commercial coverage. C offers the boldest composition and depends on strong approved work for its early gallery.

## Evidence

- [Prioritized homepage audit and baseline screenshots](audit.md)
- [Hallmark baseline results](hallmark-baseline.json)
- [Hallmark concept results](hallmark-concepts.json)
- [Independent design review](design-review.md)
- [Independent QA review](qa-review.md)

## Local Hallmark setup

Hallmark 2.0.0 lives at `.agents/skills/hallmark`. The Codex-only installer used project scope. Node 22 met Hallmark’s Node 18 minimum. Rendered checks used installed Chrome and `puppeteer-core` in the ignored `.tools/hallmark-browser` directory. The local optional Codex metadata was adjusted to match the loader’s schema. A Codex CLI smoke test discovered the skill and read the loaded instructions. The CLI’s separate nested shell launch failed, so this session ran the audited scripts directly. [Hallmark repository](https://github.com/Nutlope/hallmark)

The installation introduces local agent instructions and executable scripts. This review used the skill’s lint and capture scripts with local targets. The optional edit hook and external image-generation integration were outside the setup.
