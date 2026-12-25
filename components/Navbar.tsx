import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/experience">Experience</Link>
      <Link href="/skills">Skills</Link>
      <Link href="/experience">Experience</Link>
    </div>
  );
}