"use client";

import { useState, useEffect, useRef } from "react";

interface AmenityItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

const ROW_1: AmenityItem[] = [
  {
    id: "amphitheatre",
    title: "Amphitheatre",
    category: "Culture & Performance",
    image: "/assets/landingpage/ace-abundance/Amphitheatre.jpg",
  },
  {
    id: "coworking",
    title: "Co-Working Space",
    category: "Work & Productivity",
    image: "/assets/landingpage/ace-abundance/Co-working-space.jpg",
  },
  {
    id: "multipurpose",
    title: "Multipurpose Hall",
    category: "Banquet & Celebrations",
    image: "/assets/landingpage/ace-abundance/Multipurpose-hall.jpg",
  },
  {
    id: "outdoor-gym",
    title: "Outdoor Gym",
    category: "Health & Fitness",
    image: "/assets/landingpage/ace-abundance/outdoor-gym.jpg",
  },
  {
    id: "movie-screening",
    title: "Outdoor Movie Screening",
    category: "Open Air Cinema",
    image: "/assets/landingpage/ace-abundance/Outdoor-movie-screening.jpg",
  },
];

const ROW_2: AmenityItem[] = [
  {
    id: "pickleball",
    title: "Pickleball Court",
    category: "Sports & Recreation",
    image: "/assets/landingpage/ace-abundance/Pickleball-court.jpg",
  },
  {
    id: "senior-lounge",
    title: "Senior Citizen Lounge",
    category: "Serenity & Relaxation",
    image: "/assets/landingpage/ace-abundance/Senior-Citizen-Lounge.jpg",
  },
  {
    id: "terrace-cafe",
    title: "Terrace Cafe",
    category: "Skyline Socials",
    image: "/assets/landingpage/ace-abundance/terrace-cafe.jpg",
  },
  {
    id: "yoga-meditation",
    title: "Yoga & Meditation",
    category: "Mindfulness & Zen",
    image: "/assets/landingpage/ace-abundance/yoga-mediantion.jpg",
  },
  {
    id: "swimming-pool",
    title: "Swimming Pool",
    category: "Infinity Oasis",
    image: "/assets/landingpage/ace-abundance/swimming -pool.jpg",
  },
];

export default function Amenities() {
  const [hoveredRow1, setHoveredRow1] = useState<number | null>(null);
  const [hoveredRow2, setHoveredRow2] = useState<number | null>(null);

  // Scroll reveal visibility
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="amenities"
      ref={sectionRef}
      className="relative z-[30] py-12 sm:py-16 lg:py-20 bg-[#f3ede1] overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-12 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="block text-xs font-medium uppercase tracking-[0.25em] text-[#A0725B] mb-2.5">
            Amenities
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#26231f] font-normal tracking-tight">
            A Private World of Indulgence.
          </h2>
        </div>

        {/* 
          MOBILE VIEW (< sm): Clean 2-column grid so all 10 cards & full titles are crisp without truncation
        */}
        <div className="grid grid-cols-2 gap-3 sm:hidden">
          {[...ROW_1, ...ROW_2].map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[4/5] rounded-md overflow-hidden shadow-md border border-[#e2d9c8]/80"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 z-10">
                <p className="text-[0.6rem] text-[#c5a880] tracking-wider uppercase font-medium mb-0.5">
                  {item.category}
                </p>
                <h3 className="font-serif text-sm text-white font-normal leading-snug drop-shadow-md">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* 
          TABLET & DESKTOP VIEW (>= sm): 2 ROWS x 5 COLUMNS ACCORDION
          Inactive: 5 equal columns per row
          Hover Row 1: Hovered expands, siblings shrink, Row 2 stays untouched
          Hover Row 2: Hovered expands, siblings shrink, Row 1 stays untouched
        */}
        <div className="hidden sm:block space-y-5 lg:space-y-6">
          {/* ROW 1 (5 COLUMNS) */}
          <div
            className={`transition-all duration-1000 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div
              className="flex gap-3 sm:gap-4 lg:gap-5 w-full h-[240px] sm:h-[290px] lg:h-[340px] overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 scrollbar-none"
              onMouseLeave={() => setHoveredRow1(null)}
            >
              {ROW_1.map((item, idx) => {
                const isHovered = hoveredRow1 === idx;
                const hasSiblingHovered = hoveredRow1 !== null && !isHovered;

                let flexStyle = "1 1 0%";
                if (isHovered) flexStyle = "3.2 1 0%";
                else if (hasSiblingHovered) flexStyle = "0.7 1 0%";

                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredRow1(idx)}
                    style={{
                      flex: flexStyle,
                      transition: "flex 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
                      willChange: "flex-grow",
                    }}
                    className="group relative min-w-[130px] sm:min-w-0 h-full rounded-md overflow-hidden cursor-pointer shadow-md hover:shadow-2xl border border-[#e2d9c8]/80 hover:border-[#c5a880] transition-[border-color,box-shadow] duration-500"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 group-hover:from-black/95 group-hover:via-black/45 transition-all duration-500" />

                    {/* Bottom Details */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 lg:p-6 z-10 flex flex-col justify-end">
                      <h3 className="font-serif text-sm sm:text-base lg:text-2xl text-white font-normal leading-tight drop-shadow-md whitespace-nowrap overflow-hidden text-ellipsis">
                        {item.title}
                      </h3>
                      <p
                        className={`text-[0.7rem] sm:text-xs text-[#c5a880] tracking-wider uppercase font-medium mt-1 transition-all duration-500 ${
                          isHovered
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2 pointer-events-none"
                        }`}
                      >
                        {item.category}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ROW 2 (5 COLUMNS) */}
          <div
            className={`transition-all duration-1000 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div
              className="flex gap-3 sm:gap-4 lg:gap-5 w-full h-[240px] sm:h-[290px] lg:h-[340px] overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 scrollbar-none"
              onMouseLeave={() => setHoveredRow2(null)}
            >
              {ROW_2.map((item, idx) => {
                const isHovered = hoveredRow2 === idx;
                const hasSiblingHovered = hoveredRow2 !== null && !isHovered;

                let flexStyle = "1 1 0%";
                if (isHovered) flexStyle = "3.2 1 0%";
                else if (hasSiblingHovered) flexStyle = "0.7 1 0%";

                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredRow2(idx)}
                    style={{
                      flex: flexStyle,
                      transition: "flex 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
                      willChange: "flex-grow",
                    }}
                    className="group relative min-w-[130px] sm:min-w-0 h-full rounded-md overflow-hidden cursor-pointer shadow-md hover:shadow-2xl border border-[#e2d9c8]/80 hover:border-[#c5a880] transition-[border-color,box-shadow] duration-500"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 group-hover:from-black/95 group-hover:via-black/45 transition-all duration-500" />

                    {/* Bottom Details */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 lg:p-6 z-10 flex flex-col justify-end">
                      <h3 className="font-serif text-sm sm:text-base lg:text-2xl text-white font-normal leading-tight drop-shadow-md whitespace-nowrap overflow-hidden text-ellipsis">
                        {item.title}
                      </h3>
                      <p
                        className={`text-[0.7rem] sm:text-xs text-[#c5a880] tracking-wider uppercase font-medium mt-1 transition-all duration-500 ${
                          isHovered
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2 pointer-events-none"
                        }`}
                      >
                        {item.category}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
