export type Project = {
  slug: string;
  name: string;
  kind: string;
  context: string;
  summary: string;
  overview: string;
  work: { title: string; text: string }[];
  stack: string[];
  url?: string;
  /** A real screenshot in public/work, or an illustration drawn in ProjectArt. */
  visual: { image: string } | { art: "admin" | "bulk" | "phones" | "attendance" | "booking" };
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "arena",
    name: "Arena",
    kind: "B2C store",
    context: "Sportiff India",
    summary: "A customer-facing store for swimming and sports products, from product listing to delivery tracking.",
    overview:
      "Arena sells swimming and sports products directly to customers. I develop and maintain the store, covering the shopping flow and the payment and delivery services it depends on.",
    work: [
      { title: "Shopping flow", text: "Product listing, product details, cart, checkout, customer accounts and order history." },
      { title: "Payment and delivery", text: "Online payments, shipment tracking, delivery estimates and PIN code validation." },
      { title: "Helping people choose", text: "Ratings, reviews and size recommendations on product pages." },
      { title: "Offers and recovery", text: "Promotional offers and abandoned cart recovery." },
      { title: "Speed and search", text: "Ongoing work on mobile responsiveness, performance and SEO." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "MySQL", "Redis"],
    url: "https://arenasport.in",
    visual: { image: "/work/arena.webp" },
    featured: true,
  },
  {
    slug: "admin-platform",
    name: "Admin platform",
    kind: "Internal system",
    context: "Sportiff India",
    summary: "One place to run products, stock, orders, customers, point of sale, shipping and settlements.",
    overview:
      "The admin platform is where the business runs its sales channels. It brings product data, stock, online and offline orders, retail billing and reporting into a single system.",
    work: [
      { title: "Product management", text: "Product data, size master and measurements, with import and export for bulk changes." },
      { title: "Inventory management", text: "Variant-level stock, validation and availability across sales channels." },
      { title: "Order management", text: "Online and offline orders, tracking, payment status and cancellations." },
      { title: "Point of sale", text: "Product selection, customer details, billing and exchanges for retail sales." },
      { title: "Customer management", text: "Profiles, order history, activity and customer journey tracking." },
      { title: "Shipping and settlement", text: "Logistics management, payment settlement and reconciliation." },
      { title: "Reporting", text: "Sales and customer reports, visitor analytics and abandoned cart recovery." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Laravel", "MySQL", "Redis"],
    visual: { art: "admin" },
    featured: true,
  },
  {
    slug: "sportsdrive-b2b",
    name: "SportsDrive B2B",
    kind: "Wholesale ordering",
    context: "Sportiff India",
    summary: "Bulk ordering for dealers, retailers and business customers, with variant selection and promotional deals.",
    overview:
      "Dealers and retailers order many sizes and variants at once. SportsDrive B2B gives them a login and an ordering flow built around quantities.",
    work: [
      { title: "Bulk ordering", text: "Variant selection, quantity management and order placement designed for large orders." },
      { title: "Account access", text: "Customer login, registration and address management." },
      { title: "Deals and checkout", text: "Promotional deals applied through to checkout." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Laravel", "MySQL"],
    url: "https://b2b.sportsdrive.in",
    visual: { art: "bulk" },
    featured: true,
  },
  {
    slug: "sportsdrive",
    name: "SportsDrive",
    kind: "B2C store",
    context: "Sportiff India",
    summary: "A mobile-first store for swimming and sports products, built from reusable components.",
    overview:
      "SportsDrive is a second consumer store, designed for phones first. I build its shared components and the path from product collection to checkout.",
    work: [
      { title: "Reusable interface", text: "Navigation, product collections, product cards and product detail pages." },
      { title: "Buying flow", text: "Authentication, cart, checkout, delivery options and customer accounts." },
      { title: "Integrations", text: "Payment gateway, promotional offers, recommendations and stock availability." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "MySQL"],
    visual: { art: "phones" },
    featured: true,
  },
  {
    slug: "tiffin-books",
    name: "Tiffin Books",
    kind: "Finance app",
    context: "My own product",
    summary: "Daily sales, purchases, expenses and profit for tiffin and hotel businesses.",
    overview:
      "Tiffin Books helps small food businesses keep their daily accounts in one dashboard instead of a paper ledger.",
    work: [
      { title: "Daily records", text: "Sales entries, purchase records and expense tracking with filtering." },
      { title: "Dashboard", text: "Profit and transaction analytics across phone and desktop." },
      { title: "Backend", text: "REST APIs for transactions, analytics, authentication and account settings, with protected routes." },
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Render"],
    url: "https://tiffinbooks.vercel.app",
    visual: { image: "/work/tiffin-books-login.webp" },
    featured: true,
  },
  {
    slug: "hrms",
    name: "HRMS",
    kind: "HR management",
    context: "Internship, Hertzworkz",
    summary: "Clock-in, leave, recruitment and resignation workflows for employees, managers and HR.",
    overview:
      "A web-based system for everyday employee administration. I built frontend modules and contributed to the APIs behind them.",
    work: [
      { title: "Employee workflows", text: "Onboarding, clock-in and clock-out, leave management, recruitment and resignation." },
      { title: "Access control", text: "Separate permissions for HR administrators, managers and employees." },
      { title: "APIs", text: "Endpoints for employee management, attendance processing and leave approval." },
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Redux Toolkit", "Context API"],
    visual: { art: "attendance" },
    featured: false,
  },
  {
    slug: "doctor-appointment",
    name: "Doctor appointments",
    kind: "Booking system",
    context: "Internship, Hertzworkz",
    summary: "A web application for finding doctor information and booking an appointment.",
    overview:
      "A booking application that connects patients with doctors. I contributed to its interfaces and their integration with the backend.",
    work: [
      { title: "Booking interface", text: "Screens for doctor information, patient interactions and appointment booking." },
      { title: "Integration", text: "API integration, database operations, validation and testing." },
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
    visual: { art: "booking" },
    featured: false,
  },
];
