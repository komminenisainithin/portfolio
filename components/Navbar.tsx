"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

// Phones show the two links a visitor needs most; the rest of the page is one scroll.
const links = [
  { label: "About", id: "about", phone: false },
  { label: "What I Do", id: "capabilities", phone: false },
  { label: "Work", id: "work", phone: true },
  { label: "Experience", id: "experience", phone: false },
  { label: "Skills", id: "skills", phone: false },
  { label: "Contact", id: "contact", phone: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((id) => (id === entry.target.id ? "" : id));
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-page">
      <div className="shell flex h-16 items-center gap-3 sm:gap-6">
        <Link href="/" className="mr-auto whitespace-nowrap py-2 text-sm font-semibold sm:text-base">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="flex">
          {links.map(({ label, id, phone }) => {
            const current = pathname === "/" && active === id;
            return (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={current ? "location" : undefined}
                className={`nav-link px-2 py-2 text-sm font-medium transition-colors hover:text-ink active:text-ink md:px-3 ${
                  current ? "text-ink" : "text-muted"
                } ${phone ? "" : "max-md:hidden"} ${id === "work" ? "max-[359px]:hidden" : ""}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
