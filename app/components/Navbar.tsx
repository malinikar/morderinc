import Image from "next/image";
import { navLinks } from "@/constants";

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-8 py-5 bg-black/95">
      <a href="/" className="flex items-center select-none">
        <Image src="/images/logo.png" alt="Morder Inc" width={110} height={55} className="object-contain" />
      </a>
      <ul className="hidden md:flex items-center gap-10 text-sm tracking-[0.2em] text-white/75">
        {navLinks.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="hover:text-white transition-colors">{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
