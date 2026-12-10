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
    shortTitle: "Aerial imaging",
    headline: "Exceptional Views.\nPowerful Visual Stories.",
    description:
      "Professional aerial photography and cinematic videography designed to showcase the scale, character and distinctive features of your properties, projects and business.",
    image: "images/aerial/architecture.webp",
    alt: "Illustrative Singapore waterfront architecture",
    intro:
      "Aerial imagery connects architecture and infrastructure to their surroundings. Each assignment is planned around the intended application, preferred viewpoints and agreed visual deliverables.",
    benefit: "Commercial imagery planned for your audience.",
    applications: [
      {
        title: "Commercial Property & Real Estate",
        text: "Present the scale, architecture, surroundings and location advantages of residential and commercial developments.",
      },
      {
        title: "Architecture & Infrastructure",
        text: "Show architectural forms, building features and infrastructure through carefully composed aerial views.",
      },
      {
        title: "Corporate Marketing",
        text: "Create imagery for corporate websites, brochures, promotional campaigns and brand communications.",
      },
      {
        title: "Construction & Development Showcases",
        text: "Document major milestones and completed developments for project communications.",
      },
      {
        title: "Corporate Video Production",
        text: "Capture aerial movement and establishing views that add scale and visual depth to a wider production.",
      },
    ],
    benefits: [
      "Show a property in its wider setting.",
      "Build an organised library for marketing and communications.",
      "Plan compositions for websites, presentations and campaigns.",
      "Agree image usage and editing before capture.",
    ],
    deliverables: [
      "Selected high-resolution aerial photographs",
      "Professionally organised image files",
      "Source footage or selected clips, as agreed",
      "Edited promotional video, where included",
      "Web and presentation versions, where agreed",
      "Project-specific viewing angles and compositions",
    ],
  },
  {
    slug: "construction-monitoring",
    title: "Construction Project Progress Monitoring",
    shortTitle: "Construction monitoring",
    headline: "Every Stage. Every Milestone.\nClearly Documented.",
    description:
      "Maintain a consistent aerial record of your construction project through scheduled drone photography, progress comparison imagery and professional visual documentation.",
    image: "images/construction/project/progress-2026-11.webp",
    alt: "Supplied aerial project photograph showing the main building exterior in November 2026",
    intro:
      "Scheduled aerial capture creates a visual record that supports project reporting, stakeholder communication and organised construction records.",
    benefit: "A consistent record from early works to handover.",
    applications: [
      {
        title: "Scheduled Aerial Photography",
        text: "Arrange recurring capture around the reporting cycle and construction programme.",
      },
      {
        title: "Consistent Capture Viewpoints",
        text: "Plan selected angles and positions for repeat capture where operationally feasible.",
      },
      {
        title: "Construction Milestone Documentation",
        text: "Record preparation, foundations, structural development, façade works, external works and completion.",
      },
      {
        title: "Project Overview Photography",
        text: "Complement ground photographs with agreed aerial overviews of the site and work areas.",
      },
      {
        title: "Progress Comparison Imagery",
        text: "Arrange images from different visits to communicate visible construction developments.",
      },
      {
        title: "Construction Progress Time-Lapse",
        text: "Compile selected imagery across multiple visits into a development sequence, where agreed.",
      },
      {
        title: "Stakeholder Reporting Support",
        text: "Supply organised content for management updates, project reports and client presentations.",
      },
    ],
    benefits: [
      "Review visible changes across agreed site areas.",
      "Maintain a record organised by visit and viewpoint.",
      "Communicate milestones to project stakeholders.",
      "Complement ground documentation with site-wide views.",
    ],
    deliverables: [
      "Selected high-resolution aerial photographs",
      "Agreed consistent-viewpoint photographs",
      "Monitoring-date and viewpoint references",
      "Organised digital image folders",
      "Progress comparison images",
      "Aerial video footage, where agreed",
      "Construction progress time-lapse, where agreed",
    ],
  },
  {
    slug: "pest-monitoring",
    title: "Drone Pest Control & Thermal Monitoring",
    shortTitle: "Thermal pest monitoring",
    headline: "See Beyond\nthe Visible.",
    description:
      "Drone-assisted thermal and visual inspections supporting the identification of potential rodent activity, water accumulation and environmental conditions associated with pest and vector management.",
    image:
      "images/pest-monitoring/thermal/thermal-night-rodent-monitoring.webp",
    alt: "Historical thermal inspection reference of a waste collection area with an original observation marker",
    intro:
      "Thermal and visible-light observations complement ground inspection programmes, extend monitoring coverage and support targeted follow-up.",
    benefit: "Direct ground teams towards observations that need review.",
    applications: [
      {
        title: "Rodent Activity Monitoring",
        text: "Night-time thermal observations across drainage, vegetation, vacant land, bin centres, waste collection areas and building perimeters.",
      },
      {
        title: "Potential Rodent Burrow Identification",
        text: "Identify potential locations for physical verification. Thermal cameras do not see underground or confirm an active burrow.",
      },
      {
        title: "Stagnant Water & Potential Breeding Conditions",
        text: "Review potential water accumulation in drainage, depressions, vacant land, construction areas, roofs and gutters. Images do not confirm larvae or mosquito breeding.",
      },
      {
        title: "Litter & Environmental Monitoring",
        text: "Record visible waste and environmental conditions for housekeeping, maintenance and specialist follow-up.",
      },
    ],
    benefits: [
      "Expanded coverage of selected outdoor and difficult-to-access areas.",
      "Night-time observation under suitable conditions.",
      "More targeted ground inspection planning.",
      "Structured imagery and observation records.",
      "Better coordination between municipal, facilities and pest teams.",
      "Support for recurring environmental monitoring.",
    ],
    deliverables: [
      "Thermal and visible-light inspection photographs",
      "Annotated observation images",
      "Thermogram observation summaries",
      "Agreed monitoring-area references",
      "Location-based records, where available",
      "Consolidated inspection reports",
      "Periodic monitoring comparisons",
      "Follow-up observation records, where agreed",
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
