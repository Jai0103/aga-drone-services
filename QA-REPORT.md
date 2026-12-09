# Premium redesign quality checks

Checked on 9 December 2026. This report covers the redesigned prototype and records performed checks rather than certifying every browser or device.

## Design and content

- Replaced the first prototype's visual layout with an independent editorial design: split cinematic heroes, oversized Manrope typography, ink-navy and ice-blue accents, an interactive service explorer, full-width photographic storytelling, sector applications and a redesigned footer and contact section.
- Retained the original AGA logo unchanged. No corporate website layout was copied.
- Expanded each service page with applications, capture planning, explicit scope, handover descriptions, preparation checklists, limitations and four service-specific FAQs. The overview adds five general FAQs.
- Added a sixth AI-generated illustration showing professional preparation. All scenes remain labelled as illustrations, not AGA projects or operations.
- Maintained the comparison slider, progress timeline, lightbox and clearly labelled static video poster.
- Removed the unused service-row component. Shared content is stored in services.ts and serviceDetails.ts.
- Formatted Vue, TypeScript, CSS and configuration source with Prettier for easier maintenance. Prettier is not a runtime or project dependency.

## Build and hosting

- Vue TypeScript checking and Vite production builds passed during the redesign.
- The existing genuine package-lock.json and compatible dependency pins are retained; the redesign adds no application dependencies.
- The earlier clean npm ci validation remains applicable to the unchanged dependency tree.
- Base path remains /aga-drone-services/ with hash routing and local image/font assets.
- Commit and pull-request events build only. Public deployment still requires a manual workflow run with the publish input selected on main.

## Browser checks performed

- All four redesigned pages rendered with their expected heading.
- All four pages were measured at 1920, 1440, 1280, 1024, 768, 390 and 320 CSS pixels. All 28 combinations had no horizontal page overflow.
- Desktop homepage hero, service explorer and service hero were visually inspected. Small-mobile service layouts and handover content were inspected.
- The service explorer changed image, content and service link on selection. Keyboard navigation changed the selected service.
- Native FAQ expansion displayed the correct answer.
- Mobile main navigation and its services submenu opened, navigated to the overview and closed after selection.
- The gallery opened, advanced with the right arrow key and closed with Escape.
- The comparison range accepted 65% and advanced to 66% with the keyboard.
- The construction timeline changed to Completion review and showed its matching panel.
- Section navigation marked only the selected section. Its scroll offset was checked below the fixed header and sticky section bar.
- Deep service-section links and reload were exercised. The router waits for the target element to mount before scrolling; missing target IDs return to the top instead of generating selector warnings.
- The header's Escape handler is limited to open navigation, preserving gallery focus behaviour.
- The production preview and primary local images/fonts returned successfully in the first prototype checks; the same asset paths remain in use.

## Limits and acceptance review

- Responsive measurements and selected visual inspections are not exhaustive approval of every section at every width.
- No full automated accessibility audit, screen-reader audit, physical-device test, cross-browser test or runtime reduced-motion emulation was performed. Native controls, keyboard operation, focus indicators and reduced-motion CSS are implemented.
- Current CAAS approval claims remain withheld pending independent verification. Training approval is not represented as permission for all commercial flights.
- No invented clients, testimonials, completed projects, prices or performance statistics are included.
- Pest monitoring remains a supporting visual service and does not claim diagnosis, confirmation of breeding or pest treatment.
- AGA should approve proposed service scope, actual equipment/personnel availability, deliverables and usage rights before corporate integration.
- The website remains a marketing-review prototype with noindex metadata. Public source or an approved public deployment is not private.
- A GitHub Actions result is checked separately after the commit. Public deployment is not part of this redesign request.
