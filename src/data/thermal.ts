const folder = "images/pest-monitoring/thermal/";
export const thermalExamples = [
  {
    title: "Night-time rodent monitoring",
    category: "Rodent Activity",
    image: folder + "thermal-night-rodent-monitoring.webp",
    text: "The historical report records a rodent-related thermal observation at a waste collection area. The original observation marker is retained.",
    follow:
      "Review the surrounding area and confirm the nature of the observation on the ground.",
  },
  {
    title: "Multiple thermal observations",
    category: "Rodent Activity",
    image: folder + "thermal-multiple-rodent-observations.webp",
    text: "Several observations were marked in the historical thermogram. A marked heat signature alone does not establish an active burrow.",
    follow:
      "Prioritise the marked areas for qualified inspection and document the verification outcome.",
  },
  {
    title: "Waste collection area",
    category: "Rodent Activity",
    image: folder + "thermal-visual-bin-centre.webp",
    text: "A genuine paired thermal and visible-light reference provides context for the marked observation near a waste collection area.",
    follow:
      "Inspect housekeeping, food sources and potential access routes; agree any treatment with the pest team.",
  },
  {
    title: "Drainage network",
    category: "Drainage",
    image: folder + "thermal-rodent-drainage.webp",
    text: "A source thermogram records a marked rodent-related observation near drainage infrastructure.",
    follow:
      "Check accessible drainage sections and nearby ground conditions. Covered sections may remain unseen.",
  },
  {
    title: "Vegetation and surrounding ground",
    category: "Vegetation",
    image: folder + "thermal-visual-vegetation.webp",
    text: "The historical paired reference shows an observation around vegetation and ground-level infrastructure.",
    follow:
      "Review the marked area and adjoining cover with the responsible ground team.",
  },
  {
    title: "Vacant land",
    category: "Vegetation",
    image: folder + "thermal-visual-vacant-land.webp",
    text: "Paired images from the historical report provide context for an observation across vacant land.",
    follow:
      "Verify the observation and assess surrounding environmental factors.",
  },
  {
    title: "Potential water accumulation",
    category: "Stagnant Water",
    image: folder + "thermal-visual-stagnant-water.webp",
    text: "The historical report associates this thermal and visible-light pair with water accumulation. The imagery does not confirm mosquito breeding.",
    follow:
      "Check water presence, drainage and possible breeding conditions through a suitable physical inspection.",
  },
  {
    title: "Construction drainage",
    category: "Stagnant Water",
    image: folder + "thermal-visual-construction-drain.webp",
    text: "The original four-panel reference records thermal and visible-light views of drainage at a construction area.",
    follow:
      "Review drainage condition and water accumulation with the site and vector management teams.",
  },
  {
    title: "Potential burrow reference",
    category: "Potential Burrows",
    image: folder + "thermal-potential-burrow.webp",
    text: "The source categorises this image as a burrow reference. It is an example for interpretation, not proof that every thermal feature is an active burrow.",
    follow:
      "Physically verify the suspected location. Thermal imaging cannot see underground.",
  },
  {
    title: "Environmental observation",
    category: "Environment",
    image: folder + "thermal-litter-observation.webp",
    text: "The source categorises this reference as litter. The limited image detail cannot independently identify material or waste type.",
    follow:
      "Use visible context and ground inspection to confirm housekeeping or maintenance needs.",
  },
];
export const monitoringWorkflow = [
  [
    "Monitoring Assessment",
    "Define the operational area, known pest concerns, inspection objectives and required frequency.",
  ],
  [
    "Flight & Coverage Planning",
    "Agree monitoring zones, equipment, capture requirements, site access and applicable permissions.",
  ],
  [
    "Thermal & Visual Inspection",
    "Capture the agreed areas during suitable daytime or night-time operating conditions.",
  ],
  [
    "Image Review & Observation Identification",
    "Review thermograms with visible context and record uncertainties or limitations.",
  ],
  [
    "Inspection Reporting",
    "Prepare agreed images, observation summaries, monitoring references and follow-up considerations.",
  ],
  [
    "Ground Follow-Up & Recurring Monitoring",
    "The qualified ground team verifies findings and manages treatment. Subsequent visits can review agreed areas.",
  ],
];
