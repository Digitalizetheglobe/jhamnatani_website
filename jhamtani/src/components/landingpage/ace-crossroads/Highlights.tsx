"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { scrollToTarget } from "./ScrollFX";
import { SectionHeading } from "./ui";

type HighlightItem = {
  feature: string;
  details: string;
  category: string;
  headline: string;
  description: string;
};

const projectHighlights: HighlightItem[] = [
  {
    feature: "Land Parcel",
    details: "5 Acres",
    category: "Development Scale",
    headline: "Expansive 5 Acre High Street Plaza.",
    description:
      "A thoughtfully planned commercial destination spread across 5 acres at Thergaon, Pune, near Wakad.",
  },
  {
    feature: "Total Retail Shops",
    details: "44",
    category: "Retail Inventory",
    headline: "44 High Visibility Retail Spaces.",
    description:
      "Curated retail outlets distributed evenly across Ground and Upper Ground floors for vibrant footfall.",
  },
  {
    feature: "Premium Showrooms",
    details: "7",
    category: "Flagship Presence",
    headline: "7 Dedicated Flagship Showrooms.",
    description:
      "Statement showroom units crafted for anchor brands seeking an unmistakable high street presence.",
  },
  {
    feature: "Ground Floor Shops",
    details: "22",
    category: "Ground Level",
    headline: "22 Direct Street Access Shops.",
    description:
      "Ground floor retail outlets offering effortless walk in convenience along the main commercial plaza.",
  },
  {
    feature: "Upper Ground Floor Shops",
    details: "22",
    category: "Upper Ground Level",
    headline: "22 Elevated High Street Shops.",
    description:
      "Upper ground floor retail spaces designed with clear sightlines and inviting pedestrian circulation.",
  },
  {
    feature: "Prominent Frontage",
    details: "45 metres",
    category: "Street Visibility",
    headline: "Commanding 45 Metre Frontage.",
    description:
      "Wide, uninterrupted frontage ensuring your brand signage and storefronts stand out along the corridor.",
  },
  {
    feature: "Showroom Height",
    details: "28 feet",
    category: "Vertical Volume",
    headline: "Impressive 28 Feet Showroom Height.",
    description:
      "Double volume showroom architecture engineered for grand interior displays and bold brand storytelling.",
  },
  {
    feature: "Retail Height",
    details: "14 feet",
    category: "Retail Proportions",
    headline: "Spacious 14 Feet Retail Height.",
    description:
      "Generous floor to ceiling clearance creating an open, comfortable and refined shopping atmosphere.",
  },
  {
    feature: "Showroom Frontage",
    details: "9 metres",
    category: "Showroom Glazing",
    headline: "9 Metre Wide Showroom Frontage.",
    description:
      "Expansive facade glazing per showroom maximizing visual appeal from the approach and promenade.",
  },
  {
    feature: "Retail Frontage",
    details: "15 metres",
    category: "Retail Exposure",
    headline: "Planned 15 Metre Retail Frontage.",
    description:
      "Thoughtfully proportioned retail frontage built to invite steady customer engagement.",
  },
  {
    feature: "Open Corridor",
    details: "6 metres",
    category: "Promenade Design",
    headline: "Wide 6 Metre Open Corridor.",
    description:
      "Generous open air walkways ensuring relaxed movement and unobstructed views of every storefront.",
  },
  {
    feature: "Expected Possession",
    details: "2030",
    category: "Project Timeline",
    headline: "Expected Possession by 2030.",
    description:
      "A Grade A commercial address in Thergaon, Pune, planned for long term business and retail growth.",
  },
];

export default function Highlights() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Sync active highlight card + subtle scrolling parallax on the background image
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const focusY = window.innerHeight * 0.46;
      let bestIdx = 0;
      let bestDist = Infinity;

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focusY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });

      setActive((prev) => (prev === bestIdx ? prev : bestIdx));

      // Gentle vertical parallax glide on the pinned background image as the section scrolls
      const sec = sectionRef.current;
      const bg = bgImgRef.current;
      if (sec && bg) {
        const dist = sec.offsetHeight - window.innerHeight;
        const p = dist > 0 ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / dist)) : 0;
        bg.style.transform = `translate3d(0, ${(p * -70).toFixed(1)}px, 0) scale(1.12)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const current = projectHighlights[active];

  const focusCard = (i: number) => {
    setActive(i);
    const el = cardRefs.current[i];
    if (el) scrollToTarget(el, -window.innerHeight * 0.32);
  };

  return (
    // Keep no overflow-hidden on the section so both the sticky background and sticky left column work smoothly
    <section
      id="highlights"
      ref={sectionRef}
      className="relative bg-black text-white"
    >
      {/* Scrolling / parallax full-bleed background image with low-opacity black overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={bgImgRef}
            className="absolute inset-0 will-change-transform"
            style={{ transform: "translate3d(0, 0px, 0) scale(1.12)" }}
          >
            <Image
              src="/assets/landingpage/ace-crossroads/images/3898_Ace_Ayodhya_Image_11.jpg.jpeg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          {/* Low-opacity black overlay so architectural background stays visible while white text reads clearly */}
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-12 sm:px-8 md:py-16">
        {/* Centered Header */}
        <SectionHeading
          center
          tone="dark"
          pureWhite
          eyebrow="Project Highlights"
          title="Every Detail Built"
          accent="for Commercial Presence."
          text="Scroll through the architectural specifications of ACE Crossroads Thergaon, engineered around prominent frontage, generous heights and effortless retail visibility."
        />

        {/* Split Sticky-Left (Open, No Box) + Scrolling-Right (Glassy Cards) */}
        <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-20">
          {/* Left Side: Sticky, borderless / not in a box, dynamically updating on scroll */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div key={active} className="animate-pop-in">
              <div className="font-serif text-[58px] leading-none text-white sm:text-[74px]">
                {current.details}
              </div>
              <div className="mt-3 text-[12px] font-bold uppercase tracking-[0.24em] text-white/80">
                {current.feature}
              </div>

              <h3 className="mt-6 max-w-md font-serif text-[28px] leading-[1.15] text-white sm:text-[36px]">
                {current.headline}
              </h3>
              <p className="mt-3.5 max-w-md text-[15px] font-light leading-relaxed text-white/85 sm:text-base">
                {current.description}
              </p>
            </div>
          </div>

          {/* Right Side: Vertically scrolling frosted-glass cards (active card lights up crisp white) */}
          <div className="w-full max-w-[440px] space-y-3.5 lg:ml-auto">
            {projectHighlights.map((item, i) => {
              const isActive = i === active;
              return (
                <button
                  key={item.feature}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => focusCard(i)}
                  className={`group flex w-full cursor-pointer items-center justify-between gap-6 border px-6 py-6 text-left transition-all duration-500 ease-out sm:px-8 sm:py-7 ${
                    isActive
                      ? "border-copper bg-white text-ink shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] lg:-translate-x-2"
                      : "border-white/30 bg-white/85 text-ink/80 backdrop-blur-md hover:border-copper/60 hover:bg-white hover:text-ink"
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`font-serif text-[34px] leading-none transition-colors duration-300 sm:text-[44px] ${
                        isActive ? "text-copper" : "text-ink/75 group-hover:text-copper"
                      }`}
                    >
                      {item.details}
                    </div>
                    <div
                      className={`mt-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                        isActive ? "text-ink" : "text-muted"
                      }`}
                    >
                      {item.feature}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                        isActive ? "text-copper" : "text-zinc-500"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        isActive ? "scale-125 bg-copper" : "bg-copper/30 group-hover:bg-copper"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
