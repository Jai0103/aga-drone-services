# Apollo Global Academy — Drone Services

**Website Prototype – For Marketing Review**

Vue 3 Composition API, TypeScript, Vite, Tailwind CSS, Vue Router, Lucide Vue icons and GSAP/ScrollTrigger. Fully static, with local images and fonts; no backend, database, paid API or form submission service.

## Review the website

The repository contains four pages and a custom not-found view:

- `#/` — Drone Services Overview
- `#/aerial-photography` — Aerial Photography & Videography
- `#/construction-monitoring` — Construction Project Progress Monitoring
- `#/pest-monitoring` — Drone Pest Control & Thermal Monitoring

The GitHub Pages URL is **https://Jai0103.github.io/aga-drone-services/**. This URL is not proof that publication has happened. Hash routing keeps direct service links and refreshes compatible with GitHub Pages. An unknown hash route shows the custom not-found view; a server URL outside the repository path is handled by GitHub's own 404 page.

## Build checks and publication

Every commit to `main` and every pull request runs installation, TypeScript checking and a production build. It uploads a Pages artifact but **does not deploy**. There is no automatic publication on push.

After marketing approval, the owner can publish entirely through GitHub:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Open **Actions → Review build and manual Pages deployment**.
4. Click **Run workflow**, select `main`, and check **Publish this prototype publicly to GitHub Pages**.
5. Click the green **Run workflow** button.
6. Open the new run. Both `build` and `deploy` must succeed. A normal push should show `deploy` as skipped.
7. Find the published URL in the `deploy` job's environment link or **Settings → Pages**.

Leave the publish checkbox unchecked to run a manual build-only check. Publishing from branches other than `main` is blocked by the deployment condition. Workflow permissions are read-only for builds; Pages write and identity-token permissions are granted only to the manual deploy job. No personal access token is needed.

## Browser-only file management

- Create a file: **Code → Add file → Create new file**. Enter the entire path, for example `src/components/Navbar.vue`; GitHub creates the folders. Paste the complete contents, choose **Commit changes** and confirm.
- Edit: open a file, click the pencil button, make the change and commit it.
- Delete an incorrect file: open its menu, choose **Delete file**, inspect the target and confirm the commit.
- Return to the root: click **Code** or the repository name in the file breadcrumb.
- Images: open the correct `public/images/` folder, choose **Add file → Upload files**, upload the exact filenames from `ASSET-SOURCES.md` and commit. Reusing an exact filename replaces its visual without changing its reference in code.
- Commits are versioned. Open a file's **History** to inspect earlier contents if a change needs reversing.

## Editing content

`src/data/company.ts` holds verified corporate navigation and contact links. `src/data/services.ts` holds service summaries, applications and workflow copy. `src/data/serviceDetails.ts` holds expanded scope, handover descriptions, preparation checklists and FAQs. Shared components handle design and interactions. Each page is a separate view under `src/views/`.

`src/assets/styles/main.css` loads Tailwind and `premium.css`, `design-tokens.css`, `atelier.css` and the final `enhancement.css` overrides. The new design uses a split cinematic hero, restrained Manrope headings, Inter body text, ink navy `#080E17`, steel-blue surfaces, ice-blue accents `#B8CEFF`, white and cool grey. It is an independent design rather than a reproduction of the corporate website layout. The original logo is unchanged. Body text is at least 16px; smaller labels are secondary information. Menu breakpoints accommodate the full corporate navigation.

`vite.config.ts` sets `base: '/aga-drone-services/'`. Shared image URLs use `import.meta.env.BASE_URL`. CSS font paths are rewritten by Vite to the configured base. If the repository name changes, update `base` and the documentation before rebuilding.

## Accessibility and interactions

Native links and buttons, keyboard focus indicators, skip link, keyboard-operable service menu, Escape closure, native modal gallery with focus restoration, arrow-key image navigation, native range comparison control and keyboard tabs for construction milestones are implemented. The redesigned home page adds a keyboard-operable service explorer. Service pages include sticky section navigation, detailed handover previews, preparation checklists and native expandable FAQs. Anchor positions account for both the fixed header and section navigation. Animation respects `prefers-reduced-motion`. A supplied AI-generated planning clip is presented with native controls, no autoplay, and an explicit illustration label. Enquiry buttons open the official contact page; they do not pretend to submit data.

## Content status

All six scene images are **AI-generated illustrations**, not AGA operations, client sites or completed projects. See `ASSET-SOURCES.md` for prompts, file paths, replacement guidance and source records. No testimonials, clients, pricing, statistics or completed projects have been invented. Current regulatory approval claims are withheld pending verification. Proposed service scope and deliverables require AGA marketing/operations review before corporate integration.

Pest monitoring supports qualified pest and facilities professionals. It does not confirm breeding, diagnose infestation, detect all pests or provide treatment or pesticide spraying.

`noindex, nofollow, noarchive` metadata discourages search indexing. **It does not make this public repository or a published website private.** Do not commit confidential material, private client imagery, API keys, passwords or sensitive documents.

## Troubleshooting in GitHub

| Symptom | What to check |
| --- | --- |
| Workflow fails | Open **Actions**, select the failed run and expand the first red step. Copy its exact error message. |
| Missing dependencies / npm ci fails | Keep `package.json` and the genuinely generated `package-lock.json` in sync. Never hand-edit lockfile integrity values. |
| TypeScript error | The log identifies the file and line. Correct the reported source and commit; builds must pass before publication. |
| Blank page | Check the build result, `base` in Vite config and whether the site is being opened under `/aga-drone-services/`. Browser console errors can help. |
| Broken image | Check exact case and extension, the registered folder, and whether the file was committed. Use the `asset()` helper instead of hard-coded root image URLs. |
| Broken service link or refresh | Use hash routes such as `#/construction-monitoring`; do not substitute server paths. |
| Not-found view | Check the hash route spelling. An unknown route intentionally displays the custom view. |
| Deploy skipped | Expected for pushes, pull requests and manual runs with the publish checkbox unchecked. |
| Pages deploy fails | Verify **Settings → Pages → GitHub Actions**, the `main` branch, repository Actions policy and Pages availability for the account. |
| Old content | Confirm the intended commit was deployed successfully, then refresh the browser. |

If a problem occurs, provide the exact error or a screenshot of the failed step. No local development software is required for these corrections.

## Optional developer commands

For a developer environment only: Node.js 24, `npm ci`, `npm run dev`, `npm run build`, `npm run preview`. The repository owner does not need to run these locally. The lockfile pins the tested dependency tree. TypeScript 6.0.3 is selected because the installed Vue language tooling requires TypeScript below 7; Lucide uses the maintained `@lucide/vue` package.

## Marketing review checklist

- Approve proposed service scope, deliverables and enquiry wording.
- Replace illustrations with approved photographs where available and update illustration labels accurately.
- Provide approved video footage before enabling a real video player.
- Independently verify current CAAS approval details before adding certification claims.
- Review corporate links and official contact details.
- Review layout, keyboard navigation and mobile presentation.
- Approve public publication separately from source-code creation.

See `QA-REPORT.md` for checks actually performed and remaining limitations.

## Thermal enhancement — December 2026

Four revised pages include an expanded aerial gallery, four dated construction project photographs, recurring capture options, a thermal reference gallery with filtering and enlargement, genuine thermal/visible-light pairs and an illustrative report record. Selected anonymised historical photographs were approved for public reuse by the owner. They are not AGA project examples. Original reports, site identifiers, financial figures and private source inventories are excluded. See ASSET-SOURCES.md and QA-REPORT.md.

## Supplied construction media update — 10 December 2026

The construction page now uses six owner-supplied photographs: four dated progress views and two field-operation views. A four-visit timeline replaces the six schematic stages. A pair of date selectors replaces the fictional comparison slider because the real viewpoints vary. A native enlargement dialog supports Escape, arrow navigation and focus restoration. New construction photography is also used in the service navigation and homepage construction panels. Images retain their original aspect ratio, with responsive 480/960/full-size WebP versions and stripped metadata.

The six-second supplied planning clip is AI-generated (source metadata and visible watermark), labelled accordingly, and encoded as a 1.45 MB MP4. It loads on demand and does not autoplay. It is not presented as actual project footage.

## Draggable milestone comparison

Restored the draggable image reveal at the owner’s request. Date selectors choose the two supplied photographs; pointer capture supports dragging across the image and a native range input retains keyboard controls. Viewpoint differences remain disclosed. Images are not warped or presented as measured, survey-aligned records. This supersedes the side-by-side-only description above.
