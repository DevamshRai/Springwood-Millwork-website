# Phase 4 visual review

Date: December 1, 2026. Actual role: UI/UX Design. Ownership: this document only. This review preserves the selected Concept B and the existing Home/Contact composition. It does not authorize publishing, live accounts, photography procurement or a redesign.

## Evidence reviewed

Read current `AGENTS.md`, `docs/phase3-completion.md`, `docs/qa/phase3-results.md`, `docs/design-system.md`, the Phase 3 responsive handoff and current route/content/presentation source. Inspected `app/brand.css`, `app/routes/interior.css`, interior route modules, header/footer, Contact presentation and `app/features/inquiry/estimate-form.tsx` / `estimate-form.css`.

The following are **direct visual observations of existing QA captures**, not new captures or independently measured browser values:

- Services, Projects, About and Our Process: each `docs/qa/phase3/{services,projects,about,our-process}-390x844.png` and matching `-1440x900.png`.
- Contact: `docs/qa/phase3/contact-390x844.png` and `contact-320x844-text200-after.png`.
- Error recovery: `docs/qa/phase3/404-390x844.png`.
- Short-height menu focus: `docs/qa/phase3/services-menu-700x390.png`.

The Phase 3 QA report identifies these as production still-hero captures using Edge, with the map fixture replacing external map tiles. The 320px capture uses text enlargement, not native browser zoom. That capture was resized by the viewing tool; this review does not derive pixel measurements from its displayed size. QA's reported keyboard and contrast passes are supporting evidence, not a new UI/UX test run. No new screenshot files were written by this role.

## Findings

| ID / priority | Current observation and evidence | Bounded recommendation / owner |
| --- | --- | --- |
| V1 / medium usability refinement | The Company input's only explanation for homeowners is its placeholder. In the 390px Contact capture it is visible; in the 320px enlarged-text capture it truncates within the input. Source places “Homeowners can enter Homeowner” in `placeholder` only, so it also disappears as a value is entered. | Forms owner: add a persistent wrapping helper below the Company label/input, associate it with the control and retain it when errors appear. Keep the existing field contract unless the owner changes it. Check 320px text enlargement and 390px. No new business fact is needed. |
| V2 / low visual refinement | At 320px with text enlargement, the wordmark breaks “Springwood” before its final letter; the Contact H1 similarly breaks “estimate” before its final letter. The post-fix capture keeps Menu and controls reachable and has no evident horizontal overlap, but the isolated-letter endings make reading less smooth. | Lead presentation owner: optional narrow/enlarged-text type/measure adjustment while preserving text enlargement, wordmark, navigation reachability and body size. Do not remove wrapping merely to create overflow, and do not treat this cosmetic issue as a new release blocker. |

No other blocking visual inconsistency was identified in the inspected baseline captures. This statement covers those captured states only, not the Phase 4 form transport or interaction states.

## What is working in the baseline

**Visually observed:** Services has clear ruled rows, readable descriptions and a compact mobile stack; long service titles wrap without visible clipping at 390px. Its desktop title/body split aligns consistently. About uses the same hierarchy and supporting action band. Process gives the local-review notice a distinct warm-white block and maintains a coherent vertical sequence. No new photo is needed to make these pages legible.

**Visually observed:** Projects deliberately shows an honest empty section with usable Services and Estimate actions. It has no fake cards, count, loading treatment or invented photograph. Its desktop whitespace reads as deliberate editorial spacing. The 404 has concise recovery actions and the same shell. Do not fill either state with demo projects or imagery.

**Visually observed:** Cream page, walnut text/actions, warm-white secondary bands and sand footer are consistent across the inspected routes. Georgia headings and DM Sans body/control text match the selected direction. The use of pill actions, ruled rows and the shared wordmark provides continuity without requiring a new layout concept.

**Declared in source, not measured here:** `app/brand.css` provides cream #E8D5B8, walnut #2B1A12, accent #744122, sand #CFB38E and warm-white #FFF8EB, with Georgia/DM Sans tokens. Header/standalone actions declare comfortable target sizes, and Contact controls declare a 3.25rem minimum height. The Contact field grid switches at 801px. Font family appearance in a screenshot is consistent with these declarations but does not independently prove successful font loading.

**Reported by QA:** the short-viewport disclosure focus regression was fixed and final Phase 3 browser checks passed. The 700 × 390 capture directly shows the focused estimate menu row with a visible outline and a scrollable panel. A still screenshot cannot prove focus traversal, Escape behavior, announcements or touch operability.

## Content decisions separate from visual defects

- Phone/email availability, final public wording, privacy/access/retention wording and the actual inquiry destination require owner decisions. Existing “pending approval” text is honest local-review content; do not replace it with invented details.
- The Process notice accurately identifies draft inquiry-preparation prompts and the absence of an owner-confirmed detailed workflow. Remove or revise it only when approved wording exists.
- The portfolio can remain empty for local review. Public release with an empty portfolio is an owner decision. Approved project images and their rights/details remain pending; this review does not create a new-photo requirement for Phase 4.
- QA's blank Contact map rectangle is a fixture, not evidence of a broken live map. Verify the live map separately if that behavior enters the authorized acceptance scope.
- Production still-hero and illustrative photo-demo modes remain distinct. No demo photo appeared in the inspected interior-page captures. This is not a fresh artifact scan certifying the whole release bundle.

## Phase 4 form state handoff

At initial review the inspected form is still the Phase 3 local checker: the visible action is “Check estimate details” and success says nothing was sent or saved. Fresh Phase 4 form source/captures are pending. Do not infer a real delivery result from these baseline images.

For the forthcoming local integration, retain the existing field order and warm control treatment. Pending, success and failure must use plain outcome-specific language, remain visually distinct beyond colour, wrap within the form measure and remain visible at 320px/text enlargement. Preserve values for retry, prevent duplicate pending activation and retain a visible focus ring on the retry action. Associate persistent Company help and field errors without dropping either description. QA owns synthetic interaction tests and new captures; no real inquiry is part of this review.

Review each new state at 390 × 844 and 1440 × 900; inspect 320px text enlargement and 700 × 390 menu focus if shared shell/form sizing changes. The current 800/801px grid boundary should remain consistent. Transport, response status and assistive announcements require behavioral evidence in addition to screenshots.

## Limits and handoff

This is an independent visual/source review using QA-owned baseline captures. A fresh browser-tab attempt did not complete; no new browser-measurement or interaction pass is claimed. No app/configuration/asset files were edited, no install performed, no accounts connected and no additional agents started. Native zoom, screen readers, touch hardware, Firefox/WebKit, photo contrast and live-host behavior remain outside this review's evidence. UI/UX findings were sent to the lead with exact source/capture paths for assigned-owner triage.

## Final Phase 4 form review

Reviewed after the lead reported final form source ready, December 1, 2026. This section supersedes the earlier pending-state handoff. Read updated `estimate-form.tsx`, `estimate-form.css`, `app/routes/contact.tsx` and `app/config/release.ts`. Directly inspected these QA-owned images under `docs/qa/phase4/`:

- `fixture-pending-390.png`, `fixture-failure-390.png`, `fixture-retry-success-390.png`.
- `fixture-pending-1440.png`, `fixture-failure-1440.png`, `fixture-retry-success-1440.png`.
- `contact-local-success-375.png` and `contact-320x844-text200-after.png`.

The fixture images show synthetic staging-form scenarios without the page shell; their large sans “Synthetic form fixture” heading is test presentation, not a new product heading direction. The two Contact images show the actual page composition. Also read `fixture-pending-accessibility.txt` and `fixture-success-accessibility.txt` as QA-generated DOM accessibility evidence. These are fresh inspected artifacts for Phase 4, not a fresh browser run or measured pixel audit by this role.

**V1 resolved in inspected source/captures:** Company now has a persistent paragraph helper, retained after entry and associated through `aria-describedby`. The source combines helper and error IDs, so an error does not discard that association. The 320px enlarged-text Contact capture visibly wraps the full homeowner instruction below the input. V2 remains a low-priority narrow/enlarged-text typographic refinement; it is not evidence of new overflow.

**Visual observations:** all three fixture states preserve the cream/walnut/warm-white control treatment. At 390px the fields stack, long scope/notice text wraps, the failure explanation remains readable and the retry action is distinct. At 1440px the two-column grid aligns labels/inputs, the wide scope field remains clear and the outcome is placed immediately after the action area. Pending controls visibly dim while the status paragraph remains outside the dimmed fieldset. Pending and success use a ruled status treatment; failure uses explicit explanatory text and a “Try again” action, so outcome meaning does not depend on colour alone. No clipped message, overlapping control or blocking visual inconsistency was identified in these captures.

**Source/QA-artifact observations:** the pending fieldset is disabled and declares `aria-busy`; the status region is outside it, with polite/atomic live semantics. The success button is disabled until a field edit resets acceptance/status. Failure moves focus to its explanation and retains the input values. The QA accessibility snapshots show disabled controls during pending and a disabled submission button after acceptance. These declarations and snapshots support the intended behavior; they do not prove native screen-reader announcements or real endpoint delivery. The local Contact success explicitly says nothing was sent or saved. Staging fixture acceptance is simulated and is not verified receipt or notification delivery.

Two **optional, nonblocking refinements** remain for assigned owners:

| ID | Observation | Bounded recommendation |
| --- | --- | --- |
| V3 / low | Actual Contact repeats near-identical local-simulation notices in the outer `.estimate-preview` callout and inner `#estimate-notice`. Both appear before the fields in the 375px success capture; text enlargement makes the repeated preamble especially long. Source confirms both originate independently in `contact.tsx` and `estimate-form.tsx`. | Lead/forms owners may consolidate visible mode guidance while preserving a persistent accessible in-form notice and the clear synthetic-only boundary. This does not require changing the page composition or reducing body size. |
| V4 / low | In success captures the disabled submit button retains its ordinary action label and near-active visual styling. Source correctly prevents resubmission, but the visual reason it is disabled relies primarily on the adjacent success message. | Optional completed label or restrained disabled styling could make the state clearer. Preserve the outcome text and re-enable on edit; do not introduce an additional confirmation flow. |

The local Contact heading, changed description and project-document wording remain coherent with the confirmed scope. No new photography is required for these changes. The lead's Tailwind source-scan reduction was reported as an output-size change; this review did not independently compare compiled CSS or derive performance claims from it. Full regression results remain QA/lead evidence. No app changes, screenshots, installations, services or additional agents were created by this final review.

## Lead resolution after final review

V3 and V4 were addressed locally: duplicate outer mode guidance was removed, the persistent in-form notice retained, and success actions now use completed-state labels plus restrained disabled styling. QA's focused final-state checks and refreshed captures are the verification source. V2 remains an optional narrow/enlarged-text typographic refinement, not a demonstrated overflow defect. Native screen-reader behavior remains unverified.
