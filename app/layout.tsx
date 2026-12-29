import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Navbar from "@/components/Navbar";
import MotionProvider from "@/components/motion/MotionProvider";
import { profile } from "@/data/profile";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = `${profile.name}, ${profile.role}`;
const description =
  "Full stack developer in Hyderabad building e-commerce stores, B2B ordering, point of sale and admin systems with Next.js, TypeScript, Node.js and Laravel.";

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={`${archivo.variable} antialiased`}>
      <head>
        {/* Applies a saved theme before first paint, so the page never flashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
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
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
