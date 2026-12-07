"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "./Icons";

interface OverviewSpacesSectionProps {
  onOpenEnquiry: (context?: { title?: string; preference?: string; message?: string }) => void;
}

const SPACE_VISUALS: Record<string, { image: string; alt: string }> = {
  "boutique-office": {
    image: "/assets/landingpage/biz-one/biz-one/img-01.png",
    alt: "Boutique Office Suites and Grand Italian Marble Lobby at Jhamtani Bizone",
  },
  "corporate-office": {
    image: "/assets/landingpage/biz-one/biz-one/img-02.png",
    alt: "Corporate Executive Offices and 6th-Floor Deck at Jhamtani Bizone",
  },
  "high-street-retail": {
    image: "/assets/landingpage/biz-one/biz-one/img-03.png",
    alt: "High-Street Retail Spaces with Dual-Street Exposure at Jhamtani Bizone",
  },
  "double-height-showrooms": {
    image: "/assets/landingpage/biz-one/biz-one/banner-tab.png",
    alt: "Double-Height Showrooms at Jhamtani Bizone",
  },
};

export default function OverviewSpacesSection({ onOpenEnquiry }: OverviewSpacesSectionProps) {
  const slides = BIZONE_DATA.overviewSlides;
  const [slideIndex, setSlideIndex] = useState(0);
  const [filter, setFilter] = useState<"All" | "Workspaces" | "Retail">("All");
  const [activeSpaceId, setActiveSpaceId] = useState<string>(
    BIZONE_DATA.spaceTypologies[0].id
  );
  const overviewScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const handleScroll = () => {
      if (!overviewScrollRef.current) return;
      const { top, height } = overviewScrollRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollableDistance = height - windowHeight;
      if (scrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, -top / scrollableDistance));
      overviewScrollRef.current.style.setProperty("--progress", progress.toString());
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const filteredTypologies =
    filter === "All"
      ? BIZONE_DATA.spaceTypologies
      : BIZONE_DATA.spaceTypologies.filter((s) => s.category === filter);

  const activeSpace =
    filteredTypologies.find((s) => s.id === activeSpaceId) ?? filteredTypologies[0];

  return (
    <section
      id="overview"
      className="relative text-[#191F26] "
    >
      {/* Part 1: Scroll-Animated Architectural Overview Showcase (CareersSection style) */}
      <div
        ref={overviewScrollRef}
        className="relative py-12 sm:py-16 lg:py-0 lg:h-[240vh]"
        style={{ "--progress": "0" } as React.CSSProperties}
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `
            @media (min-width: 1024px) {
              .overview-image-scroll-anim {
                top: calc(var(--progress) * 12vh);
                left: calc(var(--progress) * 4vw);
                width: calc(100% - (var(--progress) * 54%));
                height: calc(100% - (var(--progress) * 24%));
                border-radius: 0;
              }
              .overview-text-scroll-anim {
                opacity: calc(var(--progress) * 3 - 1);
                transform: translateY(calc((1 - var(--progress)) * 40px));
              }
            }
          `,
          }}
        />

        <div className="relative lg:sticky lg:top-0 min-h-auto lg:h-screen w-full lg:overflow-hidden flex flex-col lg:flex-row items-center justify-center lg:justify-end px-5 sm:px-8 lg:px-0 max-w-7xl lg:max-w-none mx-auto">
          {/* Left Side: Full-Bleed to Left-Docked Scroll-Animated Visual Showcase */}
          <div className="relative w-full max-w-3xl lg:max-w-none aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto rounded-none lg:absolute z-10 origin-center lg:origin-left overview-image-scroll-anim transition-none overflow-hidden shadow-2xl mb-8 sm:mb-10 lg:mb-0 bg-[#191F26]">
            {slides.map((item, idx) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-all duration-700 ease-out ${idx === slideIndex
                  ? "opacity-100 scale-100 z-10"
                  : "opacity-0 scale-105 z-0 pointer-events-none"
                  }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 100vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            ))}

            {/* <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/85 via-transparent to-[#111622]/15 z-20 pointer-events-none" /> */}
            {/*  */}
            {/* <div
              className="absolute right-3.5 top-1/2 -translate-y-1/2 z-30 pointer-events-none"
              style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-white/65">
                Artistic Impression
              </span>
            </div> */}

            {/* Bottom Controls + Compact Thumbnail Strip Overlaid Cleanly Inside Frame */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-30 flex flex-col gap-3.5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C5A880] block">
                    0{slideIndex + 1} / 0{slides.length}
                  </span>
                  <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-white mt-0.5 leading-tight">
                    {slides[slideIndex].caption}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    aria-label="Previous overview image"
                    className="w-10 h-10 rounded-full bg-[#111622]/60 backdrop-blur-md border border-[#C5A880]/40 hover:bg-[#A0725B] text-white hover:text-[#111622] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeftIcon className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
                    aria-label="Next overview image"
                    className="w-10 h-10 rounded-full bg-[#111622]/60 backdrop-blur-md border border-[#C5A880]/40 hover:bg-[#A0725B] text-white hover:text-[#111622] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 max-w-xs sm:max-w-sm">
                {slides.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Select overview slide ${idx + 1}: ${item.caption}`}
                    className={`relative h-11 sm:h-14 rounded-none overflow-hidden border transition-all cursor-pointer ${idx === slideIndex
                      ? "border-[#A0725B] ring-1 ring-[#A0725B] opacity-100"
                      : "border-white/25 opacity-65 hover:opacity-100"
                      }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Revealed Bizone Editorial Pillar */}
          <div className="w-full lg:w-1/2 p-0 sm:p-4 lg:p-14 xl:p-16 flex flex-col justify-center z-0 relative h-auto lg:h-full space-y-6 overview-text-scroll-anim">
            <div className="inline-flex items-center gap-2 text-[#A0725B] font-mono text-[11px] uppercase tracking-[0.22em]">

              <span>Holistic Commercial Ecosystem</span>
            </div>

            <h2 className="font-serif font-light text-4xl sm:text-5xl leading-[1.08] text-[#191F26]">
              Where Ambition Meets{" "}
              <span className="italic text-[#A0725B]">Centre Stage.</span>
            </h2>

            <p className="text-[15px] leading-relaxed text-[#4E555E] font-normal max-w-xl">
              {BIZONE_DATA.hero.description}
            </p>

            <div className="space-y-3 pt-1">
              {[
                "Grand Italian marble entrance lobby crafted to impress every visitor",
                "Meeting & conference rooms, breakout spaces, and an open-air 6th floor deck",
                "Dual-street exposure paired with double-height retail frontage",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3 text-sm text-[#353B43]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#A0725B]/15 border border-[#A0725B]/50 text-[#A0725B] flex items-center justify-center shrink-0">
                    <CheckIcon className="w-3 h-3" />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    title: "Schedule a Site Visit",
                    message:
                      "I would like to explore the commercial ecosystem at Jhamtani Bizone (Kokane Chowk, Pimple Saudagar).",
                  })
                }
                className="inline-flex items-center gap-3 cursor-pointer group w-fit"
              >
                <span className="text-[#191F26] font-semibold text-xs uppercase tracking-[0.18em] group-hover:text-[#A0725B] transition-colors">
                  Explore Jhamtani Bizone
                </span>
                <span className="w-9 h-9 rounded-full bg-[#191F26] group-hover:bg-[#A0725B] text-[#C5A880] group-hover:text-[#111622] flex items-center justify-center transition-all group-hover:translate-x-1 shadow-sm">
                  <ArrowUpRightIcon className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      
    </section>
  );
}
