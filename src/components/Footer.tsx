import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-navy-950 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <Logo tone="light" />
        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <Link href="#about" className="cursor-pointer text-sm text-sand-100/60 hover:text-gold-400">
            About
          </Link>
          <Link href="#programs" className="cursor-pointer text-sm text-sand-100/60 hover:text-gold-400">
            Programs
          </Link>
          <Link href="#new-home" className="cursor-pointer text-sm text-sand-100/60 hover:text-gold-400">
            New Location
          </Link>
          <Link href="#contact" className="cursor-pointer text-sm text-sand-100/60 hover:text-gold-400">
            Contact
          </Link>
        </nav>
        <p className="text-xs text-sand-100/40">
          &copy; {new Date().getFullYear()} Atlantis Swim Club. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
