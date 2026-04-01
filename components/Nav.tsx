"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { company } from "@/data/company";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/service-area", label: "Service Area" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#cc0000] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Dunavant%20Logo.png"
              alt="Dunavant Engineering & Construction, Inc."
              width={240}
              height={80}
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide uppercase font-medium transition-colors ${
                  pathname === link.href
                    ? "text-orange-300"
                    : "text-stone-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-2 bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium uppercase tracking-wide px-4 py-2 transition-colors"
            >
              Request a Bid
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-stone-300 hover:text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-stone-800 border-t border-stone-700">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-2 text-sm uppercase tracking-wide font-medium transition-colors ${
                  pathname === link.href ? "text-orange-300" : "text-stone-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-orange-600 text-white text-sm font-medium uppercase tracking-wide px-4 py-3 text-center"
            >
              Request a Bid
            </Link>
          </nav>
          <div className="px-4 py-2 border-t border-stone-700">
            <p className="text-stone-400 text-xs">{company.phone}</p>
          </div>
        </div>
      )}
    </header>
  );
}
