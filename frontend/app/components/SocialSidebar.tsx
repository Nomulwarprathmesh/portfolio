"use client";

import Link from "next/link";
import { FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";

const socials = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/prathmesh-nomulwar-6b51902b4", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/Nomulwarprathmesh", label: "GitHub" },
  { icon: FaInstagram, href: "https://www.instagram.com/nomulwarprathmesh", label: "Instagram" },
  {
    icon: FaWhatsapp,
    href: `https://wa.me/918767778359?text=${encodeURIComponent(
      "Hi Prathmesh, I found your portfolio and wanted to connect!"
    )}`,
    label: "WhatsApp",
  },
  {
    icon: Mail,
    href: `mailto:nomulwarprathmesh@gmail.com?subject=${encodeURIComponent(
      "Let's Connect - Portfolio Inquiry"
    )}&body=${encodeURIComponent(
      "Hi Prathmesh,\n\nI found your portfolio and wanted to connect with you.\n\n"
    )}`,
    label: "Email",
  },
];

export default function SocialSidebar() {
  return (
    <div className="fixed right-8 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-6 lg:flex">
      {socials.map(({ icon: Icon, href, label }) => (
        <div key={label} className="group relative">
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4755A]/20 bg-white/70 text-[#D4755A] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4755A] hover:text-white hover:shadow-md"
          >
            <Icon className="h-5 w-5" />
          </Link>

          {/* Tooltip */}
          <span className="pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#1A1A1A] px-3 py-1.5 text-sm font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100">
            {label}
            <span className="absolute right-[-4px] top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#1A1A1A]" />
          </span>
        </div>
      ))}
    </div>
  );
}