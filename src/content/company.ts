/**
 * Company content for GSR TerraCore Infra.
 * Every fact here was read from the supplied profile images (extras/original-profile-images/profile-XX.jpg)
 * or given directly by the client (confirmed phone numbers and e-mail addresses). See SOURCE-EXTRACTION.md
 * for per-image provenance. THIS FILE IS THE SINGLE SOURCE OF TRUTH FOR CONTACT DETAILS.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://terracoreinfra.com").replace(/\/$/, "");
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/GSR";

/** Prefix a /public path with the deployment base path (needed on GitHub Pages project sites). */
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const company = {
  name: "GSR TerraCore Infra",
  shortName: "TerraCore Infra",
  tagline: "Building Foundations, Empowering Growth.",
  description:
    "GSR TerraCore Infra is a Faridabad-based provider of road and building construction, skilled manpower supply, security guard services, real estate and plot development, timber and logging operations, and liaisoning services.",
  founder: {
    name: "Gurudev Singh Rawat",
    title: "Founder & Director",
    statement: "I am Gurudev Singh Rawat, working in this industry since 2009.", // founder's letter (profile-15)
  },
  inIndustrySince: 2009, // "working in this industry since 2009" — founder's letter (profile-15)
  address: {
    street: "Plot No. 151, Sector 58",
    city: "Faridabad",
    region: "Haryana",
    postalCode: "121004",
    country: "IN",
    oneLine: "Plot No. 151, Sector 58, Faridabad, Haryana 121004",
  },
  email: { primary: "info@terracoreinfra.com", secondary: "gsrterracore@gmail.com" },
  /** Both numbers confirmed by the client (latest supplied information). */
  phones: [
    { display: "+91 93551 71636", tel: "+919355171636" },
    { display: "+91 95824 82748", tel: "+919582482748" },
  ],
  statesServed: ["Haryana", "Punjab", "Rajasthan", "Gujarat", "Uttarakhand", "Uttar Pradesh"], // profile-16
  values: ["Safety", "Quality", "Reliability", "Timely Delivery", "Transparency", "Professionalism"],
  commitments: [
    "Delivering projects with integrity, quality, and on-time execution",
    "Empowering growth through skilled workforce and sustainable practices",
    "Building trust with clients through transparency and professionalism",
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Projects" },
  { href: "/capabilities/", label: "Capabilities" },
  { href: "/company-profile/", label: "Company Profile" },
  { href: "/contact/", label: "Contact" },
];

export type Service = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  image: string;
  imageAlt: string;
  groups: { heading: string; items: string[] }[];
  highlights?: string[];
};

export const services: Service[] = [
  {
    id: "construction",
    title: "Road, Building & Civil Construction",
    kicker: "Construction",
    summary:
      "Road and building construction, civil and government contracting – from GSB and bitumen road layers to RCC drains, culverts, bridge structures and high-rise building work.",
    image: "volvo-roller-hill-road",
    imageAlt: "Volvo road roller compacting a hill road",
    groups: [
      { heading: "Scope of work", items: ["Road Construction", "Building Construction", "Civil Work", "Government Work", "Site Work & Excavation"] },
      { heading: "Road work", items: ["GSB", "WMM", "Bitumen", "Asphalt", "RCC Drain", "RE Wall", "Road Artworks", "Earth Work", "Piling"] },
      { heading: "Highway & bridge work", items: ["Highway Kerb / Kerb Casting", "PQC Road", "Bridge Structure", "Culvert", "Drain"] },
      { heading: "Building & civil work", items: ["Raft Foundation", "High-Rise Building", "Steel (Sariya) cutting, bending & fixing", "Shuttering", "Concrete", "Plaster & Tile Work", "Basement Raft, Boom Pump, Slab Concrete"] },
      { heading: "RMC & earth work", items: ["RMC Plant", "Crusher Plant", "Earth Work"] },
    ],
  },
  {
    id: "manpower",
    title: "Manpower Supply",
    kicker: "Manpower",
    summary:
      "Trained and verified skilled, semi-skilled and unskilled workforce for construction sites, factories, warehouses and companies – on a daily or monthly basis.",
    image: "operator-helper-team",
    imageAlt: "Operator and helper team on site",
    groups: [
      { heading: "Operators", items: ["JCB", "Excavator", "Transit Mixer", "Crane", "Roller", "Boom Pump", "CNC Operator", "Production Operator", "Machine Operator"] },
      { heading: "Helpers", items: ["Steel", "Shuttering", "Concrete", "Loading & Unloading", "Packing", "Material Shifting", "Cleaning", "Site Cleaning"] },
      { heading: "Also available", items: ["Drivers", "Supervisors", "Security Guards", "Skilled Workers", "Semi-Skilled Workers", "Unskilled Workers"] },
    ],
    highlights: ["Daily / Monthly basis", "Day & night shift available", "Aadhar verified, experienced, disciplined", "Safety first", "On-time execution"],
  },
  {
    id: "security",
    title: "Security Guard Services — TerraGuard",
    kicker: "Security",
    summary:
      "Trained, uniformed and background-verified security personnel for industrial, building, society and site security – with daily reporting and quick replacement.",
    image: "manpower-security-guard",
    imageAlt: "Security guard at a factory gate",
    groups: [
      { heading: "Security for", items: ["Manufacturing Companies", "Hospitals", "Hotels", "Construction Sites"] },
      { heading: "What we guard", items: ["Industrial Security", "Building & Society Security", "24x7 Guarding", "Gate & Entry Control", "CCTV Monitoring Support", "Night Patrolling"] },
      { heading: "Why TerraGuard", items: ["Background Verified", "Uniformed & Disciplined", "Quick Replacement", "Daily Reporting", "Trained Ex-Army & Civil Security Professionals", "Reliable 24/7 Support & Supervision"] },
    ],
    highlights: ["24×7 guarding", "Quick replacement", "Daily reporting"],
  },
  {
    id: "real-estate",
    title: "Real Estate & Plot Development",
    kicker: "Real Estate",
    summary:
      "Residential and commercial plots across Faridabad and Haryana, building construction and development, land acquisition and investment advisory, and buying, selling and leasing support.",
    image: "high-rise-building-work",
    imageAlt: "High-rise building under construction",
    groups: [
      { heading: "We deal in", items: ["Ready Buildings – fully constructed commercial & residential, ready-to-move", "Commercial Plots – offices, retail & business, investment-ready", "Residential Property – apartments, villas, residential plots, gated communities & townships"] },
      { heading: "Our process", items: ["Site Visit – on-site visit and property inspection", "Clear Documentation – transparent paperwork & legal checks", "Fair Deal – fair pricing & best market value", "Registration Support – end-to-end registration assistance"] },
    ],
    highlights: ["Trusted dealing", "Clear documentation", "Fair price"],
  },
  {
    id: "logging",
    title: "Timber & Logging Operations",
    kicker: "Logging",
    summary: "Timber supply for construction and furniture, sustainably sourced wood products, and reliable logistics and timber transport.",
    image: "timber-logging",
    imageAlt: "Timber logs stacked at a logging site with forestry machinery in the background.",
    groups: [
      { heading: "Timber", items: ["Quality timber supply for construction & furniture"] },
      { heading: "Wood supply", items: ["Sourced sustainable wood products"] },
      { heading: "Transport", items: ["Reliable logistics & timber transport"] },
    ],
  },
  {
    id: "liaisoning",
    title: "Liaisoning Services",
    kicker: "Liaisoning",
    summary: "Government and regulatory liaison coordination – bridging clients with partners, vendors and stakeholders for seamless project execution.",
    image: "slab-sariya-checking",
    imageAlt: "Site engineers checking slab reinforcement",
    groups: [
      { heading: "What we do", items: ["Project Liaisoning", "Company-to-Company Tie-Up (collaborations, MoUs, strategic partnerships)", "Project Coordination (communication, timelines & resources)", "Documentation & Approvals Support (paperwork, permits, compliance, statutory approvals)"] },
      { heading: "How we work", items: ["1. Understand Requirement", "2. Connect Right Companies", "3. Documentation & Follow-Up", "4. Project Start & Support"] },
    ],
  },
];

export const journey = [
  { years: "2009 – 2016", name: "GSR Engg Associate", detail: "Manpower" },
  { years: "2016 – 2020", name: "GSR Auto India", detail: "Rubber & Home Appliances, Railway Products Manufacturing" },
  { years: "2022 – 2023", name: "GSR Super Manpower and Construction", detail: "Road & Building Construction" },
  { years: "Present", name: "GSR TerraCore Infra", detail: "Construction · Manpower · Security · Real Estate · Logging · Liaisoning" },
];

export const experience = [
  { title: "Manpower Supply", text: "Operators and helpers." },
  { title: "Security Guards", text: "For manufacturing companies, hospitals, hotels and construction sites." },
  { title: "Construction", text: "Road and building construction, civil and government work – sariya cutting, bending & fixing, shuttering, concrete, chinai, plaster and tile work; road project artworks and RCC drain work." },
  { title: "Manufacturing", text: "Experience in rubber industries." },
];

export type ClientGroup = { sector: string; names: string[]; notes?: Record<string, string> };

export const clients: ClientGroup[] = [
  { sector: "Road Construction", names: ["Sadbhav Engineering Ltd", "APS Infra Engg Pvt Ltd", "Santi Arcon", "KCC Buildcon Pvt Ltd", "Gawar Construction Pvt Ltd", "Dharmraj Construction Pvt Ltd", "Nagarjuna Construction Pvt Ltd", "Ghana Embassy Delhi"] },
  { sector: "Manpower Supply", names: ["Bony Polymer Pvt Ltd", "Prime Polymer", "Cast Master Pvt Ltd", "Naresh Rubber Pvt Ltd", "Super Polymer Pvt Ltd", "Malhotra Tyre Ltd"],
    notes: { "Bony Polymer Pvt Ltd": "Sec 6, Faridabad, Haridwar, Gujarat", "Prime Polymer": "Sec 24, Faridabad", "Cast Master Pvt Ltd": "Sec 6, Faridabad", "Malhotra Tyre Ltd": "Noida" } },
  { sector: "Hotels", names: ["Delite Hotel", "Hotel Sugun", "Hotel Vishal"] },
  { sector: "Hospitals", names: ["Amrita Hospital", "Santosh Hospital"], notes: { "Amrita Hospital": "Sector 88, Faridabad" } },
];

/** Organisation chart – transcribed from profile-12 (no names or positions added). */
export const orgChart = {
  top: { name: "GSR TerraCore Infra", role: "Proprietor" },
  second: "Managing Director",
  branches: [
    { name: "Real Estate & Logging", icon: "estate", managers: [{ label: "Sales Manager", icon: "sales" }, { label: "HR Manager", icon: "hr" }], teams: [{ label: "Site Supervisors", icon: "supervisor" }, { label: "Workers", icon: "workers" }] },
    { name: "Construction & Security", icon: "construction", managers: [{ label: "Site Engineer", icon: "engineer" }, { label: "Finance Manager", icon: "finance" }], teams: [{ label: "Guards", icon: "guard" }, { label: "Operators", icon: "operator" }] },
  ],
};

/** Liaisoning Services – wording from profile-10. */
export const liaisoning = {
  title: "Liaisoning Services",
  tagline: "Connecting Companies. Getting Projects Done.",
  whatWeDo: [
    { title: "Project Liaisoning", text: "Bridging clients with partners, vendors, and stakeholders for seamless coordination" },
    { title: "Company To Company Tie-Up", text: "Facilitating collaborations, MoUs, and strategic partnerships between businesses" },
    { title: "Project Coordination", text: "Managing communication, timelines, and resources across all parties" },
    { title: "Documentation & Approvals Support", text: "Assisting with paperwork, permits, compliance, and statutory approvals" },
  ],
  howWeWork: [
    { title: "Understand Requirement", text: "Analyze client needs and project scope in detail" },
    { title: "Connect Right Companies", text: "Match and introduce suitable partners for collaboration" },
    { title: "Documentation & Follow-Up", text: "Prepare and manage all required documents with timely follow-up" },
    { title: "Project Start & Support", text: "Ensure smooth project initiation with ongoing liaison support" },
  ],
};

/** Office photographs supplied by the client (profile-20/21/22). */
export const officePhotos = [
  { src: "/images/office/front-office.webp", w: 1400, h: 933, title: "Front Office & Staff", alt: "GSR TerraCore Infra front office with the company logo wall and team" },
  { src: "/images/office/md-office.webp", w: 1000, h: 1326, title: "MD Office", alt: "Managing Director's office at GSR TerraCore Infra" },
  { src: "/images/office/meeting-room.webp", w: 1400, h: 933, title: "Meeting Room", alt: "GSR TerraCore Infra meeting room" },
];

export const manpowerTerms = [
  { title: "As per Govt. minimum base rate", text: "Manpower wages and salaries are provided strictly as per the applicable Government Minimum Wages Act, revised periodically by the Central/State Labour Department, ensuring compliance with statutory requirements for skilled, semi-skilled and unskilled manpower." },
  { title: "ESI · PF · LWF", text: "Employer and employee contributions towards ESI, Provident Fund (PF) and Labour Welfare Fund (LWF) are managed and deposited as per the ESI Act 1948, EPFO Act 1952 and the respective State Labour Welfare Fund Act. All applicable registrations and compliance are maintained by the company." },
  { title: "Service charges", text: "A service charge is applicable on the total manpower supply billing, as agreed mutually in the work order/contract, to cover administrative, recruitment, training and management overheads." },
  { title: "GST", text: "Goods & Services Tax (GST) is charged extra at the prevailing government rate on the total invoice amount. The client is responsible for payment of GST along with the billed amount as per the GST invoice raised by GSR TerraCore Infra." },
];

export type WorkItem = { id: string; title: string; caption?: string; category: string };

export const workCategories = ["All", "Road Work", "Highway & Bridge", "Building & Structure", "Drain & Civil", "Plants & Earth Work"] as const;

export const work: WorkItem[] = [
  { id: "asphalt-team-checking", title: "Bitumen / Asphalt Work", caption: "Team checking on the asphalt road", category: "Road Work" },
  { id: "motor-grader-gsb-levelling", title: "Motor Grader – GSB Levelling", caption: "Grading and levelling of Granular Sub-Base", category: "Road Work" },
  { id: "volvo-roller-hill-road", title: "Volvo Roller – Hill Road Compaction", caption: "Compaction on a hill road", category: "Road Work" },
  { id: "bitumen-sprayer-tanker", title: "Bitumen Sprayer Tanker – Hill Road", caption: "Bitumen spray for tack coat and surface preparation", category: "Road Work" },
  { id: "re-wall-retaining-wall", title: "RE Wall / Retaining Wall", caption: "Road project artwork", category: "Road Work" },
  { id: "jcb-backhoe-loader", title: "JCB Backhoe Loader", category: "Road Work" },
  { id: "highway-kerb-casting", title: "Highway Kerb / Kerb Casting", category: "Highway & Bridge" },
  { id: "pqc-road-concrete", title: "PQC Road Concrete", category: "Highway & Bridge" },
  { id: "bridge-structure-work", title: "Bridge Structure Work", category: "Highway & Bridge" },
  { id: "culvert-box-drain", title: "Culvert / Box Drain Concrete", category: "Highway & Bridge" },
  { id: "high-rise-building-work", title: "High-Rise Building Work", category: "Building & Structure" },
  { id: "basement-raft-work", title: "Basement Raft Work", category: "Building & Structure" },
  { id: "raft-foundation-steel-work", title: "Raft Foundation Steel Work", caption: "Workers tying steel on raft", category: "Building & Structure" },
  { id: "slab-sariya-checking", title: "Slab Sariya Checking", caption: "Checking steel on slab", category: "Building & Structure" },
  { id: "slab-concrete-work", title: "Slab Concrete Work", caption: "Workers carrying concrete on slab", category: "Building & Structure" },
  { id: "drain-steel-reinforcement", title: "Drain Steel Work", caption: "Long drain steel reinforcement", category: "Drain & Civil" },
  { id: "drain-concrete-pouring", title: "Drain Concrete Pouring", caption: "Transit mixer pouring concrete", category: "Drain & Civil" },
  { id: "drain-concrete-transit-mixer", title: "Drain Concrete with Transit Mixer", category: "Drain & Civil" },
  { id: "drain-shuttering-work", title: "Drain Shuttering Work", category: "Drain & Civil" },
  { id: "drain-shuttering-sheet", title: "Drain Shuttering Work", caption: "Shuttering sheets being fixed", category: "Drain & Civil" },
  { id: "drain-steel-culvert-work", title: "Drain Steel / Culvert Work", caption: "Drain steel reinforcement", category: "Drain & Civil" },
  { id: "re-wall-drain-shuttering", title: "RE Wall / Drain Shuttering", category: "Drain & Civil" },
  { id: "boom-pump-transit-mixer", title: "Boom Pump + Transit Mixer", category: "Plants & Earth Work" },
  { id: "rmc-batching-plant", title: "RMC Batching Plant", category: "Plants & Earth Work" },
  { id: "crusher-plant-earth-work", title: "Crusher Plant & Earth Work", category: "Plants & Earth Work" },
];

export const capabilityGroups = [
  { title: "Road & compaction equipment seen in our work", items: ["Volvo roller – hill road compaction", "Motor grader – GSB levelling", "Bitumen sprayer tanker", "JCB backhoe loader"] },
  { title: "Concrete & plant operations", items: ["Transit mixer", "Boom pump", "RMC batching plant", "Crusher plant"] },
  { title: "Structural work", items: ["Raft foundation & basement raft", "RCC drain, culvert & box drain", "Bridge structure", "High-rise building – slab, steel & shuttering"] },
];
