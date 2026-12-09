# Prototype quality checks

Checked on 9 December 2026. This records performed checks, not a certification or a claim that every browser/device has been tested.

## Build

- Successful clean `npm ci` in a fresh local directory using the supplied lockfile and Node.js 24.19.0.
- Successful `vue-tsc --noEmit` and Vite 8.4.2 production build.
- Compatible dependency pins: Vue 3.5.47, Vue Router 4.6.5, TypeScript 6.0.3, vue-tsc 3.4.1, Tailwind 4.3.5 and the maintained `@lucide/vue` package.
- TypeScript 7 was rejected during development because the installed Vue tooling requires TypeScript below 7. It is not used in the final project.
- Local asset files include original AGA branding, five optimised WebP illustrations and two locally hosted fonts with OFL licences.
- Production preview served successfully under `/aga-drone-services/`.

## Browser checks

- All four pages rendered with the expected heading in the production preview.
- Layout overflow checks on all four pages at 1920, 1440, 1280, 1024, 768, 390 and 320 CSS pixels: no horizontal page overflow in all 28 combinations.
- Desktop hero and service layout, small-mobile hero and mobile construction timeline were visually inspected.
- Desktop service dropdown opened and navigated to construction monitoring; Escape closed the menu.
- Mobile hamburger and service submenu opened; selecting the aerial page closed the menu.
- Gallery modal opened, advanced to the second image and closed successfully.
- Comparison range control updated its accessible value to 72% earlier-stage visibility.
- Construction timeline selected Building envelope and updated its panel.
- Overview section link navigated to `#/#services` and positioned the section about 110px below the viewport top.
- Back-to-top button was activated successfully.
- Unknown hash route rendered the custom not-found page and returned to the overview.
- Direct hash navigation and production page reload were exercised locally.
- A Vue transition warning found during development was addressed by adding a single element transition wrapper. The final production checks did not introduce new observed warnings; the browser log retained earlier development entries.

## Content and source checks

- Original AGA logo visually inspected and used unchanged.
- Corporate about, drone courses, news, blog, FAQ and contact routes returned HTTP 200 when checked. The official email and phone were found on the official contact page.
- Images and construction stages are labelled illustrative; the source register contains prompts and replacement instructions.
- No invented client names, testimonials, performance statistics, pricing or completed projects.
- Pest monitoring copy states its supporting role and excludes independent diagnosis and treatment.
- No current UATO/UABTO certification claims are published pending independent verification.
- No fake form submission or broken video player is included.
- `noindex` metadata and the marketing-review notice are included. Public access is explained in the README.
- Deployment is conditional on a manual run with `publish` selected on `main`. Automatic push and PR events build only.

## Remaining limits and owner review

- The site is not published as part of source preparation. A real GitHub Pages deployment and live-domain checks remain pending owner approval.
- GitHub Actions results should be reviewed separately after the source commit; this local report does not predict a remote workflow result.
- Responsive measurements and selected visual inspections are not exhaustive visual approval of every section at every width.
- No full automated accessibility audit, screen-reader audit, physical-device test, cross-browser test or runtime reduced-motion emulation was performed. Reduced-motion handling, focus indicators, native controls and keyboard behaviour are implemented in source; marketing should include these in acceptance review.
- Five illustrative scenes are reused in gallery, timeline and poster contexts. Actual AGA photography and video require approval and replacement before documentary use.
- AGA must confirm operational service scope, equipment availability, proposed deliverables and current regulatory details before corporate integration.
