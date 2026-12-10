# Image asset register

Website Prototype – For Marketing Review. All scene photographs in this prototype are AI-generated illustrations, created with the built-in Imagegen tool and optimised to WebP. They are not actual AGA operations, client sites, completed projects or evidence of defects. The logo is the original corporate file, used unchanged for the requested AGA prototype. Marketing must approve all assets and their intended usage before corporate integration.

| Image filename | GitHub folder location | Website page | Purpose | Recommended resolution | Aspect ratio | AI image-generation prompt | Source or licensing status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| aga-logo.png | public/images/branding/ | All | Original AGA logo in header/footer | Original supplied resolution, 1659 × 367 | Original | Not applicable. Do not generate or redesign. | Downloaded unchanged from https://www.apolloglobalacademy.com/wp-content/uploads/2020/04/AGA_Logo-Transparent.png for this user-requested brand prototype. AGA brand asset; not licensed for unrelated reuse. |
| favicon.png | public/ | All | Original AGA site icon | Original 150 × 150 | 1:1 | Not applicable. | Original unchanged AGA icon: https://www.apolloglobalacademy.com/wp-content/uploads/2020/04/AGA-Icon-Blue-150x150.png |
| drone-hero.webp | public/images/home/ | Overview; aerial gallery | Cinematic drone hero | 2400 × 1350 preferred; prototype 1672 × 941 | 16:9 | Photorealistic cinematic enterprise quadcopter with landing gear and gimbal camera hovering on the right third above a Singapore commercial rooftop; distant central business district and Marina Bay; blue hour approaching sunset; navy and steel-blue tones, subtle warm lights; spacious dark sky on the left for white heading overlay; drone-height camera; physically plausible propellers and industrial equipment; no logos, text, watermark or people. Illustrative concept, not an actual operation. | AI-generated for this prototype; no third-party stock licence. Does not establish actual AGA equipment ownership or operations. |
| architecture.webp | public/images/aerial/ | Overview; aerial | Aerial hero, gallery and static video poster | 2400 × 1350 preferred; prototype 1672 × 941 | 16:9 | Photorealistic aerial editorial photograph of Singapore Marina Bay and modern commercial architecture in early morning; carefully composed building geometry; rich blue water; soft natural sunlight; realistic city detail; premium architectural photography; no text, logos or watermark. Illustrative concept, not a client project. | AI-generated illustration; architecture and geographic details are not documentary evidence. |
| site.webp | public/images/construction/ | Overview; construction; aerial gallery | Construction hero and earlier comparison stage | 2400 × 1350 preferred; prototype 1672 × 941 | 16:9 | Photorealistic oblique aerial photograph of a Singapore commercial construction site; two yellow tower cranes; mid-rise concrete frame with clearly visible rectangular footprint; neighbouring roads and tropical landscaping; bright overcast morning; realistic site details; premium corporate photography; no text, logos or watermark. Illustrative concept. | AI-generated illustration; fictional development, no client identity or project claim. |
| stage-later.webp | public/images/construction/ | Construction | Later comparison stage | Match site.webp exactly; prototype 1672 × 941 | 16:9 | Edit site.webp to a later stage. Preserve camera, building footprint, surrounding roads, trees, skyline, light and composition. Change only the main building: same height and form now finished in grey glass and metal façade, finished roof, no scaffolding, no blue netting, no tower cranes; neat forecourt. Photorealistic, no text or logos. Fictional illustrative comparison. | AI-generated edit of the previous illustration; not a measured progress comparison. |
| rooftop.webp | public/images/pest-monitoring/ | Overview; pest monitoring | Rooftop hero and sample annotation layout | 2400 × 1350 preferred; prototype 1672 × 941 | 16:9 | Photorealistic oblique aerial inspection photograph of a modern Singapore commercial rooftop; pale metal roof, air handling units, visible gutters and drainage channels, subtle small rainwater patch near a drain, surrounding tropical city buildings; crisp natural daylight; no insects, people, text, logos or watermark. Illustrative monitoring concept, not a diagnosis or completed project. | AI-generated illustration. Annotation labels are demonstration review areas, not real findings. |

| operator.webp | public/images/home/ | Overview | Professional preparation editorial image | 2400 × 1600 preferred; prototype 1536 × 1024 | 3:2 | Photorealistic professional drone operator seen from the side and rear, unbranded charcoal workwear and safety vest, focused on a controller in a planned Singapore rooftop work area; enterprise drone on a safe landing pad, distant glass architecture; natural morning light; cool steel-blue, navy and silver; composed rather than posed; no logos, text or watermarks. Illustrative concept, not a specific company operation. | AI-generated with built-in Imagegen for the redesign; not an actual AGA operator, operation or equipment record. |

## Replace images in the GitHub website

1. Open the repository's **Code** page and navigate to the folder in the table.
2. Choose **Add file → Upload files**.
3. Upload an approved replacement with the **exact same filename and extension**. File names are case-sensitive after deployment.
4. Choose **Commit changes**, describe the replacement and confirm the commit to `main`.
5. The automatic workflow checks the build but does not publish it. Run the manual publish workflow only after approval.

Replacing an illustration with an actual AGA image also requires reviewing its alt text and the visible illustration labels in the relevant Vue components. Keep the labels while any illustration remains. Never upload private client photographs without permission.

If an image is missing or fails to load, AssetImage.vue displays a local text fallback with the intended subject and an awaiting-upload message. The rest of the site remains functional.

The aerial gallery combines existing labelled illustrations with three distinct representative stock photographs. No video player is shown. The six-stage timeline uses six distinct inline SVG diagrams; the separate construction comparison retains its two illustrative images.

## Fonts

Inter and Manrope are served locally from `public/fonts/`. They were obtained from Fontsource's Google Fonts distribution on jsDelivr, using `https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/latin-wght-normal.woff2` and the corresponding Manrope URL. Their SIL Open Font License files are included alongside the fonts. No runtime third-party font or image requests are required.

## Verified corporate links and claims

Checked against the official AGA site on 9 December 2026: about, drone courses, news, blog, FAQ and contact routes in `src/data/company.ts`. The official homepage and contact page list `enquiry@apolloglobalacademy.com` and `+65 6661 0683`.

The homepage references `/drone-courses/`, but that route failed the request check; the prototype uses the verified `/aga-drone-courses/` route instead. The latter describes AGA's drone training and assessment background. This prototype deliberately omits current UATO/UABTO certification badges and approval claims pending independent verification of current CAAS listings. Training approval does not authorise all commercial flights.

## Approved historical thermal references

The owner approved anonymised public reuse on 10 December 2026. These photographs illustrate historical third-party reference material, not AGA projects, current site findings or equipment ownership. Only selected photograph regions are published; original reports, maps, contractor branding, site names and financial information are excluded. The detailed provenance inventory is retained privately outside this repository. Temperature palettes and observation markers are preserved. Lossless WebP conversion is used. Some original photographs are low resolution; enlargement adds no detail. Comparison pairs are separate captures and are not presented as pixel-aligned overlays.

| File | Dimensions | Caption / placement |
|---|---|---|
| `thermal-night-rodent-monitoring.webp` | 1751 × 1101 | Historical thermal reference: a highlighted observation at a waste collection area. Thermal hero / service navigation |
| `thermal-multiple-rodent-observations.webp` | 1487 × 991 | Historical thermal reference with several marked observations. Inspection gallery |
| `thermal-rodent-vegetation.webp` | 1495 × 1125 | Historical thermal observation across a grassed area adjoining drainage. Rodent application / gallery |
| `thermal-visual-bin-centre.webp` | 702 × 284 | Historical paired thermal and visible-light reference near a waste collection area. Gallery / reporting example |
| `thermal-rodent-bin-centre.webp` | 355 × 284 | Thermal view from the historical waste collection reference. Matched comparison |
| `visual-rodent-bin-centre.webp` | 347 × 284 | Visible-light view from the same historical reference panel. Matched comparison |
| `thermal-rodent-drainage.webp` | 650 × 515 | Historical thermal reference showing a marked observation near drainage. Gallery |
| `thermal-visual-vegetation.webp` | 724 × 284 | Historical paired reference around vegetation and ground-level infrastructure. Gallery |
| `thermal-visual-vacant-land.webp` | 708 × 298 | Historical paired reference across vacant land. Gallery |
| `thermal-visual-stagnant-water.webp` | 698 × 254 | Historical paired imagery associated with potential water accumulation. Water application / gallery |
| `thermal-stagnant-water.webp` | 349 × 254 | Thermal view from the historical water accumulation reference. Matched comparison |
| `visual-stagnant-water.webp` | 349 × 254 | Visible-light view from the same historical reference panel. Matched comparison |
| `thermal-visual-construction-drain.webp` | 584 × 469 | Historical thermal and visible-light reference of construction drainage. Gallery |
| `thermal-potential-burrow.webp` | 455 × 385 | Historical reference categorised as a potential burrow; ground verification is necessary. Burrow application / gallery |
| `thermal-litter-observation.webp` | 442 × 387 | Historical reference categorised as litter; this image alone cannot identify waste type. Environmental application / gallery |

All files above are in `public/images/pest-monitoring/thermal/`. No thermal findings have been generated or enhanced with AI.

## Representative stock photography

Pexels permits free use under https://www.pexels.com/license/ (checked for this release). These images are representative scenes and do not imply an AGA commission or endorsement. Local 480px and 960px variants are supplied for responsive loading.

| File in public/images/aerial/ | Photographer | Source |
|---|---|---|
| urban-landscape.webp | Ravish Maqsood | https://www.pexels.com/photo/aerial-view-of-city-buildings-11777909/ |
| infrastructure.webp | 博幸 中丸 | https://www.pexels.com/photo/benjamin-sheares-bridge-in-singapore-16805865/ |
| residential-architecture.webp | Alex Qian | https://www.pexels.com/photo/aerial-shot-of-buildings-2325876/ |

## Future original photography

Replace the six construction diagrams only with six approved photographs documenting the same site through preparation, foundations, structure, enclosure, external works and completion. Use consistent framing, direction and target footprint; minimum 1600px width preferred. Obtain publication permission and remove private site identifiers. Update all diagram/illustration labels when replacing assets. Approved original video footage is required before adding a showreel.

## Supplied construction photographs — current page update

The owner supplied these photographs and authorised their use on the construction progress website on 10 December 2026. They replace the fictional hero/comparison and stage diagrams in the current construction page. No specific contract, client relationship, completion certification or capture date beyond the supplied month is asserted. Existing unused illustrations remain archived assets.

| File under public/images/construction/project/ | Supplied source | Use |
|---|---|---|
| progress-2025-11.webp | 5-11-25.1.JPG | Structural progress / timeline / comparison |
| progress-2025-12.webp | 19-12-25.1.JPG | Roof framing / timeline / comparison / homepage industry panel |
| progress-2026-04.webp | 2026-04-29_3.JPG | Envelope and adjacent works / timeline / comparison |
| progress-2026-11.webp | 2026-11-24_1.JPG | Later exterior / hero / service panels / timeline / comparison |
| aga-field-operation.webp | prototype web.jpg | Field operation photograph |
| drone-launch-area.webp | Owner-supplied launch-mat photograph | Launch-area preparation photograph |
| planning-video-poster.webp | Frame from supplied AI-generated clip | Labelled native video poster |

Photo processing: orientation respected, original 4:3 ratio retained, WebP quality 85, 480px and 960px variants plus up to 1920px full version, metadata stripped. No generated detail, scene alterations or alignment warps. The 2025 filenames and embedded modification dates differ by two days; month labels avoid asserting unverified exact dates. April and November 2026 agree by month in both sources. The Drive folder was reviewed and contains further dated visits; its selected original download timed out. This release uses the six locally supplied photographs, not Drive thumbnails or screenshots.

`public/videos/construction-planning-illustration.mp4` derives from `person-tapping-tablet-orbit.mp4`: source 1440×1440, 6.04 seconds, silent H.264; web version 960×960, H.264, faststart, approximately 1.45 MB. Source AIGC metadata and visible watermark identify generated content. The on-page caption explicitly discloses this. It is separate from the real photographs and is not evidence of actual operations or software capability.

The previous future-photo specification is superseded for the current four-visit timeline. Additional stages should only be added when actual approved images document those stages.

## Draggable milestone comparison

Restored the draggable image reveal at the owner’s request. Date selectors choose the two supplied photographs; pointer capture supports dragging across the image and a native range input retains keyboard controls. Viewpoint differences remain disclosed. Images are not warped or presented as measured, survey-aligned records. This supersedes the side-by-side-only description above.
