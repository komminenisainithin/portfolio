import Link from "next/link";
import { profile } from "@/data/profile";

const links = [
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-water">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 py-2">
        <Link href="/" className="py-2 font-bold">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="-mx-2 flex max-sm:w-full max-sm:justify-between">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="px-2 py-2 text-sm text-muted transition-colors hover:text-ink sm:px-3">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
