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
    introTitle: "Show the space.\nTell the whole story.",
    audience: "For property, development and corporate communications teams",
    summary:
      "Aerial imagery adds a sense of scale, location and connection that ground-level photography cannot always provide. We shape the capture around your audience, your channels and the story you need to tell.",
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
    introTitle: "A project record.\nWith the bigger picture.",
    audience: "For developers, contractors and project management teams",
    summary:
      "Periodic aerial capture creates a consistent visual record of a changing site. Agreed viewpoints and organised files help your team explain what has changed and locate the material it needs for the next update.",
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
    introTitle: "Reach the view.\nInform the next inspection.",
    audience: "For pest management and facilities professionals",
    summary:
      "Rooftops, gutters and drainage features can be difficult to review from ground level. Drone-assisted visual monitoring helps your team see selected areas, keep a record and decide where a closer inspection should be prioritised.",
    purpose:
      "Add an aerial observation layer to an existing pest management programme, with visible features documented for professional review and follow-up.",
    tags: ["Rooftop visibility", "Drainage review", "Annotated observations"],
    scope: [
      {
        title: "Target the areas of concern",
        text: "Define the roof zones, gutters, drainage features and access limitations with the site team. The capture plan focuses on visible features that may warrant further review.",
      },
      {
        title: "Record observations clearly",
        text: "Use selected images and agreed labels to identify example locations or potential concerns. Location references depend on available information and are not automatically survey-grade coordinates.",
      },
      {
        title: "Connect observations to action",
        text: "Hand over the visual record to the client’s pest management or facilities team. They decide whether a physical inspection, maintenance action or specialist assessment is necessary.",
      },
    ],
    preparation: [
      "Building address, site access and a facilities contact",
      "Known concern areas, roof plans or location references where available",
      "Previous visual records and the requested monitoring frequency",
      "The professional team responsible for reviewing and acting on observations",
    ],
    handover: [
      {
        name: "Area-by-area photo record",
        detail:
          "Selected photographs of the agreed roof and external monitoring areas.",
        type: "VISUAL RECORD",
      },
      {
        name: "Annotated observation images",
        detail:
          "Visible features or potential review areas highlighted for professional follow-up.",
        type: "ANNOTATIONS",
      },
      {
        name: "Periodic comparison set",
        detail:
          "Organised monitoring records to support review of visible changes over time.",
        type: "FOLLOW-UP",
      },
    ],
    boundary:
      "Aerial images cannot independently confirm mosquito breeding, diagnose an infestation or detect all pests. Concealed areas, small features and image resolution limit what can be seen. This service does not include pesticide spraying, pest treatment or elimination.",
    faqs: [
      {
        question: "Can a drone confirm mosquito breeding?",
        answer:
          "No. Images may show visible conditions that merit follow-up, such as potential water accumulation. Confirmation requires appropriate inspection and professional assessment. A photograph alone is not evidence that mosquitoes are breeding.",
      },
      {
        question: "Does this replace our pest control provider?",
        answer:
          "No. It supports pest management and facilities professionals with another source of visual information. Their inspections, interpretation, treatment decisions and follow-up responsibilities remain essential.",
      },
      {
        question: "Can you see inside gutters or covered areas?",
        answer:
          "Coverage depends on the viewing angle, obstructions, image detail and safe flight positions. Covered gutters, concealed drains and internal spaces may not be visible. Any unseen area requires another appropriate inspection method.",
      },
      {
        question: "Will every image be marked as a problem?",
        answer:
          "No. Annotation should distinguish a visible feature, a potential concern and a limitation. Labels identify areas for review; they should not turn an unconfirmed observation into a diagnosis or a verified defect.",
      },
    ],
  },
};
export const overviewFaqs: FAQ[] = [
  {
    question: "Which drone service is right for our project?",
    answer:
      "Start with the decision or communication you need to support. Choose aerial imagery for visual storytelling, construction monitoring for a repeatable project record, or pest monitoring support for selected hard-to-access external areas. We can help define a suitable scope from your site and intended outputs.",
  },
  {
    question: "What information should we include in an enquiry?",
    answer:
      "Share the site address, your objectives, preferred dates, access arrangements and intended deliverables. For repeat visits, include the proposed frequency. Do not send confidential client material through a public repository or prototype.",
  },
  {
    question: "Can an operation take place at any Singapore location?",
    answer:
      "No. Feasibility depends on the location, airspace, site risks, operating conditions and applicable permissions. Each operation requires its own assessment. Training organisation approval does not itself authorise every commercial flight.",
  },
  {
    question: "Are the photographs on this website actual AGA projects?",
    answer:
      "The scene images in this marketing prototype are AI-generated illustrations. They demonstrate the visual direction and proposed applications. They are not completed AGA operations, client projects or evidence of actual site conditions.",
  },
  {
    question: "How are scope, turnaround and pricing confirmed?",
    answer:
      "These are agreed after reviewing the location, capture needs, frequency, required editing and delivery format. This prototype does not publish fixed prices, guarantee turnaround times or confirm feasibility for a particular site.",
  },
];
