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

1. Before dispatch, the lead records scope, acceptance criteria, writable files, the base revision, and interfaces. Research agents may use the same workspace with distinct document paths. The current workspace has no Git history. Before parallel coding, the lead will establish a local baseline in Git and create one branch and worktree per implementation agent. If worktree setup is unavailable, serialize overlapping edits and continue independent review.
2. The lead publishes the shared interface before coding. Route and page assembly, CTA destinations, styling tokens, content fields, and the form component and payload are agreed before either agent depends on them. Each agent reports cross-boundary requests to the lead. Only the lead changes shared contracts, then informs affected agents before they resume dependent work.
3. Agents use the existing toolchain and lockfile. Dependency requests go to the lead, who evaluates the need and updates the manifest and lockfile in one place. No two agents install or modify dependencies in the same working directory.
4. Agents run focused checks in their own worktrees and report files, commands, results and limitations. The lead reviews each diff against its brief and integrates in order. Independent QA tests the combined production build, files reproducible issues, and verifies fixes. The lead runs the final build and acceptance checks and presents the review.

## Proposed next implementation round

Owner approval is required before this round starts. The lead first resolves any design or copy feedback and records the scope. Suggested scope is homepage refinement and a local estimate form on the planned Contact route.

| Sequence | Owner | Proposed deliverable |
| --- | --- | --- |
| 1 | Lead | Create the local Git baseline and worktrees. Set `/contact` as the proposed estimate destination. Agree on the named `EstimateForm` export, shared styles and the field contract below. |
| 2A | Frontend | Refine the homepage using the reviewed visual specification and copy. Own `app/routes/home.tsx` and assigned homepage components and content. Use the agreed CTA destination and preserve keyboard behavior and the honest portfolio empty state. |
| 2B | Forms | Build `EstimateForm` in `app/features/inquiry/` and the proposed static form blueprint in `public/estimate-form.html`. Verify validation, status feedback and retry with synthetic local data. |
| 3 | Lead | Register and pre-render Contact, compose the form into that route, and wire navigation. Keep the local test transport clearly distinguished from any live submission destination. |
| 4 | QA | Run the homepage acceptance matrix on the integrated build. Verify the estimate path and local form states, capture desktop and mobile evidence, and report anything pending. |

Proposed field contract uses form name `estimate`, required `name`, `email`, `municipality`, `projectType` and `details`, and optional `phone`. Forms owns the matching React and static HTML names, including the Netlify form identifier and honeypot. The lead and Forms will confirm the names, options and test transport before coding. The local integration can exercise sending, success, failure and retry. Live delivery, account connections and publishing require separate owner approval. Photos, public contact details, privacy wording and the actual inquiry workflow are still owner inputs.
