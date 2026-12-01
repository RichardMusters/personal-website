// app/werkervaring/data.en.ts
// English content for /en/werkervaring. Mirrors data.ts one-to-one —
// when you change something in data.ts, update it here too.

import type { Role, FeaturedProject, SkillGroup } from "./data";

export const ui = {
  metaLabel: "Experience",
  factsTitle: "At a glance",
  readMore: "Read more",
};

export const headings = {
  hero: { title: "From technician", accent: "to IT manager." },
  loopbaan: { label: "Career", title: "What I do.", accent: "And how I got here." },
  featured: { label: "Featured projects", title: "Work I'm", accent: "proud of." },
  skills: { label: "Knowledge & tools", title: "What I", accent: "work with." },
  education: { label: "Education & development", title: "Always learning,", accent: "it comes with the job." },
};

export const intro = {
  eyebrow: "- Work experience · 2002 – present -",
  paragraphs: [
    "My career started with repairing household appliances and consumer electronics. That was " +
      "followed by my own computer shop, customer service and leading a team. Today, I'm an IT manager.",
    "I bring that hands-on experience with me every day. I know how good it feels when systems " +
      "help you, and how frustrating it is when they get in the way. That's why I look for solutions " +
      "that are technically sound and make everyday work easier.",
  ],
};

export const facts = [
  { label: "Now", value: "IT manager at Harmony Service Center" },
  { label: "At Harmony since", value: "2012" },
  { label: "Based in", value: "Rotterdam" },
];

export const roles: Role[] = [
  {
    company: "Harmony Service Center",
    role: "IT manager",
    period: "2022 – present",
    summary:
      "I'm responsible for IT strategy, application development and improving our digital " +
      "environment. I translate questions from the organisation into practical solutions, while " +
      "keeping a firm grip on security, performance and costs.",
    highlights: [
      "Introduced AI and automation with n8n, Claude and Copilot: from the first experiments to applications in everyday work.",
      "Set up and improved Azure monitoring, giving structural insight into performance and costs.",
      "Managed external development partners and monitored agreements on what we build, quality and budget.",
      "Gave security and compliance a permanent place in IT decisions and their implementation.",
    ],
    tags: ["Azure", "Fabric", "Intune", "Entra", "n8n", "Claude", "Copilot"],
  },
  {
    company: "Harmony Service Center",
    role: "IT specialist",
    period: "2020 – 2022",
    summary:
      "After years in customer service, I made the move to IT. In this role I combined system " +
      "administration with developing, testing and rolling out applications. My experience with " +
      "customer questions and internal processes proved very useful.",
    highlights: [
      "Contributed to the delivery of a customer portal and an internal service portal, from design and functional testing to go-live.",
      "Tested new functionality in Microsoft Dynamics 365 Business Central and internal applications before release.",
      "Set up, managed and monitored servers, networks and workstations.",
    ],
    tags: ["Business Central", "Windows Server", "Postman", "SoapUI"],
  },
  {
    company: "Harmony Service Center",
    role: "Customer service team lead",
    period: "2016 – 2020",
    summary:
      "I led the customer service team, created the schedules and reported to management. " +
      "Day-to-day practice showed me where processes and systems could be improved. This is " +
      "where my role in proposing IT improvements began.",
    compact: true,
  },
  {
    company: "Harmony Service Center",
    role: "Customer service representative",
    period: "2012 – 2016",
    summary:
      "I helped customers through inbound and outbound calls. That's where I learned how " +
      "important clear information and well-functioning systems are. I still draw on that " +
      "experience when making IT decisions.",
    compact: true,
  },
  {
    company: "Foto Klein · Middelharnis",
    role: "Assistant store manager",
    period: "2009 – 2012",
    summary:
      "I advised customers, sold products and helped keep the store running. I also created " +
      "the schedules and was responsible for the store layout.",
    compact: true,
  },
  {
    company: "LMComputers",
    role: "Co-owner",
    period: "2004 – 2009",
    summary:
      "Running our own computer shop together meant being a jack of all trades: advising " +
      "customers, purchasing, selling, repairing and keeping the books. I also handled " +
      "installations and automation for business clients and supervised staff and interns.",
    compact: true,
  },
  {
    company: "Electro World van Loon",
    role: "Appliance & electronics technician · apprenticeship",
    period: "2002 – 2004",
    summary:
      "This is where it all started: selling and repairing household appliances and consumer " +
      "electronics. Investigating problems, finding the cause and making sure things work " +
      "again. A way of thinking that still comes in handy.",
    compact: true,
  },
];

export const featuredLabels = {
  problem: "The challenge",
  approach: "My contribution",
  result: "The result",
};

export const featured: FeaturedProject[] = [
  {
    title: "Customer portal & service portal",
    context: "Harmony · 2020 – 2022",
    problem: "Customers and colleagues depended on email and phone for information and requests.",
    approach:
      "I supported the delivery of a customer portal and an internal service portal: from design " +
      "and functional testing to go-live, with Business Central as the underlying system.",
    result: "A dedicated place for customers and colleagues to find information and arrange things themselves.",
    tags: ["Business Central", "Portals", "Functional testing"],
  },
  {
    title: "AI & automation",
    context: "Harmony · 2022 – present",
    problem: "Recurring manual tasks and disconnected systems created unnecessary work.",
    approach:
      "I built workflows in n8n and deployed AI assistants such as Claude and Copilot for tasks " +
      "where they deliver real practical value, always with an eye on usability, security " +
      "and costs.",
    result:
      "AI and automation have become part of everyday work. The applications help with " +
      "recurring tasks and with connecting systems.",
    tags: ["n8n", "Claude", "Copilot"],
  },
  {
    title: "Data & cloud platform",
    context: "Harmony · 2022 – present",
    problem:
      "Data was spread across different systems. At the same time, the growing cloud environment " +
      "called for more insight into performance and costs.",
    approach: "I improved the monitoring and configuration of Azure and brought data together in Microsoft Fabric and OneLake.",
    result: "A clearer view of the cloud environment and a central foundation for reporting and further AI applications.",
    tags: ["Azure", "Microsoft Fabric", "OneLake"],
  },
];

export const skillsIntro =
  "My work is about technology and about the people who use it. I bring together the needs " +
  "of the organisation, technical possibilities and execution.";

export const coreSkillsTitle = "What I focus on";

export const coreSkills = [
  "IT infrastructure and cloud architecture",
  "Security and compliance",
  "Vendor management and budget control",
  "Improving processes and digital services",
  "Aligning with colleagues and guiding projects",
  "Practical application of AI and automation",
];

export const skills: SkillGroup[] = [
  { title: "Cloud & workplace", items: ["Azure", "Intune", "Entra ID", "Microsoft 365 administration", "Windows 11", "Windows Server 2019"] },
  { title: "Data & business applications", items: ["Microsoft Fabric", "OneLake", "Microsoft Dynamics 365 Business Central"] },
  { title: "AI & automation", items: ["Claude", "ChatGPT", "Copilot", "Codex", "n8n"] },
  { title: "Collaboration, testing & integration", items: ["Jira", "Confluence", "Postman", "SoapUI", "HTML / CSS"] },
];

export const educationIntro =
  "From electrical engineering to AI: I enjoy learning. For me, new knowledge is most " +
  "valuable when I can put it into practice.";

export const education = [
  { title: "AI Champions Programme · Cohort 2", org: "WAIMAKERS" },
  { title: "Wft Basic and Wft Non-Life Insurance for Consumers", org: "Dutch financial services certification" },
  { title: "Qualified appliance & electronics technician", org: "" },
  { title: "Vocational training in electrical engineering (VBO)", org: "" },
  { title: "Various learning paths on Microsoft Learn", org: "" },
];

export const contactIntro = [
  "I enjoy talking about IT, AI, Microsoft Fabric and the Dutch insurance sector. And about " +
    "Alfa Romeo, a good BBQ recipe or a glass of whisky, for that matter.",
  "Would you like to get acquainted or exchange experiences? Feel free to send me an email " +
    "or find me on LinkedIn or Instagram.",
];
