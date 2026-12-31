export type Screen = { src: string; alt: string };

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
  /** A real screenshot from the live site, in public/work. Leave out for systems that aren’t public. */
  screen?: Screen;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "arena",
    name: "Arena",
    kind: "B2C store",
    context: "Sportiff India",
    summary: "The online store for Arena swimwear and gear in India.",
    overview:
      "Arena sells swimwear and swimming gear online. I build and maintain the store, from the shopping pages to payments and delivery.",
    work: [
      { title: "Shopping flow", text: "The product pages, cart, checkout, customer accounts and order history." },
      { title: "Payment and delivery", text: "Online payments, parcel tracking, delivery dates and checking if we deliver to a PIN code." },
      { title: "Helping people choose", text: "Ratings, reviews and size suggestions on the product pages." },
      { title: "Offers and recovery", text: "Running offers, and reminding people about carts they left behind." },
      { title: "Speed and search", text: "I keep working on how it runs on phones, how fast it loads and how it shows up in search." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "MySQL", "Redis"],
    url: "https://arenasport.in",
    screen: { src: "/work/arena-home.webp", alt: "Arena home page on a desktop screen" },
    featured: true,
  },
  {
    slug: "admin-platform",
    name: "Admin platform",
    kind: "Internal system",
    context: "Sportiff India",
    summary: "Where the Sportiff team manages products, stock, orders, billing and shipping.",
    overview:
      "This is what the Sportiff team uses to run the business. Products, stock, online and shop orders, billing and reports are all in here.",
    work: [
      { title: "Product management", text: "Product details, sizes and measurements. Bulk changes can be done with import and export." },
      { title: "Inventory management", text: "Stock for every variant, and what’s available on each sales channel." },
      { title: "Order management", text: "Online and shop orders, with tracking, payment status and cancellations." },
      { title: "Point of sale", text: "The screen staff use to pick products, add the customer, make the bill and handle exchanges." },
      { title: "Customer management", text: "Customer profiles, past orders and what they’ve been doing on the site." },
      { title: "Shipping and settlement", text: "Managing deliveries, and matching the payments we receive with the orders." },
      { title: "Reporting", text: "Sales and customer reports, visitor numbers and abandoned carts." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Laravel", "MySQL", "Redis"],
    featured: true,
  },
  {
    slug: "sportsdrive-b2b",
    name: "SportsDrive B2B",
    kind: "Wholesale ordering",
    context: "Sportiff India",
    summary: "Where dealers and retailers log in and order in bulk.",
    overview:
      "Dealers don’t shop like regular customers. They order lots of sizes and variants together, so this site is built around quantities.",
    work: [
      { title: "Bulk ordering", text: "Picking variants, setting quantities and placing large orders." },
      { title: "Account access", text: "Login, registration and saved addresses." },
      { title: "Deals and checkout", text: "Deals that carry through to checkout." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Laravel", "MySQL"],
    url: "https://b2b.sportsdrive.in",
    screen: { src: "/work/b2b-login.webp", alt: "SportsDrive B2B dealer login page" },
    featured: true,
  },
  {
    slug: "sportsdrive",
    name: "SportsDrive",
    kind: "B2C store",
    context: "Sportiff India",
    summary: "Another Sportiff store for swimming and sports products, made for phones first.",
    overview:
      "SportsDrive is our second store for regular customers, and it’s designed for phones first. I build the shared components and the pages that take someone from browsing to checkout.",
    work: [
      { title: "Shared components", text: "The menu, collections, product cards and product pages." },
      { title: "Buying flow", text: "Login, cart, checkout, delivery options and customer accounts." },
      { title: "Integrations", text: "Payments, offers, product suggestions and stock." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "MySQL"],
    featured: true,
  },
  {
    slug: "tiffin-books",
    name: "Tiffin Books",
    kind: "Finance app",
    context: "Personal project",
    summary: "An accounts app I made for tiffin and hotel businesses.",
    overview:
      "Small food businesses can use Tiffin Books in place of a paper ledger. They enter the day’s sales, purchases and expenses, and it shows their profit.",
    work: [
      { title: "Daily records", text: "Adding sales, purchases and expenses, and filtering them later." },
      { title: "Dashboard", text: "Profit and transactions, on a phone or a computer." },
      { title: "Backend", text: "The REST APIs for transactions, analytics, login and account settings." },
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Render"],
    url: "https://tiffinbooks.vercel.app",
    screen: { src: "/work/tiffin-login.webp", alt: "Tiffin Books login page" },
    featured: true,
  },
  {
    slug: "hrms",
    name: "HRMS",
    kind: "HR management",
    context: "Internship, Hertzworkz",
    summary: "An HR system for clocking in, applying for leave, hiring and resignations.",
    overview:
      "A web app for everyday HR work. I built parts of the frontend and helped with the APIs.",
    work: [
      { title: "Employee workflows", text: "Onboarding, clocking in and out, leave, hiring and resignations." },
      { title: "Access control", text: "HR, managers and employees each see only what they need." },
      { title: "APIs", text: "APIs for employee records, attendance and leave approval." },
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Redux Toolkit", "Context API"],
    featured: false,
  },
  {
    slug: "doctor-appointment",
    name: "Doctor appointments",
    kind: "Booking system",
    context: "Internship, Hertzworkz",
    summary: "An app for looking up a doctor and booking an appointment.",
    overview:
      "Patients can look up doctors and book an appointment here. I worked on the screens and connected them to the backend.",
    work: [
      { title: "Booking interface", text: "The doctor information, patient and booking screens." },
      { title: "Integration", text: "Connecting the APIs and database, plus validation and testing." },
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
    featured: false,
  },
];
