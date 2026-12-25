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
  summary: string;
  groups: { title: string; text: string }[];
};

export const jobs: Job[] = [
  {
    company: "Sportiff India Pvt. Ltd.",
    role: "Full Stack & AI Developer",
    period: "Feb 2026 – Present",
    place: "Hyderabad, hybrid",
    summary:
      "I develop and maintain the Arena and SportsDrive stores, the B2B ordering platform, and the admin system that runs behind them.",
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
    summary:
      "I worked on two products during the internship: an HR management system and a doctor appointment booking system.",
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

export const skills: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "PHP", "Python", "SQL"] },
  {
    title: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "Redux Toolkit", "Context API", "React Hook Form", "Zod"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Laravel", "REST APIs", "JWT auth", "Role-based access", "BullMQ", "Webhooks"],
  },
  { title: "Data", items: ["MySQL", "MongoDB", "Mongoose", "Redis", "Indexing", "Query optimization"] },
  {
    title: "Integrations",
    items: ["HDFC Payment Gateway", "BlueDart", "Mappls", "Cloudinary", "OTP login", "OpenAI API"],
  },
  { title: "Deployment", items: ["Linux", "Nginx", "PM2", "Supervisor", "Git", "Vercel", "Render"] },
  { title: "AI-assisted development", items: ["Cursor", "OpenAI Codex", "ChatGPT"] },
];

export const certifications = [
  { name: "Web Development", org: "NULL CLASS", year: "2025" },
  { name: "Data Science & ML Internship", org: "YBI Foundation", year: "2024" },
  { name: "Summer Internship", org: "byteXL", year: "2024" },
  { name: "Projects in Java", org: "Infosys Springboard", year: "2023" },
  { name: "Basics of Python", org: "Infosys Springboard", year: "2022" },
];
