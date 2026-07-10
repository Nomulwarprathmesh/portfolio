"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
  { label: "Work", href: "/#work" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  if (pathname === "/about") {
    return null;
  }

  return (
    <header>
      <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Logo */}
        <div className="-translate-y-4 flex min-w-0 items-center">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-16">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[20px] font-semibold tracking-wide text-[#1A1A1A] transition-colors duration-300 hover:text-[#D4755A]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Hire Me Button */}
        <Link
          href="/#contact"
          className="hidden md:flex ml-8 h-14 min-w-42.5 items-center justify-center rounded-xl bg-[#D4755A] text-[18px] font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#C86549] hover:shadow-lg"
        >
          Hire Me
        </Link>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="space-y-5 px-6 py-6">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-lg font-semibold text-[#1A1A1A]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              className="flex h-12 w-full items-center justify-center rounded-xl bg-[#D4755A] font-semibold text-white"
            >
              Hire Me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
