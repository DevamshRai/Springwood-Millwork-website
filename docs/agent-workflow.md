# Springwood agent workflow

The lead coordinates scope, ownership, interfaces, review, integration and owner approvals. Existing requirements, design system, architecture and implementation plan govern all assignments. Project specialists use standalone TOML definitions in `.codex/agents/`. File boundaries below are instructions. Codex permissions inherit from the parent session. [Codex custom agents](https://developers.openai.com/codex/subagents)

| Role | Agency Agents methods adopted | Assigned ownership |
| --- | --- | --- |
| UI/UX Design, `ui_ux_design` | Review requirements first, specify design tokens and responsive component states, hand off measurements and interaction details. [UI Designer](https://github.com/msitarzewski/agency-agents/blob/main/design/design-ui-designer.md) · [UX Architect](https://github.com/msitarzewski/agency-agents/blob/main/design/design-ux-architect.md) | Reference evidence and assigned visual-spec documents. |
| Frontend Engineering, `frontend_engineering` | Build reusable typed components and use responsive, semantic, performance-conscious implementation with browser checks. [Frontend Developer](https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-frontend-developer.md) | Assigned page modules, presentation components and scoped styles. |
| Content Strategy, `content_strategy` | Define audience, page purpose and voice, then draft copy and metadata grounded in confirmed facts. [Content Creator](https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-content-creator.md) | Assigned copy drafts and records of owner inputs under `docs/`. |
| Forms and Integration, `forms_integration` | Specify field and transport contracts, validate inputs, and account for failures and retries. Adopt the reliability practices from [Backend Architect](https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-backend-architect.md) for the existing static site plan. | `app/features/inquiry/`, the assigned static form definition and focused form checks in that feature. |
| QA and Accessibility, `qa_accessibility` | Use deterministic browser checks and manual accessibility review. Report criteria, reproducible steps and evidence. [Accessibility Auditor](https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-accessibility-auditor.md) · [Test Automation Engineer](https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-test-automation-engineer.md) | Assigned integration tests and `docs/qa/` evidence. |

The lead owns project config, package manifests and lockfiles, shared routes, shell, design tokens, and cross-feature decisions. Profiles contributed workflow ideas. No Agency Agents files or installers are needed. Dark mode, marketing campaigns, backend infrastructure and unrelated tooling are outside the current site plan.

## Parallel work and integration

1. Before dispatch, the lead records scope, acceptance criteria, writable files, the base revision, and interfaces. Research agents may use the same workspace with distinct document paths. Create one branch and worktree per implementation agent. If worktree setup is unavailable, serialize overlapping edits and continue independent review.
2. The lead publishes the shared interface before coding. Route and page assembly, CTA destinations, styling tokens, content fields, and the form component and payload are agreed before either agent depends on them. Each agent reports cross-boundary requests to the lead. Only the lead changes shared contracts, then informs affected agents before they resume dependent work.
3. Agents use the existing toolchain and lockfile. Dependency requests go to the lead, who evaluates the need and updates the manifest and lockfile in one place. No two agents install or modify dependencies in the same working directory.
4. Agents run focused checks in their own worktrees and report files, commands, results and limitations. The lead reviews each diff against its brief and integrates in order. Independent QA tests the combined production build, files reproducible issues, and verifies fixes. The lead runs the final build and acceptance checks and presents the review.

## Approved local implementation round

The owner approved homepage refinement and a local estimate form on the Contact route. Research handoffs are the [homepage visual specification](homepage-visual-spec.md), [copy draft](homepage-service-copy.md), and [acceptance plan](qa/homepage-acceptance-plan.md). The coding branches are `phase2/frontend` and `phase2/forms`, checked out in `.worktrees/frontend` and `.worktrees/forms` from baseline `ca79e3a`.

| Sequence | Owner | Proposed deliverable |
| --- | --- | --- |
| 1 | Lead | Create the local Git baseline and worktrees. Set `/contact` as the proposed estimate destination. Agree on the named `EstimateForm` export, shared styles and the field contract below. |
| 2A | Frontend | Refine the homepage using the reviewed visual specification and copy. Own `app/routes/home.tsx` and assigned homepage components and content. Use the agreed CTA destination and preserve keyboard behavior and the honest portfolio empty state. |
| 2B | Forms | Build `EstimateForm` in `app/features/inquiry/`. Verify validation and status feedback with synthetic local data. |
| 3 | Lead | Register and pre-render Contact, compose the form into that route, and wire navigation. Show that the preview checks inputs locally. |
| 4 | QA | Run the homepage acceptance matrix on the integrated build. Verify the estimate path and local form states, capture desktop and mobile evidence, and report anything pending. |

The local form requires name, company (Homeowner is accepted), email, project name, project type and scope. Phone, project location and desired timeline/tender closing are optional. The prototype validates in the browser and keeps values in component state. The static form definition and delivery checks belong to a future integration round. Live delivery, account connections and publishing require separate owner approval. Photos, public contact details, privacy wording and the actual inquiry workflow are still owner inputs.

## Phase 3 ownership and integration

The owner authorized stabilizing the prototype and completing the missing routes on December 1, 2026. Lead owns Git, dependencies, routing, shared header/footer, project publication model, build/preview configuration and documentation integration. UI/UX owns docs/phase3-responsive-spec.md. Content owns docs/phase3-content.md. Frontend owns the six new route modules, interior-page.tsx and interior.css. QA owns check-phase3.mjs, updates to the existing browser runners, phase3-results.md and phase3 captures. No two agents edit the same files.

Independent design and content tasks ran as actual specialist children. Frontend implementation and QA test preparation also overlapped with separate writable paths. The shared workspace was used for this round because one frontend coder owned all new page files and the lead owned distinct integration files. Historical forms/frontend worktrees are preserved. The lead reviews and commits integrated changes on codex/phase3-structure. See docs/phase3-completion.md for actual child names, timing evidence, checks and remaining owner dependencies.

Navigation now links to real standalone routes. Header appearance and Contact current-page semantics are independent. The mobile disclosure closes when focus leaves it. The form field grid stacks through 800 px. Root noindex and the local form preview remain active until a separately approved release round.

## Phase 4 ownership record

Phase 4 authorizes local readiness improvements and synthetic tests only. Forms Integration owned app/features/inquiry and FORM-ACTIVATION.md; Frontend owned SEO helpers, metadata exports and the SEO report; Content owned its approval review; UI/UX owned VISUAL-REVIEW.md; QA owned phase4 browser runners and evidence. Lead integrated root, release gates, build/preview config, content clarity edits and documentation. After specialist handoff/freeze, Lead made the notice/button clarity refinements in form and Contact files; QA retested. No two agents were assigned concurrent writes to those files. This round used exclusive file ownership in the existing checkout on codex/phase4-readiness, not separate coding worktrees; it must not be described as worktree-isolated execution. Actual tasks and evidence are indexed in PHASE4-COMPLETION.md. Historical local-only transport planning above is superseded by the gated implementation; live receipt remains unverified.
