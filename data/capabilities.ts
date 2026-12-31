export type Capability = { title: string; text: string; points: string[] };

/** What a client can ask for. `points` are things already built in the projects in data/projects.ts. */
export const capabilities: Capability[] = [
  {
    title: "Admin panels and ERP",
    text: "One place for your team to manage the business, set up around how you already work.",
    points: ["Products, stock and orders", "Different access for each role", "Reports, import and export"],
  },
  {
    title: "HR systems",
    text: "For companies that want attendance, leave and staff records in one system.",
    points: ["Clock-in and clock-out", "Leave requests and approval", "Onboarding, hiring and resignations"],
  },
  {
    title: "Booking and appointment apps",
    text: "For clinics, or any business where customers need to book a time.",
    points: ["Doctor information", "Appointment booking", "Forms that check what people enter"],
  },
  {
    title: "Billing and accounts",
    text: "From a billing screen at the counter to a simple app for daily accounts.",
    points: ["Bills and exchanges", "Sales, purchases and expenses", "Profit at a glance"],
  },
  {
    title: "Online stores and B2B ordering",
    text: "A store for your customers, or a separate site where dealers can order in bulk.",
    points: ["Cart, checkout and offers", "Online payments", "Delivery and tracking"],
  },
  {
    title: "APIs and integrations",
    text: "If you already have a system, I can add to it or connect it to other services.",
    points: ["Payment gateways and couriers", "OTP login and maps", "OpenAI API"],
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
