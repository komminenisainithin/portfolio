import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Navbar from "@/components/Navbar";
import ScrollMotion from "@/components/ScrollMotion";
import { profile } from "@/data/profile";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const title = `${profile.name}, ${profile.role}`;
const description =
  "I'm a full stack developer in Hyderabad. I work on online stores, B2B ordering, billing and admin systems using Next.js, TypeScript, Node.js and Laravel.";

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning data-astryx-theme="neutral" data-scroll-behavior="smooth" className={`${figtree.variable} antialiased`}>
      <head>
        {/* Applies a saved theme before first paint, and lets scroll reveals hide content only when scripts run. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.dataset.js="";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:bg-ink focus:px-4 focus:py-2 focus:text-page"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <ScrollMotion />
      </body>
    </html>
  );
}
