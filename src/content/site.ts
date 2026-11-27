/**
 * ============================================================
 *  EDITABLE SITE CONTENT — Beyond Aid Empowerment Foundation
 * ============================================================
 * Everything the foundation may want to change lives in this one file.
 * Items marked `placeholder: true` are sample content and show a
 * "Sample content" badge on the site. Replace the text, then remove
 * the flag (or set it to false) once the information is verified.
 *
 * VERIFIED (taken from the foundation's official banner):
 *   name, tagline, vision, mission, core values, email, phone.
 * EVERYTHING ELSE is a clearly-marked placeholder.
 */

export const org = {
  name: "Beyond Aid Empowerment Foundation",
  shortName: "Beyond Aid",
  tagline: "Championing for humanity...",
  email: "info@beyondaidaction.org",
  phone: "+234-902-5597-611",
  phoneHref: "+2349025597611",
  address: "[Office address to be confirmed]",
  mapEmbedUrl: "", // paste a Google Maps embed URL here once an office location is confirmed
  social: [
    { label: "Facebook", href: "#" },
    { label: "X / Twitter", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
  ],
  footerStatement:
    "Beyond Aid Empowerment Foundation — Building dignity, resilience, and opportunity for a future beyond aid.",
};

// Official statements (from the foundation's banner)
export const vision =
  "A just, inclusive, and resilient society where all people equitably realize their dignity and full potential.";
export const mission =
  "To design and deliver innovative, evidence-driven humanitarian and development programmes that empower vulnerable populations, strengthen resilient community systems, and advance inclusive and sustainable social transformation.";

// Value names are official (banner). The one-line descriptions are draft wording — edit freely.
export const coreValues = [
  { title: "Human Dignity", text: "Every person deserves respect, safety and the chance to shape their own future." },
  { title: "Inclusion", text: "We design with and for people who are too often left out." },
  { title: "Accountability", text: "We answer to the communities we serve, our partners and our supporters." },
  { title: "Community Ownership", text: "Lasting change is led by communities, not delivered to them." },
  { title: "Evidence-Based Practice", text: "We learn, measure and adapt so programmes deliver real results." },
  { title: "Partnership", text: "We achieve more by working alongside communities, government, NGOs and donors." },
];

export const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Programmes", to: "/programmes" },
  { label: "Projects & Impact", to: "/projects" },
  { label: "News & Stories", to: "/news" },
  { label: "Get Involved", to: "/get-involved" },
  { label: "Contact", to: "/contact" },
];

export const hero = {
  headline: "Beyond Aid. Towards Empowerment. Building Resilient Communities.",
  text: "Beyond Aid Empowerment Foundation works to create lasting change by supporting vulnerable communities, strengthening livelihoods, promoting inclusion, and empowering people to build sustainable futures.",
};

export type Programme = {
  slug: string;
  title: string;
  icon: string; // Lucide icon name, see components/icons.ts
  summary: string;
  overview: string;
  objectives: string[];
  beneficiaries: string;
  activities: string[];
  outcomes: string[];
  placeholder?: boolean;
};

// Programme areas are DRAFT until the foundation confirms its official sectors.
export const programmes: Programme[] = [
  {
    slug: "humanitarian-assistance", title: "Humanitarian Assistance", icon: "HeartHandshake",
    summary: "Timely, dignified support for people affected by crisis, displacement and emergencies.",
    overview: "Responding to urgent needs with dignity while laying the groundwork for recovery, so that emergency support becomes a step towards self-reliance.",
    objectives: ["Meet urgent basic needs of crisis-affected people", "Protect dignity and safety during emergencies", "Link emergency response to long-term recovery"],
    beneficiaries: "Families and individuals affected by conflict, displacement, disasters and other emergencies.",
    activities: ["Needs assessments with communities", "Distribution of essential relief items", "Referral to protection and health services"],
    outcomes: ["Reduced immediate hardship", "Stronger pathways from relief to recovery"],
    placeholder: true,
  },
  {
    slug: "women-youth-empowerment", title: "Women and Youth Empowerment", icon: "Users",
    summary: "Building leadership, confidence and opportunity for women and young people.",
    overview: "Supporting women and youth to lead, earn and influence decisions that affect their lives and communities.",
    objectives: ["Strengthen leadership and life skills", "Expand access to opportunity", "Promote safe, inclusive participation"],
    beneficiaries: "Women, adolescent girls and young people in vulnerable communities.",
    activities: ["Mentorship and leadership training", "Peer support groups", "Community dialogue sessions"],
    outcomes: ["Greater participation in decision-making", "Improved confidence and economic prospects"],
    placeholder: true,
  },
  {
    slug: "education-skills", title: "Education and Skills Development", icon: "GraduationCap",
    summary: "Learning and vocational skills that open doors to dignified livelihoods.",
    overview: "Helping children, youth and adults learn, gain practical skills and prepare for work and enterprise.",
    objectives: ["Increase access to learning", "Build market-relevant skills", "Support transitions to work or enterprise"],
    beneficiaries: "Out-of-school children, young people and adults seeking skills.",
    activities: ["Learning support and school-readiness activities", "Vocational and digital skills training", "Apprenticeship linkages"],
    outcomes: ["More people in learning and training", "Improved employability"],
    placeholder: true,
  },
  {
    slug: "health-wellbeing", title: "Health and Wellbeing", icon: "Stethoscope",
    summary: "Promoting health, nutrition, hygiene and psychosocial wellbeing.",
    overview: "Working with communities and health partners to improve access to care, healthy practices and mental wellbeing.",
    objectives: ["Improve access to basic health information and services", "Promote hygiene and nutrition", "Support psychosocial wellbeing"],
    beneficiaries: "Families, mothers, children and vulnerable community members.",
    activities: ["Health education and outreach", "Hygiene promotion", "Psychosocial support sessions"],
    outcomes: ["Better health awareness and practices", "Improved community wellbeing"],
    placeholder: true,
  },
  {
    slug: "livelihoods-economic-empowerment", title: "Livelihoods and Economic Empowerment", icon: "Sprout",
    summary: "Helping households build income, savings and sustainable livelihoods.",
    overview: "Strengthening household and community economies through skills, savings, enterprise support and market links.",
    objectives: ["Increase household income", "Promote savings and enterprise", "Strengthen local markets"],
    beneficiaries: "Smallholder households, women's groups, young entrepreneurs.",
    activities: ["Village savings and loan groups", "Business and financial literacy", "Start-up support and market linkages"],
    outcomes: ["More resilient household incomes", "Growth of community enterprises"],
    placeholder: true,
  },
  {
    slug: "community-development-resilience", title: "Community Development and Resilience", icon: "Home",
    summary: "Strengthening community systems to prepare for, withstand and recover from shocks.",
    overview: "Supporting community-led planning and local structures that keep communities safe and self-reliant.",
    objectives: ["Strengthen community-led structures", "Build preparedness for shocks", "Improve local infrastructure and services"],
    beneficiaries: "Communities, local leaders and community-based organisations.",
    activities: ["Community action planning", "Capacity building for local groups", "Small community infrastructure projects"],
    outcomes: ["Stronger local ownership", "Improved preparedness and recovery"],
    placeholder: true,
  },
  {
    slug: "protection-social-inclusion", title: "Protection and Social Inclusion", icon: "ShieldCheck",
    summary: "Safeguarding rights and ensuring no one is left behind.",
    overview: "Promoting safety, rights and inclusion for people at risk, including persons with disabilities and survivors of violence.",
    objectives: ["Prevent and respond to protection risks", "Promote inclusion of marginalised groups", "Strengthen referral pathways"],
    beneficiaries: "Children, women, persons with disabilities, displaced and other at-risk people.",
    activities: ["Protection awareness and community mechanisms", "Case referral and support", "Inclusion advocacy"],
    outcomes: ["Safer, more inclusive communities", "Better access to services for at-risk groups"],
    placeholder: true,
  },
];

// Impact figures — NOT verified. Replace "value" with real figures, then set impactIsPlaceholder = false.
export const impact = [
  { label: "People reached", value: "—", icon: "Users" },
  { label: "Communities supported", value: "—", icon: "MapPin" },
  { label: "Women and youth empowered", value: "—", icon: "Sparkles" },
  { label: "Training programmes conducted", value: "—", icon: "GraduationCap" },
  { label: "Projects implemented", value: "—", icon: "ClipboardCheck" },
];
export const impactIsPlaceholder = true;

export type Project = {
  slug: string; title: string; location: string; programme: string; // programme = programme slug
  status: "Ongoing" | "Completed" | "Upcoming"; period: string; partners: string;
  description: string; results: string; image?: string; placeholder?: boolean;
};

export const projects: Project[] = [
  { slug: "project-one", title: "Sample Project: Community Livelihoods", location: "[Location to be confirmed]", programme: "livelihoods-economic-empowerment", status: "Ongoing", period: "[Start – End]", partners: "[Partners to be confirmed]", description: "Replace with a short description of the project, who it serves and what it aims to achieve.", results: "[Results will be published once verified]", image: "/images/children.jpg", placeholder: true },
  { slug: "project-two", title: "Sample Project: Skills for Youth", location: "[Location to be confirmed]", programme: "education-skills", status: "Ongoing", period: "[Start – End]", partners: "[Partners to be confirmed]", description: "Replace with a short description of the project, who it serves and what it aims to achieve.", results: "[Results will be published once verified]", placeholder: true },
  { slug: "project-three", title: "Sample Project: Emergency Response", location: "[Location to be confirmed]", programme: "humanitarian-assistance", status: "Completed", period: "[Start – End]", partners: "[Partners to be confirmed]", description: "Replace with a short description of the project, who it serves and what it aims to achieve.", results: "[Results will be published once verified]", placeholder: true },
  { slug: "project-four", title: "Sample Project: Safe Communities", location: "[Location to be confirmed]", programme: "protection-social-inclusion", status: "Upcoming", period: "[Start – End]", partners: "[Partners to be confirmed]", description: "Replace with a short description of the project, who it serves and what it aims to achieve.", results: "[Results will be published once verified]", placeholder: true },
];

export type Post = { slug: string; title: string; category: string; date: string; excerpt: string; placeholder?: boolean };
export const newsCategories = ["Announcements", "Project Updates", "Community Stories", "Events", "Advocacy", "Publications & Reports"];
export const posts: Post[] = [
  { slug: "welcome", title: "Welcome to the Beyond Aid website", category: "Announcements", date: "[Date]", excerpt: "Replace this sample with an official announcement from the foundation.", placeholder: true },
  { slug: "update", title: "Sample project update", category: "Project Updates", date: "[Date]", excerpt: "Share progress, milestones and lessons learned from ongoing projects.", placeholder: true },
  { slug: "story", title: "Sample community story", category: "Community Stories", date: "[Date]", excerpt: "Only publish genuine stories with the consent of the people featured.", placeholder: true },
  { slug: "event", title: "Sample event notice", category: "Events", date: "[Date]", excerpt: "Announce workshops, community events and partner meetings here.", placeholder: true },
  { slug: "advocacy", title: "Sample advocacy campaign", category: "Advocacy", date: "[Date]", excerpt: "Describe campaigns that promote inclusion, protection and dignity.", placeholder: true },
  { slug: "report", title: "Sample publication", category: "Publications & Reports", date: "[Date]", excerpt: "Link approved reports and publications here.", placeholder: true },
];

// Only list documents once approved. href = path to a PDF placed in /public/documents
export type Doc = { title: string; href: string };
export const documents: { group: string; items: Doc[] }[] = [
  { group: "Annual Reports", items: [] },
  { group: "Financial Reports", items: [] },
  { group: "Organisational Policies", items: [] },
  { group: "Safeguarding", items: [] },
];

/* ---------- Runtime content overrides (used by /admin and public/content.json) ---------- */
export const texts = { vision, mission, impactIsPlaceholder };

const store = { org, texts, hero, coreValues, programmes, impact, projects, posts, newsCategories, documents } as Record<string, unknown>;

export const getContent = () => JSON.parse(JSON.stringify(store)) as Record<string, any>;

export function applyContent(data: Record<string, any>) {
  for (const key of Object.keys(store)) {
    const incoming = data?.[key];
    if (incoming === undefined || incoming === null) continue;
    const target = store[key] as any;
    if (Array.isArray(target)) { if (Array.isArray(incoming)) target.splice(0, target.length, ...incoming); }
    else Object.assign(target, incoming);
  }
}

export async function loadRuntimeContent() {
  try {
    const res = await fetch("/content.json", { cache: "no-store" });
    if (res.ok && (res.headers.get("content-type") ?? "").includes("json")) applyContent(await res.json());
  } catch { /* use built-in defaults */ }
  try {
    const draft = localStorage.getItem("beyondaid-draft");
    if (draft) applyContent(JSON.parse(draft));
  } catch { /* ignore */ }
}
