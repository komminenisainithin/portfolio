export const profile = {
  name: "Sai Nithin Kommineni",
  role: "Full Stack & AI Developer",
  company: "SPORTIFF INDIA PVT. LTD.",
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
    company: "SPORTIFF INDIA PVT. LTD.",
    role: "Full Stack & AI Developer",
    period: "Feb 2026 to Present",
    place: "Hyderabad, hybrid",
    summary:
      "I work on our online stores and the ERP that runs behind them. I plan the work, write it in Laravel, Next.js and TypeScript, review code and put it live.",
    groups: [
      {
        title: "Catalogue and stock",
        text: "I work on the screens for categories, brands, sizes, SKUs and prices, including bulk updates. Stock is tracked for every variant and checked on each sales channel.",
      },
      {
        title: "Orders and point of sale",
        text: "Online and shop orders sit in one place, with tracking, cancellations and payment status. I also work on the billing and exchange screens for retail sales.",
      },
      {
        title: "Payments",
        text: "I work on our HDFC Payment Gateway integration. It takes the payment, checks that it really went through, and matches it against orders for the settlement reports.",
      },
      {
        title: "Shipping",
        text: "Our BlueDart integration creates the AWB and label, books the pickup and tracks the parcel. It also tells customers if we deliver to their PIN code and roughly when.",
      },
      {
        title: "Promotions and recovery",
        text: "Quantity discounts and Buy X Get Y offers that update as the cart changes. I also work on bringing back abandoned carts and on visitor analytics.",
      },
      {
        title: "Production support",
        text: "I deploy to staging and production, and when something breaks I go through the server logs to find out why. Speed and SEO work comes under this too.",
      },
    ],
  },
  {
    company: "Hertzworkz",
    role: "Development Intern, full-time",
    period: "Oct 2025 to Jan 2026",
    place: "Remote",
    summary:
      "I worked on two MERN projects here, an HR system and a doctor appointment app.",
    groups: [
      {
        title: "HRMS",
        text: "I built React screens for onboarding, attendance, leave and profiles, and worked on the Node.js and Express APIs behind them. What you can see depends on your role.",
      },
      {
        title: "Doctor appointments",
        text: "I worked on the doctor information and booking screens, connected them to the APIs, and handled validation and testing.",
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
