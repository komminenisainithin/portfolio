export type Capability = {
  title: string;
  text: string;
  points: string[];
};

export const capabilities: Capability[] = [
  {
    title: "Backend and data",
    text: "I write the Laravel and Node.js code that decides what’s in stock, what an order costs and who is allowed to change it.",
    points: ["REST APIs with validation and role-based access", "Indexing, query optimization and Redis caching", "Background jobs and webhooks"],
  },
  {
    title: "Frontend and product",
    text: "I build in Next.js and TypeScript. Some of it is for customers shopping on their phones, and some is for staff who have the admin panel open all day.",
    points: ["Mobile-first storefronts and checkout", "Admin screens, dashboards and reports", "Reusable components and validated forms"],
  },
  {
    title: "Integrations and AI",
    text: "I connect payment, courier and address services to our own system, so staff don’t have to switch between websites.",
    points: ["HDFC payments, verification and settlement", "BlueDart labels, pickups and tracking", "OpenAI API and AI-assisted development"],
  },
  {
    title: "Deployment and support",
    text: "I review code, test it on staging and put it live. If it breaks later, I help fix it.",
    points: ["Linux servers with Nginx, PM2 and Supervisor", "Staging and production releases", "Server log investigation and fixes"],
  },
];

export const processSteps = [
  { title: "Understand the problem", text: "I talk to the people who use the system first. They know what slows them down and where stock or orders go wrong." },
  { title: "Plan the work", text: "I work out what data is involved, then break the job into parts I can finish and release one at a time." },
  { title: "Choose the tools", text: "Usually it’s Laravel or Node.js, Next.js, and MySQL or MongoDB. It depends on the job." },
  { title: "Build and review", text: "I keep changes small and review them before they move ahead. I use AI tools too, and I check that code the same way." },
  { title: "Ship it", text: "Everything goes to staging first. If it works properly there, it goes live." },
  { title: "Keep an eye on it", text: "After release I watch the logs and listen to what people say. There’s always something to fix or make better." },
];
