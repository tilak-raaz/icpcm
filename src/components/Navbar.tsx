"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Flat navigation links mapping directly to homepage sections
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Call For Papers", href: "#call-papers" },
    { name: "Speakers", href: "#speakers" },
    { name: "Sponsorship", href: "#sponsorship-details" },
    { name: "Dates", href: "#dates" },
    { name: "Committee", href: "#team" },
    { name: "Publications", href: "#publications" },
    { name: "Venue", href: "#venue" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="absolute top-0 z-50 w-full bg-black/15 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="logo w-10 h-10 flex items-center justify-center rounded-md overflow-hidden shadow-md">
                <Image
                  src="/favicon.jpg"
                  width={40}
                  height={40}
                  alt="ICPCM Logo"
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-xl text-white whitespace-nowrap drop-shadow-md">
                ICPCM <span className="text-white/80">2026</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-4 xl:space-x-5 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white/90 hover:text-white hover:underline decoration-2 underline-offset-4 font-medium transition-all text-xs xl:text-sm whitespace-nowrap drop-shadow-sm"
              >
                {link.name}
              </Link>
            ))}


          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-200 focus:outline-none p-2 drop-shadow-md"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-none absolute top-[64px] w-full shadow-2xl left-0 rounded-b-2xl">
          <div className="px-4 pt-2 pb-6 space-y-1 max-h-[calc(100vh-64px)] overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-[#AE0012] hover:bg-gray-50 border-b border-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}

          </div>
        </div>
      )}
    </nav>
  );
}
