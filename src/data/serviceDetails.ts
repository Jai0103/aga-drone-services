export interface FAQ {
  question: string;
  answer: string;
}
export interface ServiceDetail {
  introTitle: string;
  audience: string;
  summary: string;
  purpose: string;
  tags: string[];
  scope: { title: string; text: string }[];
  preparation: string[];
  handover: { name: string; detail: string; type: string }[];
  boundary: string;
  faqs: FAQ[];
}
export const details: Record<string, ServiceDetail> = {
  "aerial-photography": {
    introTitle: "Capture What Ground-Level\nPerspectives Cannot.",
    audience: "For property, development and corporate communications teams",
    summary:
      "Aerial imagery reveals the relationship between architecture, infrastructure and the surrounding environment. Our photography and videography support commercial marketing, property presentations and project documentation.",
    purpose:
      "Create a visual library with a clear role in your communications, from a development presentation to an architectural feature or corporate film.",
    tags: ["Aerial photography", "Cinematic footage", "Property showcases"],
    scope: [
      {
        title: "A considered creative brief",
        text: "Define the audience, campaign, key features and visual references. Agree the balance between contextual views, closer architectural details and movement before capture.",
      },
      {
        title: "Coverage that suits the site",
        text: "Review building orientation, surrounding activity, available take-off locations and the best practical viewpoints. The intended shot list remains subject to safe flight conditions and permissions.",
      },
      {
        title: "Content for your channels",
        text: "Discuss landscape and portrait crops, presentation use, web delivery and whether your editor needs source footage or an agreed finished edit. Availability depends on the capture plan and scope.",
      },
    ],
    preparation: [
      "Site address, building access and an authorised site contact",
      "Intended audience, publication channels and usage requirements",
      "Priority features, preferred views and visual references",
      "Required stills, footage, editing scope and target delivery date",
    ],
    handover: [
      {
        name: "Selected aerial photographs",
        detail:
          "An agreed selection of high-resolution stills, with web-ready versions where requested.",
        type: "STILLS",
      },
      {
        name: "Aerial footage collection",
        detail:
          "Selected video clips organised by viewpoint or scene for your production team.",
        type: "FOOTAGE",
      },
      {
        name: "Agreed promotional edit",
        detail:
          "A finished sequence only where editing, revisions, duration and any music rights are included in the brief.",
        type: "OPTIONAL EDIT",
      },
    ],
    boundary:
      "Shot lists, image resolution, capture formats, editing, usage rights and any third-party music or talent permissions must be agreed. Unrestricted access to every viewpoint or airspace cannot be promised.",
    faqs: [
      {
        question: "Can you photograph an occupied commercial property?",
        answer:
          "It may be possible, subject to site suitability, access arrangements, surrounding activity and applicable permissions. Planning should consider occupants, neighbouring properties, privacy and any restrictions on showing the site.",
      },
      {
        question: "Do we receive raw footage or a finished video?",
        answer:
          "Either can form part of the agreed brief. Source footage, selected clips, colour finishing, titles, music, revisions and the final edit are separate scope decisions. Confirm these before capture so your team receives the right material.",
      },
      {
        question: "Can the content work for social media and presentations?",
        answer:
          "Tell us which channels matter. We can plan framing and agree delivery crops or versions where practical. A single shot does not always suit every aspect ratio, so the channel requirements should be part of the creative brief.",
      },
      {
        question: "What happens if the weather affects filming?",
        answer:
          "Conditions are reviewed before and during the operation. Unsafe weather, poor visibility or other operational constraints may require a revised capture plan or rescheduling. Timing and any related commercial terms are agreed with the client.",
      },
    ],
  },
  "construction-monitoring": {
    introTitle: "A Complete Perspective of\nYour Project’s Development.",
    audience: "For developers, contractors and project management teams",
    summary:
      "Construction projects evolve continuously. Scheduled aerial views of agreed work areas help teams compare visible developments, communicate progress and maintain an organised project record.",
    purpose:
      "Support project communication with repeatable visual evidence, rather than an unstructured collection of photographs from different locations and dates.",
    tags: ["Repeat site visits", "Progress comparison", "Milestone records"],
    scope: [
      {
        title: "A repeatable capture plan",
        text: "Agree overview positions, priority work areas and naming conventions at the outset. Where access and airspace permit, revisit similar viewpoints to improve the usefulness of comparisons.",
      },
      {
        title: "A cadence that fits the project",
        text: "Discuss weekly, periodic or milestone-based visits. Weather, access restrictions, crane movements and changes to the site may affect flight timing or the ability to reproduce a view exactly.",
      },
      {
        title: "Records ready for reporting",
        text: "Organise images by visit and location, identify agreed viewpoints and define video or time-lapse requirements. Your project team remains responsible for engineering interpretation and formal reporting.",
      },
    ],
    preparation: [
      "Site location, current site layout and an authorised project contact",
      "Priority work areas, key milestones and proposed visit frequency",
      "Access, induction, site safety and coordination requirements",
      "Preferred reporting structure, comparison views and file naming",
    ],
    handover: [
      {
        name: "Visit-by-visit photo library",
        detail:
          "Aerial stills grouped by visit and agreed location or viewpoint.",
        type: "PHOTO RECORD",
      },
      {
        name: "Progress comparison views",
        detail:
          "Selected earlier and later views to help stakeholders review visible changes.",
        type: "COMPARISON",
      },
      {
        name: "Milestone video or time-lapse",
        detail:
          "Aerial footage or an edited progress sequence, when included in the service scope.",
        type: "OPTIONAL VIDEO",
      },
    ],
    boundary:
      "Visual progress documentation is not a land survey, dimensional measurement, engineering inspection, structural assessment or certification of work completed. These activities require their own agreed methods and qualified professionals.",
    faqs: [
      {
        question: "How often should a site be photographed?",
        answer:
          "The useful interval depends on the pace of construction and reporting needs. A fast-changing phase may benefit from more frequent visits; milestone-based capture may suit other projects. Frequency, access and outputs are agreed before the service starts.",
      },
      {
        question: "Can every visit reproduce exactly the same view?",
        answer:
          "We plan for consistent viewpoints where practical. Exact replication is not guaranteed: site changes, cranes, access, airspace and safety requirements may require a different position or flight path. Any limitation should be considered when interpreting comparisons.",
      },
      {
        question: "Can the images be included in stakeholder reports?",
        answer:
          "The deliverables can support project presentations and reporting within the agreed usage rights. We can discuss file organisation and image selection; your project team supplies the technical interpretation, progress percentages and formal conclusions.",
      },
      {
        question: "Does this include mapping or surveying?",
        answer:
          "The scope described here is visual documentation. Survey-grade measurements, orthomosaics, volumetric calculations and engineering conclusions are not included unless separately assessed and explicitly agreed with appropriately qualified personnel.",
      },
    ],
  },
  "pest-monitoring": {
    introTitle: "A More Informed Approach to\nPest and Vector Monitoring.",
    audience: "For pest, vector, municipal and facilities teams",
    summary:
      "Thermal cameras reveal differences in apparent surface temperature. Combined with visible-light context and professional review, these observations help teams prioritise ground inspection across extensive outdoor environments.",
    purpose:
      "Ground teams remain responsible for verification, treatment and specialist pest management.",
    tags: [
      "Night-time thermal inspection",
      "Environmental observations",
      "Targeted follow-up",
    ],
    scope: [
      {
        title: "Monitoring objective",
        text: "Define the area, known concerns, suitable operating period, capture requirements and agreed frequency.",
      },
      {
        title: "Operational feasibility",
        text: "Review access, airspace, equipment, weather, target visibility and necessary permissions. Night operations are subject to the applicable requirements.",
      },
      {
        title: "Interpretation and follow-up",
        text: "Review thermal signatures alongside visible context. Document observations and limitations for the qualified team; do not treat every warm feature as a pest.",
      },
    ],
    preparation: [
      "Project location and authorised site contact",
      "Required service and intended pest or environmental application",
      "Preferred schedule and monitoring frequency",
      "Required deliverables and follow-up arrangements",
    ],
    handover: [
      {
        name: "Thermal and visible-light records",
        detail:
          "Selected images with agreed monitoring references and original observation annotations where appropriate.",
        type: "IMAGERY",
      },
      {
        name: "Observation summaries",
        detail:
          "A structured record of the observation, uncertainty and recommended ground verification.",
        type: "REPORT",
      },
      {
        name: "Recurring monitoring comparison",
        detail:
          "Agreed records across visits and follow-up status supplied by the responsible team.",
        type: "FOLLOW-UP",
      },
    ],
    boundary:
      "Thermal monitoring complements conventional inspection. It does not confirm mosquito breeding, see underground or replace pest treatment. Weather, viewing distance, target visibility and sensor capability affect interpretation.",
    faqs: [
      {
        question: "Can thermal drones detect rodent activity at night?",
        answer:
          "Thermal imaging can highlight heat signatures associated with potential rodent activity under suitable conditions. Findings depend on visibility, the environment, sensor capability and professional interpretation.",
      },
      {
        question: "Can drones identify rodent burrows?",
        answer:
          "Inspections may help identify potential burrow locations or areas associated with activity. Physical inspection may be needed to confirm active burrows; thermal cameras do not see underground.",
      },
      {
        question: "Can drones identify stagnant water?",
        answer:
          "Thermal and visible-light imagery may assist in identifying potential water accumulation. Suitability depends on environmental and imaging conditions.",
      },
      {
        question: "Can thermal drones confirm mosquito breeding?",
        answer:
          "No. Aerial imagery can support the identification of potential breeding conditions, but confirmation requires appropriate inspection by qualified personnel.",
      },
      {
        question: "Can monitoring be conducted regularly?",
        answer:
          "Recurring monitoring can be arranged around the operational area, objectives, frequency and applicable aviation requirements.",
      },
      {
        question:
          "Does the service replace conventional pest control inspections?",
        answer:
          "No. Drone-assisted monitoring provides supplementary observations to support targeted ground inspection and existing pest management programmes.",
      },
      {
        question: "Do you provide pesticide spraying or pest treatment?",
        answer:
          "This service focuses on thermal and visual monitoring, observation documentation and inspection support. Pest treatment and pesticide application are not included.",
      },
      {
        question: "Are night-time drone operations subject to approval?",
        answer:
          "All operations are subject to applicable aviation requirements, feasibility, safety assessments and necessary approvals.",
      },
    ],
  },
};
export const overviewFaqs: FAQ[] = [
  {
    question: "Which drone service is right for our project?",
    answer:
      "Choose aerial imaging for commercial storytelling, construction monitoring for scheduled project records, or Drone Pest Control & Thermal Monitoring for supplementary thermal and visual observations. Discuss your location and intended outputs so the scope can be assessed.",
  },
  {
    question: "What information should we include in an enquiry?",
    answer:
      "Include the project location, required drone service, intended application, preferred schedule, monitoring frequency and required deliverables. Use the official AGA contact page to discuss your brief.",
  },
  {
    question: "Can an operation take place at any Singapore location?",
    answer:
      "No. Feasibility depends on the location, airspace, site risks, operating conditions and applicable permissions. Each operation requires its own assessment. Training organisation approval does not itself authorise every commercial flight.",
  },
  {
    question: "Are the photographs on this website actual AGA projects?",
    answer:
      "The construction page includes supplied project and field photographs. Other imagery includes credited representative photographs, labelled AI-generated illustrations and approved historical thermal inspection references. The planning video is an AI-generated illustration. Historical references demonstrate monitoring applications; they are not presented as AGA projects or current findings.",
  },
  {
    question: "How are scope, turnaround and pricing confirmed?",
    answer:
      "These are agreed after reviewing the location, capture needs, frequency, required editing and delivery format. This prototype does not publish fixed prices, guarantee turnaround times or confirm feasibility for a particular site.",
  },
];
