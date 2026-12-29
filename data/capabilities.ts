export type Capability = {
  scene: "backend" | "frontend" | "integrations" | "deploy";
  title: string;
  text: string;
  points: string[];
};

export const capabilities: Capability[] = [
  {
    scene: "backend",
    title: "Backend and data",
    text: "Laravel and Node.js services that hold the rules of the business: what is in stock, what an order costs, and who can change it.",
    points: ["REST APIs with validation and role-based access", "Indexing, query optimization and Redis caching", "Background jobs and webhooks"],
  },
  {
    scene: "frontend",
    title: "Frontend and product",
    text: "Next.js and TypeScript interfaces for two very different users: a customer on a phone and a team working in an admin panel all day.",
    points: ["Mobile-first storefronts and checkout", "Admin screens, dashboards and reports", "Reusable components and validated forms"],
  },
  {
    scene: "integrations",
    title: "Integrations and AI",
    text: "Outside services connected to daily work, so a payment, a shipment or an address check happens inside the same system.",
    points: ["HDFC payments, verification and settlement", "BlueDart labels, pickups and tracking", "OpenAI API and AI-assisted development"],
  },
  {
    scene: "deploy",
    title: "Deployment and support",
    text: "Code reviewed, tried on staging and released to production, then supported when something goes wrong.",
    points: ["Linux servers with Nginx, PM2 and Supervisor", "Staging and production releases", "Server log investigation and fixes"],
  },
];

export const processSteps = [
  { title: "Understand the problem", short: "Understand", text: "I start with the people who use the system: what slows them down, where stock or orders go wrong, and what a fix needs to change." },
  { title: "Plan the work", short: "Plan", text: "I map the data and the flow, then split the work into pieces that can be built and released separately." },
  { title: "Choose the tools", short: "Choose", text: "The stack follows the problem. Laravel, Next.js, Node.js and MySQL or MongoDB each earn their place for a reason." },
  { title: "Build and review", short: "Build", text: "I build in small changes and review code before it goes further, including code written with AI tools." },
  { title: "Ship it", short: "Ship", text: "Changes go to staging first. Once the workflow holds up there, they go to production." },
  { title: "Improve", short: "Improve", text: "I follow logs, reports and feedback after release. What they show becomes the next problem to understand." },
];
