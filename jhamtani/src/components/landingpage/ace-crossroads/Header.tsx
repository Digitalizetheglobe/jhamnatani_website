"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { nav, site } from "@/components/landingpage/ace-crossroads/lib/data";
import { useEnquiry } from "./enquiry";
import { RollText } from "./ui";

export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src={tone === "light" ? "/assets/landingpage/ace-crossroads/images/logo_white.png" : "/assets/landingpage/ace-crossroads/images/logo_1.webp"}
        alt={site.name}
        width={220}
        height={120}
        priority
        className="h-11 w-auto object-contain sm:h-12"
      />
    </span>
  );
}

export default function Header() {
  const { open } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const renderLink = (n: (typeof nav)[number]) => (
    <a
      key={n.href}
      href={n.href}
      className={`group relative whitespace-nowrap py-1 transition-colors duration-300 hover:text-copper ${
        active === n.href ? (scrolled ? "font-medium text-copper" : "text-gold") : ""
      }`}
    >
      <RollText text={n.label} />
      <span
        className={`absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-all duration-300 ${
          scrolled ? "bg-copper" : "bg-gold"
        } ${active === n.href ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
      />
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-0 transition-[background-color,padding,box-shadow] duration-500 ease-luxe ${
        scrolled
          ? "bg-cream py-3.5 shadow-[0_4px_24px_rgba(25,31,38,0.06)]"
          : "bg-transparent py-6 shadow-none"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-8">
        {/* Left: Project Logo */}
        <a
          href="#home"
          aria-label={site.name}
          className="justify-self-start transition-opacity hover:opacity-80"
        >
          <Logo tone={scrolled ? "dark" : "light"} />
        </a>

        {/* Center (Desktop): Centered single-row navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden items-center justify-center gap-8 font-sans text-[15px] font-medium tracking-[0.03em] xl:flex 2xl:gap-10 2xl:text-[16px] ${
            scrolled ? "text-ink/85" : "text-white/95"
          }`}
        >
          {nav.map(renderLink)}
        </nav>

        {/* Right: Enquire CTA Button with arrow */}
        <div className="flex justify-end xl:justify-self-end">
          <button
            onClick={() => open()}
            className={`group inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-none border px-4 text-[10px] font-semibold uppercase leading-none tracking-widest transition-all duration-300 hover:-translate-y-0.5 sm:px-7 sm:text-[11px] ${
              scrolled
                ? "border-copper bg-copper text-white hover:bg-white hover:text-copper hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)]"
                : "border-white bg-white text-copper hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.45)]"
            }`}
          >
            <span className="sm:hidden">Enquire</span>
            <span className="hidden sm:inline-flex">
              <RollText text="Enquire Now" />
            </span>
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
