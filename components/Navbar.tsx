"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import ThemeToggle from "@/components/ThemeToggle";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  ["Capabilities", "capabilities"],
  ["Work", "work"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Contact", "contact"],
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
    <header className="sticky top-0 z-10 border-b border-line bg-page/85 backdrop-blur-md">
      <div className="shell flex flex-wrap items-center gap-x-5 py-2">
        <Link href="/" className="mr-auto py-2 font-bold">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="-mx-1.5 flex max-sm:order-last max-sm:w-[calc(100%+0.75rem)] max-sm:justify-between">
          {links.map(([label, id]) => {
            const current = pathname === "/" && active === id;
            return (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={current ? "location" : undefined}
                className={`relative px-2 py-2 text-[0.8125rem] font-medium transition-colors sm:text-sm hover:text-ink sm:px-3 ${
                  current ? "text-brand" : "text-muted"
                }`}
              >
                {current && (
                  <motion.span
                    layoutId="nav-mark"
                    className="absolute inset-x-0 inset-y-0.5 rounded-full bg-soft"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{label}</span>
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
