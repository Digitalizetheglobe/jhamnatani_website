"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { IMAGES } from "@/components/landingpage/ace-abundance/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hideNavbar, setHideNavbar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Hide navbar when inside full-screen Highlights or Gallery sections
      const fullScreenIds = ["highlights", "gallery"];
      const inFullScreen = fullScreenIds.some((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5;
      });
      setHideNavbar(inFullScreen);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Residences", href: "#residences" },
    { label: "Amenities", href: "#amenities" },
    { label: "Gallery", href: "#gallery" },
    { label: "Location", href: "#location" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      id="nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        hideNavbar
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      } ${
        scrolled
          ? "bg-[#fbf8f2] text-[#26231f] py-2.5 shadow-[0_1px_0_#e2d9c8]"
          : "bg-gradient-to-b from-black/60 via-black/25 to-transparent text-white py-4"
      }`}
      style={{
        paddingTop: `calc(${scrolled ? "10px" : "18px"} + env(safe-area-inset-top, 0px))`,
      }}
    >
      <div className="relative max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="#top" className="flex items-center group py-0.5 focus:outline-none shrink-0">
          <img
            src={scrolled ? IMAGES.logo : "/assets/landingpage/ace-abundance/logo-light.png"}
            alt="ACE ABUNDANCE Logo"
            className="h-11 sm:h-14 lg:h-16 w-auto object-contain transition-all duration-300 drop-shadow-md hover:opacity-95"
          />
        </Link>

        {/* Center: Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 text-[0.78rem] tracking-[0.1em] font-medium lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="opacity-90 hover:opacity-100 hover:text-[#a8884f] transition-all duration-300 drop-shadow-sm whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: Enquire Now CTA Button (both Mobile & Desktop — no hamburger) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-modal"))}
            className={`group relative inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 py-2.5 sm:px-7 sm:py-3 rounded-full text-[0.68rem] sm:text-[0.72rem] tracking-[0.16em] font-medium uppercase overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
              scrolled
                ? "bg-[#26231f] text-white"
                : "bg-white text-[#26231f]"
            }`}
          >
            <span
              className={`absolute inset-0 w-full h-full bg-gradient-to-r from-transparent ${
                scrolled ? "via-white/20" : "via-[#a8884f]/25"
              } to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out`}
            />
            <span className="relative z-10">Enquire Now</span>
            <span className="relative z-10 text-sm transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
