export const profile = {
  name: "Sai Nithin Kommineni",
  role: "Full Stack & AI Developer",
  company: "Sportiff India",
  location: "Hyderabad, India",
  email: "sainithin2702@gmail.com",
  linkedin: "https://www.linkedin.com/in/sainithinkommineni",
  github: "https://github.com/komminenisainithin",
};

export type Job = {
  company: string;
  role: string;
  period: string;
  place: string;
  growth: string;
  summary: string;
  groups: { title: string; text: string }[];
};

export const jobs: Job[] = [
  {
    company: "Sportiff India Pvt. Ltd.",
    role: "Full Stack & AI Developer",
    period: "Feb 2026 – Present",
    place: "Hyderabad, hybrid",
    growth: "Looking after whole systems",
    summary:
      "I look after our ERP and e-\u2060commerce systems end to end: planning the work, reviewing code, and shipping with Laravel, Next.js and TypeScript.",
    groups: [
      {
        title: "Catalogue and stock",
        text: "Categories, brands, variants, SKUs, size charts, pricing and bulk product operations, with variant-level inventory and stock validation across sales channels.",
      },
      {
        title: "Orders and point of sale",
        text: "Online and offline orders, tracking, cancellations and payment status, plus retail billing and exchanges.",
      },
      {
        title: "Payments",
        text: "HDFC Payment Gateway integration: online payments, transaction verification, reconciliation and settlement reporting.",
      },
      {
        title: "Shipping",
        text: "BlueDart integration: AWB generation, labels, courier pickup, tracking, PIN code serviceability and delivery estimates.",
      },
      {
        title: "Promotions and recovery",
        text: "Quantity discounts, Buy X Get Y offers, dynamic cart calculations, abandoned cart recovery and visitor analytics.",
      },
      {
        title: "Production support",
        text: "Staging and production deployments, server log investigation, performance and SEO work, and fixes on both frontend and backend.",
      },
    ],
  },
  {
    company: "Hertzworkz",
    role: "Development Intern, full-time",
    period: "Oct 2025 – Jan 2026",
    place: "Remote",
    growth: "Shipping features on the MERN stack",
    summary:
      "I worked on two MERN products during the internship: an HR management system and a doctor appointment booking system.",
    groups: [
      {
        title: "HRMS",
        text: "React modules for onboarding, attendance, leave and profiles, backed by Node.js and Express APIs with role-based access.",
      },
      {
        title: "Doctor appointments",
        text: "Interfaces for doctor information and booking, with API integration, validation and testing.",
      },
    ],
  },
];

/** Every tool listed here needs a logo in data/icons.ts. Skills without one go in `also`. */
export const skills: { title: string; tools: string[]; also: string }[] = [
  {
    title: "Frontend",
    tools: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit", "React Hook Form", "Zod"],
    also: "Context API, responsive design and SEO",
  },
  {
    title: "Backend",
    tools: ["Laravel", "Node.js", "Express", "PHP"],
    also: "REST APIs, JWT auth, role-based access, BullMQ jobs, webhooks and Python",
  },
  {
    title: "Data",
    tools: ["MySQL", "MongoDB", "Redis", "Mongoose"],
    also: "SQL, database design, indexing and query optimization",
  },
  {
    title: "Tools and deployment",
    tools: ["Linux", "Nginx", "PM2", "Git", "GitHub", "Vercel", "Render", "Postman"],
    also: "Supervisor, staging and production releases",
  },
];

export const connected = [
  { title: "Services I integrate", items: ["HDFC Payment Gateway", "BlueDart", "Mappls", "Cloudinary", "OpenAI API", "OTP login"] },
  { title: "AI tools I work with", items: ["Cursor", "OpenAI Codex", "ChatGPT"] },
];

export const certifications = [
  { name: "Web Development", org: "NULL CLASS", year: "2025" },
  { name: "Data Science & ML Internship", org: "YBI Foundation", year: "2024" },
  { name: "Summer Internship", org: "byteXL", year: "2024" },
  { name: "Projects in Java", org: "Infosys Springboard", year: "2023" },
  { name: "Basics of Python", org: "Infosys Springboard", year: "2022" },
];
