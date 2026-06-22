export const profile = {
  name: "Wahyu Destian",
  role: "Product Design Lead",
  tagline:
    "4+ years turning research into clarity — helping teams design products that actually matter to the people who use them.",
  email: "wdestian@gmail.com",
  linkedin: "https://www.linkedin.com/in/wdestian/",
  behance: "https://behance.net/wahyudestian",
  notion: "https://wdestian.notion.site/Hi-I-m-Wahyu-f5029876b764499096deafe131685f81",
  location: "Surabaya, Indonesia",
};

export const experience = [
  {
    company: "Maxxi Tani",
    role: "Product Designer Lead",
    period: "Feb 2022 — Mei 2025",
    location: "Surabaya, Indonesia",
    points: [
      "Influence and connect to the overall visions, missions and roadmap. Integrate good UI/UX to bring impactful products to life.",
      "Define user flows, interaction models, UI specs, and a design system to make the process flexible, updatable, and consistent.",
      "Lead a design team of 4 designers, from junior to senior.",
      "Lead the development of website designs, dashboards, CMS, and applications.",
    ],
  },
  {
    company: "Maxxi Tani",
    role: "Senior Product Designer",
    period: "Feb 2022 — Mei 2025",
    location: "Surabaya, Indonesia",
    points: [
      "Collaborated with Product and Engineering to define and implement solutions across product direction, visuals, and experience.",
      "Designed end-to-end product functionality and iterated to ensure a strong user experience.",
      "Led the end-to-end redesign of the Agro App and Harvest Platform — increasing operational efficiency in land activity scheduling for spraying and harvesting through smarter planning tools and a more intuitive UX.",
    ],
  },
  {
    company: "Maxxi Tani",
    role: "Product Designer",
    period: "Feb 2022 — Mei 2025",
    location: "Surabaya, Indonesia",
    points: [
      "Delivered multiple product initiatives across web and mobile, prioritizing usability and accessibility.",
      "Analyzed data to identify growth opportunities; conducted user research to understand needs and preferences.",
      "Supported early-stage product discovery through research, competitor analysis, and stakeholder interviews.",
    ],
  },
  {
    company: "Twiscode",
    role: "UI/UX Designer",
    period: "Okt 2020 — Mei 2021",
    location: "Indonesia",
    points: [
      "Delivered end-to-end product designs for client projects, in collaboration with PMs and engineers.",
      "Created flows, wireframes, prototypes, and UI assets with high visual clarity.",
      "Conducted usability testing and iterated based on insights to improve user experience.",
    ],
  },
];

// Agro App case study is filled with real data from the project's case study doc.
// Harvest Platform and Design System are still placeholders pending real data.
export const caseStudies = [
  {
    id: "agro-app",
    tag: "01",
    title: "Maxxi Tani Agronomist App",
    subtitle: "A dedicated app for drone pilots, built from research to delivery",
    company: "Maxxi Tani",
    year: "Sep 2023 — Dec 2023",
    role: "Senior UI/UX Designer",
    summary:
      "As Maxxi Tani scaled, drone pilots (agronomists) were stuck with a generic, shared app that only served 14% of what they actually needed. Missed schedules, tedious reporting, and rising costs followed. I led the end-to-end design of a dedicated Agronomist App — built for clarity, speed, and motivation in the field.",
    metrics: [
      { value: "92.15%", label: "usability task success rate" },
      { value: "71.4%", label: "fewer missed sprayings" },
      { value: "80%", label: "faster reporting time" },
    ],
    problem:
      "Maxxi Tani's drone pilots relied on a shared app originally built for four different field roles — but it only covered about 14% of what agronomists actually needed. Reports went missing across regions, field costs doubled in a single planting season, and spraying schedules were often unclear or outdated. For the business, every unsprayed field meant wasted fuel, labor allowance, and disrupted billing. For farmers, it meant the risk of crop failure.",
    process: [
      "In-depth interviews to map the agronomist's daily journey before, during, and after spraying — revealing that the old app buried the few features they actually used under irrelevant menus.",
      "A survey of 18 Field Operation agronomists, which found 80% wanted clearer spray confirmation and land detail features, validating what the interviews surfaced.",
      "A UX audit of the existing shared app, mapping feature usage and finding only a small fraction of it was ever actively used by agronomists.",
      "A design thinking workshop with product managers and the agronomist manager, prioritizing features with a matrix, plus desk research borrowing patterns like Tokopedia's bulk-action notifications and Kitabisa's streak-based engagement.",
    ],
    outcome:
      "Moderated in-person usability testing with six drone pilots showed a 92.15% task success rate. The final app reduced missed spraying reports by 71.4%, cut reporting time by up to 80% through bulk reporting, and all six pilots said they preferred the new Agronomist App over the old shared platform. Users described the new map-based schedule as informative and said the bulk confirmation and reminder features genuinely helped them keep up with fieldwork.",
    reflection:
      "Starting user feedback collection in the project's early weeks — rather than after a design was already in motion — turned out to be the single most important decision; it kept every later choice grounded in real evidence instead of assumption. Running the research, workshops, and usability tests directly (rather than handing them off) also reinforced that empathy and curiosity aren't separate from design skill — they're what make the work relevant and not just usable.",
    isPlaceholder: false,
  },
  {
    id: "harvest-platform",
    tag: "02",
    title: "Harvest Platform",
    subtitle: "Smarter planning tools for harvest operations",
    company: "Maxxi Tani",
    year: "2023 — 2024",
    role: "Senior Product Designer → Product Designer Lead",
    summary:
      "Companion platform to the Agronomist App, focused on harvest-side planning — giving operations teams a clearer, more intuitive way to coordinate timing and resources.",
    metrics: [
      { value: "TBD%", label: "faster planning cycle" },
      { value: "TBD", label: "active users" },
      { value: "TBD", label: "design system components" },
    ],
    problem:
      "[PLACEHOLDER] What was broken or missing before this platform existed — the gap in visibility, coordination, or planning tools.",
    process: [
      "[PLACEHOLDER] Stakeholder interviews with ops and field leads.",
      "[PLACEHOLDER] Mapped the planning workflow end-to-end.",
      "[PLACEHOLDER] Prototyped and tested with real planning scenarios.",
      "[PLACEHOLDER] Shipped in iterations, measuring adoption per release.",
    ],
    outcome:
      "[PLACEHOLDER] Result in numbers or direct quotes from users/stakeholders.",
    reflection:
      "[PLACEHOLDER] What you'd do differently, or what this taught you about leading the work.",
    isPlaceholder: true,
  },
  {
    id: "design-system",
    tag: "03",
    title: "Design System",
    subtitle: "One system, four products, one team",
    company: "Maxxi Tani",
    year: "2022 — 2025",
    role: "Product Designer Lead",
    summary:
      "Built a shared design system to keep the website, dashboards, CMS, and applications consistent — and to let a 4-person design team move faster without stepping on each other.",
    metrics: [
      { value: "TBD", label: "products unified" },
      { value: "4", label: "designers led" },
      { value: "TBD%", label: "faster handoff time" },
    ],
    problem:
      "[PLACEHOLDER] What inconsistency or inefficiency existed before — e.g. duplicated components, inconsistent UI across products, slow design-to-dev handoff.",
    process: [
      "[PLACEHOLDER] Audited existing UI across all products.",
      "[PLACEHOLDER] Defined tokens, components, and documentation standards.",
      "[PLACEHOLDER] Rolled out with the team, junior to senior.",
      "[PLACEHOLDER] Set up a feedback loop to keep the system evolving.",
    ],
    outcome:
      "[PLACEHOLDER] Tangible result — consistency across products, faster delivery, smoother onboarding for new designers.",
    reflection:
      "[PLACEHOLDER] A mentorship or leadership lesson from running this with the team.",
    isPlaceholder: true,
  },
];

export const skills = [
  "User-Centered Design Thinking",
  "Discovery & UX Research",
  "IA & Wireframing",
  "UI & Visual Design",
  "Design System",
  "Cross-Functional Collaboration",
  "Strategic Product Thinking",
  "Growth Mindset & Mentorship",
];

export const tools = ["Figma", "FigJam", "Miro"];

export const achievements = [
  {
    title: "UI/UX Best Performance Review",
    period: "2024 (H1)",
    org: "Maxxi Tani",
  },
];

export const certifications = [
  {
    title: "Product and Design Workshop: How to Gain Powerful Insights Through UX Research",
    org: "Glints",
  },
  {
    title: "UX Research: Human-Centered Design",
    org: "Gizalab",
  },
];

export const education = {
  degree: "Bachelor Degree of Computer Science",
  school: "Universitas Negeri Semarang, Semarang",
  period: "2016 — 2020",
};

export const languages = ["Bahasa Indonesia", "English"];
