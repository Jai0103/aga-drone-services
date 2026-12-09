export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  intro: string;
  benefit: string;
  applications: { title: string; text: string }[];
  benefits: string[];
  deliverables: string[];
}
export const services: Service[] = [
  {
    slug: "aerial-photography",
    title: "Aerial Photography & Videography",
    shortTitle: "Aerial imagery",
    headline: "Capture more.\nSee beyond.",
    description:
      "Professional aerial photography and cinematic videography that bring projects, properties and spaces to life.",
    image: "images/aerial/architecture.webp",
    alt: "Illustrative aerial view of Singapore architecture",
    intro:
      "Show the scale. Tell the story. From a building’s architectural detail to its place in the city, an aerial perspective helps audiences understand what makes a space distinctive.",
    benefit: "Give your audience the complete picture.",
    applications: [
      {
        title: "Commercial aerial photography",
        text: "Wide perspectives and considered compositions for commercial properties and business communications.",
      },
      {
        title: "Corporate videography",
        text: "Purposeful aerial footage for corporate stories, promotional content and brand films.",
      },
      {
        title: "Real estate & architecture",
        text: "Show building form, surrounding amenities and the relationship between a property and its location.",
      },
      {
        title: "Construction & development showcases",
        text: "Document the scale and character of a development for presentations and project communications.",
      },
    ],
    benefits: [
      "Communicate scale and context clearly.",
      "Create a consistent visual library for your team.",
      "Support property presentations and corporate campaigns.",
      "Agree the creative direction and intended usage before filming.",
    ],
    deliverables: [
      "High-resolution aerial photographs",
      "Professional aerial video footage",
      "Edited promotional videos, where agreed",
      "Organised digital media files",
      "Custom visual content to the agreed brief",
    ],
  },
  {
    slug: "construction-monitoring",
    title: "Construction Project Progress Monitoring",
    shortTitle: "Construction monitoring",
    headline: "Every milestone.\nA better perspective.",
    description:
      "Consistent aerial documentation, clearer site visibility and visual records that support your project reporting.",
    image: "images/construction/site.webp",
    alt: "Illustrative aerial view of an active construction site",
    intro:
      "Keep the bigger picture in view. Repeat visits and agreed photography viewpoints create a visual record your project team can use to review progress and communicate with stakeholders.",
    benefit: "Make progress easier to see and share.",
    applications: [
      {
        title: "Periodic aerial photography",
        text: "Weekly or other agreed visits, subject to weather, site access and operational requirements.",
      },
      {
        title: "Consistent viewpoints",
        text: "Plan repeatable viewpoints to make comparisons between construction stages more useful.",
      },
      {
        title: "Milestone documentation",
        text: "Capture key stages with site overviews and selected details for your project records.",
      },
      {
        title: "Reporting & time-lapse",
        text: "Organised image sets, aerial footage and agreed progress time-lapse edits to support stakeholder updates.",
      },
    ],
    benefits: [
      "Improve visibility across a large site.",
      "Compare construction stages using consistent views.",
      "Support clearer stakeholder communication.",
      "Reduce reliance on manual photography in some difficult-to-access areas.",
    ],
    deliverables: [
      "High-resolution aerial photographs",
      "Progress comparison views",
      "Digital files organised by visit and location",
      "Aerial video footage, where agreed",
      "Construction progress time-lapse videos, where agreed",
    ],
  },
  {
    slug: "pest-monitoring",
    title: "Drone Pest Control Monitoring",
    shortTitle: "Pest monitoring support",
    headline: "Smarter monitoring.\nProactive prevention.",
    description:
      "Drone-assisted visual monitoring to help pest management teams review difficult-to-access areas and prioritise follow-up inspections.",
    image: "images/pest-monitoring/rooftop.webp",
    alt: "Illustrative commercial rooftop showing gutters and drainage areas",
    intro:
      "See the areas that are harder to reach. Aerial visual records can help facilities and pest management teams review rooftops, gutters and drainage features before deciding where an on-site inspection is needed.",
    benefit: "Turn a clearer view into a better inspection plan.",
    applications: [
      {
        title: "Rooftop monitoring",
        text: "Review roof surfaces and equipment areas that may be difficult to see safely from the ground.",
      },
      {
        title: "Potential stagnant water",
        text: "Record visible areas that may warrant closer inspection for water accumulation and possible breeding conditions.",
      },
      {
        title: "Gutters & drainage",
        text: "Photograph visible gutters, drainage channels and potential obstructions for professional follow-up.",
      },
      {
        title: "Periodic visual records",
        text: "Compare agreed locations over time and annotate potential areas of concern for your team.",
      },
    ],
    benefits: [
      "Improve visibility of difficult-to-access locations.",
      "Help prioritise follow-up physical inspections.",
      "Support proactive facilities and pest management.",
      "Maintain clearer visual documentation over time.",
    ],
    deliverables: [
      "High-resolution aerial photographs",
      "Annotated images of potential concerns",
      "Location references where available",
      "Periodic monitoring records",
      "Visual comparison documentation",
    ],
  },
];
export const approach = [
  {
    title: "Understand",
    text: "Discuss your site, the questions you need to answer and how the visual outputs will be used.",
  },
  {
    title: "Plan",
    text: "Define viewpoints, priority areas, access, visit frequency and the agreed capture and editing scope.",
  },
  {
    title: "Assess",
    text: "Review operational risks, airspace, site conditions and applicable permissions before the flight.",
  },
  {
    title: "Operate",
    text: "Coordinate with the site team and conduct the agreed capture when conditions and permissions allow.",
  },
  {
    title: "Deliver",
    text: "Select, process and organise the agreed files, with delivery notes and limitations where relevant.",
  },
];
