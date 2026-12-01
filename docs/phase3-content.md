# Phase 3 content draft

Drafted December 1, 2026 by the Content Strategy agent. Assigned ownership: this file only. Phase 3 local website structure completion is authorized by the lead's task handoff; publication and live inquiry delivery remain separate approvals. The implementer owns application copy changes.

## Basis and audience

Reviewed `AGENTS.md`, requirements, architecture, design system, implementation plan, agent workflow and all four reports in `docs/audits/`. The audit identifies Concept B as the selected visual direction, while final public content and imagery remain unapproved. Copy below uses a restrained editorial tone, clear service names and one consistent action.

Audience: GTA homeowners considering cabinetry or a kitchen project, and commercial prospects considering architectural millwork or a reception desk or counter. Visitors need to understand the available service categories, location and estimate path without relying on a portfolio that has no approved records.

Confirmed facts supplied in the assignment: Springwood Millwork; Toronto, Ontario; service across the Greater Toronto Area; manufacturing and installation of custom cabinetry and architectural millwork; residential kitchens; reception desks and counters. These facts support the proposed public copy below. Wording itself remains a draft for review.

## Proposed public copy

### Services — `/services`

Eyebrow: Services

H1: Custom cabinetry. Architectural millwork.

Introduction: Springwood Millwork manufactures and installs custom cabinetry and architectural millwork in the Greater Toronto Area. From residential kitchens to reception desks and counters, explore the services for your space.

#### Custom cabinetry

Custom cabinetry, manufactured and installed for your space.

#### Architectural millwork

Architectural millwork for interiors, with manufacturing and installation by Springwood Millwork.

#### Installation

Installation of custom cabinetry and architectural millwork across the Greater Toronto Area.

#### Residential kitchens

Custom cabinetry for residential kitchens, from manufacturing to installation.

#### Reception desks and counters

Custom reception desks and counters for commercial interiors.

Closing heading: Tell us about your space.

Closing text: Share your project type, location and the cabinetry or millwork you have in mind.

Primary link: Request an estimate → `/contact`

### About — `/about`

Eyebrow: About Springwood

H1: Millwork in Toronto. For spaces across the GTA.

Introduction: Springwood Millwork is based in Toronto, Ontario, serving the Greater Toronto Area with custom cabinetry and architectural millwork.

Section heading: Manufacturing and installation.

Body: Our work includes residential kitchen cabinetry, architectural millwork, reception desks and counters. We manufacture and install cabinetry and millwork for these spaces.

Closing heading: What are you planning?

Closing text: Tell us where your project is and what you need.

Primary link: Request an estimate → `/contact`

Secondary link: Explore our services → `/services`

### Our Process — `/our-process`

Eyebrow: Our process

H1: Start with your space.

Introduction: Springwood Millwork manufactures and installs custom cabinetry and architectural millwork. To start an estimate inquiry, describe the space and the work you have in mind.

Section heading: Before you inquire.

Implementer note, not public copy: These are visitor preparation prompts, not a promised sequence of business services. Render them without numbered production stages or delivery dates.

#### Describe the space

Tell us the project type and location, whether it is a residential kitchen, a reception area or another space requiring cabinetry or millwork.

#### Outline the work

Describe the cabinetry or millwork you need. Include the project name and scope so your inquiry has a clear starting point.

#### Share the timing you have in mind

If you know your desired timeline or tender closing date, include it with your inquiry.

Closing heading: Put your project into words.

Closing text: Use the estimate form to describe your space and scope.

Primary link: Request an estimate → `/contact`

Implementer note, not public copy: Detailed consultation, design, measuring, estimating, approvals, manufacturing scheduling and installation stages are unknown. Do not present these preparation prompts as an owner-confirmed end-to-end process. The local Contact form must retain its truthful preview status; this CTA does not authorize live delivery or imply that an inquiry has been sent.

### Projects — `/projects`

Eyebrow: Projects

H1: A closer look at the work.

Introduction: Explore Springwood Millwork's custom cabinetry and architectural millwork when project photographs and details are available.

Empty-state heading: No projects published yet.

Empty-state text: Project photographs and details are not available here yet. Explore our services or tell us about the work you have in mind.

Primary link: Explore our services → `/services`

Secondary link: Request an estimate → `/contact`

Implementer note, not public copy: Use the empty state while the approved collection is empty. Do not include illustrative images, synthetic records, invented titles or a promise that projects are coming soon. An empty portfolio release still needs owner approval.

### Unavailable project — `/projects/:slug`

Eyebrow: Project unavailable

H1: This project isn't available.

Body: We couldn't find a published project at this address. Browse the projects page or explore our services.

Primary link: View projects → `/projects`

Secondary link: Explore our services → `/services`

Implementer note, not public copy: Use for unknown or unpublished slugs without exposing unpublished titles, images or record contents. Do not invent project detail content to fill the template.

### General 404

Eyebrow: Page not found

H1: We couldn't find that page.

Body: The address may be incorrect, or the page may no longer be available. Return home or explore our services.

Primary link: Back to home → `/`

Secondary link: Explore our services → `/services`

## Metadata recommendations

Six new page types are Services, Projects, Project Detail, About, Our Process and 404. Contact already exists and is outside this assignment. Metadata is proposed copy, not evidence of indexing or launch authorization.

| Page type | Title | Description |
| --- | --- | --- |
| Services | Cabinetry & Millwork Services in the GTA \| Springwood Millwork | Explore custom cabinetry, architectural millwork, installation, residential kitchens, and reception desks and counters from Springwood Millwork in the GTA. |
| Projects | Projects \| Springwood Millwork | Browse available project information from Springwood Millwork, a Toronto business manufacturing and installing custom cabinetry and architectural millwork. |
| Project Detail, published only | [Approved project title] \| Springwood Millwork | [Write an original summary using only the approved project scope and details. Do not publish this placeholder.] |
| About | About Springwood Millwork \| Toronto & GTA | Springwood Millwork is based in Toronto, Ontario, serving the Greater Toronto Area with custom cabinetry and architectural millwork manufacturing and installation. |
| Our Process | Starting Your Project \| Springwood Millwork | Prepare an estimate inquiry for cabinetry or architectural millwork. Describe your space, project location, scope and desired timing. |
| 404 | Page Not Found \| Springwood Millwork | This page is unavailable. Return to Springwood Millwork's homepage or explore custom cabinetry and architectural millwork services in the Greater Toronto Area. |

For an unavailable project, use title `Project Unavailable | Springwood Millwork` and description `This project is unavailable. Browse published projects or explore Springwood Millwork's cabinetry and architectural millwork services.` A published detail page needs approved project data before its metadata can be completed. Keep unavailable pages excluded from indexing and the sitemap; the lead owns status handling and all indexing configuration. Retain local/staging noindex until release is authorized.

## Owner inputs and approval dependencies — not public copy

- Confirm final wording for the five service categories, service boundaries and which project types are accepted. No design service, materials, finishing methods or technical capabilities are assumed here.
- Confirm the actual customer journey and responsibilities before expanding Our Process beyond inquiry preparation. Response times, quoting terms, site visits, approvals, schedules, warranties and delivery commitments remain unknown.
- Supply an approved company introduction if a fuller About page is wanted. Business history, people, experience, credentials and facility ownership are unknown and omitted.
- Approve genuine project photographs, publication rights, titles or anonymized labels, scope and descriptions before any portfolio entry or detail metadata is published. Otherwise approve the empty portfolio treatment for release.
- Review the proposed public copy and metadata before publication. Public contact information, privacy text, inquiry recipient, delivery setup, domain and launch authorization remain with the lead/owner and outside this content assignment.

## Handoff and verification

Deliverable: `docs/phase3-content.md` only. Actual role run: Content Strategy. No application files or external services changed. The draft was reviewed against the supplied fact set, five service categories, requested page states and six metadata page types. Application rendering, links, SEO output, accessibility and hosted HTTP statuses require implementer/QA checks; this document does not establish those results.
