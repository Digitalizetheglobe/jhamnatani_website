"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface HighlightSlide {
  id: number;
  image: string;
  title: string;
  description: string;
}

const SLIDES: HighlightSlide[] = [
  {
    id: 1,
    image: "/assets/landingpage/ace-abundance/the-signature-entrance.webp",
    title: "Lobby & Arrival",
    description:
      "We design every entrance as a one-of-a-kind arrival experience creating a powerful sense of anticipation, beauty and belonging each time you come home.",
  },
  {
    id: 2,
    image: "/assets/landingpage/ace-abundance/the-open-air-happiness.webp",
    title: "Facade & Open Air",
    description:
      "Each residence features generous layouts, distinctive textures and a carefully curated material palette embracing open skies and enduring natural light.",
  },
  {
    id: 3,
    image: "/assets/landingpage/ace-abundance/the-zest-that-multiplies-smiles.webp",
    title: "Curated Recreation",
    description:
      "Vibrant lifestyle spaces, dynamic sports arenas and interactive children's zones crafted to multiply smiles and celebrate everyday balance.",
  },
  {
    id: 4,
    image: "/assets/landingpage/ace-abundance/the-dip-in-the-serene-blues.webp",
    title: "The Serene Blues",
    description:
      "Immerse yourself in crystal infinity waters and private poolside cabanas a calm wellness sanctuary where luxury is felt in every quiet moment.",
  },
];

export default function Highlights() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Pure 120fps GPU native scroll tracking
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!containerRef.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const container = containerRef.current;
          if (!container) return;

          const rect = container.getBoundingClientRect();
          const totalDistance = rect.height - window.innerHeight;

          if (totalDistance > 0) {
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(0.9999, scrolled / totalDistance));

            // Map progress evenly across the 4 slides
            const targetIndex = Math.min(
              SLIDES.length - 1,
              Math.floor(progress * SLIDES.length)
            );

            setActiveIndex(targetIndex);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Jump to specific slide or scroll to next section
  const goToSlide = useCallback((targetIndex: number) => {
    if (!containerRef.current) return;

    if (targetIndex >= SLIDES.length) {
      const resEl = document.getElementById("residences");
      if (resEl) resEl.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (targetIndex < 0) {
      const overEl = document.getElementById("overview");
      if (overEl) overEl.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const currentScrollY = window.scrollY;
    const containerTop = currentScrollY + rect.top;
    const totalDistance = container.offsetHeight - window.innerHeight;

    const targetScrollY =
      containerTop + ((targetIndex + 0.3) / SLIDES.length) * totalDistance;

    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  }, []);

  const handleNext = useCallback(() => {
    if (activeIndex < SLIDES.length - 1) {
      goToSlide(activeIndex + 1);
    } else {
      const resEl = document.getElementById("residences");
      if (resEl) resEl.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeIndex, goToSlide]);

  return (
    <section
      id="highlights"
      ref={containerRef}
      className="relative z-20 h-[460vh] bg-[#0c0c0c] text-white shadow-[0_-35px_80px_rgba(0,0,0,0.75)]"
    >
      {/* Preload images to eliminate decoding lag */}
      <div className="hidden" aria-hidden="true">
        {SLIDES.map((s) => (
          <img key={s.id} src={s.image} alt="" loading="eager" decoding="async" />
        ))}
      </div>

      {/* 
        FULL-SCREEN STICKY VIEWPORT ("त्याच जागेवर स्टिकी"):
        Remains 100% pinned full-screen at top: 0 while scrolling through all slides.
        As soon as the last slide finishes, Residences smoothly scrolls up over it.
      */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden select-none cursor-pointer"
        style={{ position: "sticky", top: 0 }}
        onClick={handleNext}
      >
        {/* Fullscreen Background Images with Cinematic Zoom-Out (No Vertical Scrolling) */}
        {SLIDES.map((slide, idx) => {
          let scaleStyle = "scale3d(1, 1, 1)";
          let opacityStyle = 1;
          let zIndex = 10;

          if (idx < activeIndex) {
            // Passed slide: gentle fade out without sliding
            scaleStyle = "scale3d(0.98, 0.98, 1)";
            opacityStyle = 0;
            zIndex = 0;
          } else if (idx > activeIndex) {
            // Upcoming slide: zoomed in waiting to zoom out on arrival
            scaleStyle = "scale3d(1.15, 1.15, 1)";
            opacityStyle = 0;
            zIndex = 5;
          } else {
            // Active slide: resting at scale 1 full opacity
            scaleStyle = "scale3d(1, 1, 1)";
            opacityStyle = 1;
            zIndex = 10;
          }

          return (
            <div
              key={slide.id}
              className="absolute inset-0"
              style={{
                transform: scaleStyle,
                opacity: opacityStyle,
                zIndex: zIndex,
                willChange: "transform, opacity",
                transition:
                  "transform 1400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 950ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${slide.image}')` }}
                role="img"
                aria-label={slide.title}
              />
              {/* Luxury Vignette & Dark Gradients */}
              <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/45" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/60" />
            </div>
          );
        })}

        {/* Thin Aesthetic Vertical Guide Line (Matching Video Reference) */}
        <div className="absolute top-0 bottom-0 left-6 sm:left-12 lg:left-20 w-[1px] bg-white/15 pointer-events-none z-30" />

        {/* Main Pinned Content Frame (extra bottom padding on mobile so text stays clear of Call/WhatsApp buttons) */}
        <div className="relative z-30 h-full w-full max-w-[1560px] mx-auto px-6 sm:px-12 lg:px-20 flex flex-col justify-end pt-14 pb-36 sm:pb-24 lg:py-20 pointer-events-none">
          {/* Bottom Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-end mb-4 sm:mb-8">
            {/* Left: Titles Sliding Vertically into the Exact Same Spot Across Full Viewport */}
            <div className="lg:col-span-7 pl-4 sm:pl-8">
              <div className="relative min-h-[80px] sm:min-h-[110px] lg:min-h-[140px]">
                {SLIDES.map((slide, idx) => {
                  let titleTransform = "translate3d(0, 0, 0)";
                  let titleOpacity = 1;

                  if (idx < activeIndex) {
                    // Outgoing title travels all the way UP across the screen
                    titleTransform = "translate3d(0, -95vh, 0)";
                    titleOpacity = 0;
                  } else if (idx > activeIndex) {
                    // Incoming title waits all the way DOWN below the screen
                    titleTransform = "translate3d(0, 95vh, 0)";
                    titleOpacity = 0;
                  }

                  return (
                    <div
                      key={slide.id}
                      className="absolute inset-0 flex items-center"
                      style={{
                        transform: titleTransform,
                        opacity: titleOpacity,
                        willChange: "transform, opacity",
                        transitionProperty: "transform, opacity",
                        transitionDuration: "1100ms",
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <h2 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif text-white tracking-tight leading-none drop-shadow-xl">
                        {slide.title}
                      </h2>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Description Text only - Animated with Staggered Entrance after Title */}
            <div className="lg:col-span-5 pl-4 sm:pl-8 lg:pl-0 pr-8 lg:pr-0 flex flex-col items-start lg:items-end text-left lg:text-right">
              <div className="max-w-md w-full">
                <div className="relative min-h-[90px] sm:min-h-[100px]">
                  {SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={slide.id}
                        className={`transition-all ${
                          isActive
                            ? "duration-700 delay-500 ease-out opacity-100 translate-y-0"
                            : "duration-250 delay-0 ease-in opacity-0 translate-y-6 pointer-events-none"
                        }`}
                        style={{
                          position: isActive ? "relative" : "absolute",
                          inset: 0,
                          willChange: "transform, opacity",
                        }}
                      >
                        <p className="text-white/85 text-sm sm:text-base lg:text-[1.05rem] font-normal leading-relaxed mb-6 drop-shadow-md">
                          {slide.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
