"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import { CloseIcon, MenuIcon } from "./Icons";

interface NavbarProps {
  onOpenEnquiry: (context?: { title?: string; preference?: string; message?: string }) => void;
  onOpenVideo?: () => void;
  visible?: boolean;
}

const NAV_LINKS = [
  { label: "About", href: "#overview" },
  { label: "Connectivity", href: "#connectivity" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenEnquiry, visible = true }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-50 bg-white/86 backdrop-blur-md border-b border-[#191F26]/8 text-[#191F26] transition-all duration-500 ease-out ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* Left: Bizone Logo */}
        <a
          href="#abouthero"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 shrink-0"
        >
          <Image
            src={BIZONE_DATA.brand.logo}
            alt="Jhamtani Bizone Logo"
            width={200}
            height={100}
            priority
            className="h-14 sm:h-16 w-auto object-contain brightness-0"
          />
        </a>

        {/* Center: Primary Section Links */}
        <nav
          aria-label="Page sections"
          className="hidden xl:flex items-center gap-8 text-[12px] uppercase tracking-[0.16em] font-medium text-[#383F48]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#191F26] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#A0725B] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Let's Discuss CTA (Desktop) + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEnquiry({
                title: "Let's Connect.",
                message:
                  "I would like to discuss commercial office and retail opportunities at Jhamtani Bizone.",
              });
            }}
            className="hidden xl:inline-flex items-center text-[11.5px] font-bold tracking-[0.12em] uppercase px-[1.1rem] py-[0.55rem] rounded-full border border-[#191F26] bg-transparent text-[#191F26] hover:bg-[#191F26] hover:text-white transition-all duration-200 cursor-pointer"
          >
            Let&apos;s Discuss ↗
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#191F26] text-[#191F26] hover:bg-[#191F26] hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="w-4 h-4" />
            ) : (
              <MenuIcon className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Dropdown */}
      {mobileMenuOpen && visible && (
        <nav
          aria-label="Mobile page sections"
          className="xl:hidden px-6 pb-6 pt-2 bg-white/95 backdrop-blur-xl border-t border-[#191F26]/10 text-[#191F26]"
        >
          <div className="flex flex-col divide-y divide-[#191F26]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:text-[#A0725B] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[#A0725B]">→</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEnquiry({
                title: "Let's Connect.",
                message:
                  "I would like to discuss commercial office and retail opportunities at Jhamtani Bizone.",
              });
            }}
            className="mt-4 w-full py-3 rounded-full border border-[#191F26] bg-[#191F26] text-white hover:bg-[#A0725B] hover:border-[#A0725B] text-[11.5px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            Let&apos;s Discuss ↗
          </button>
        </nav>
      )}
    </header>
  );
}
