"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function Overview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const [activePillar, setActivePillar] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 3D Perspective Card Tilt on Mouse Move
  const handleCardMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({
      x: Math.round(x * 14 * 10) / 10,
      y: Math.round(-y * 14 * 10) / 10,
    });
  }, []);

  const handleCardMouseLeave = useCallback(() => {
    setCardTilt({ x: 0, y: 0 });
  }, []);

  const pillars = [
    {
      num: "01",
      title: "Prime Strategic Connectivity",
      desc: "Coveted ACE Abundance Mundhwa location offering swift access to Kharadi IT hub, Koregaon Park lifestyle, and premier healthcare like Manipal Hospital.",
    },
    {
      num: "02",
      title: "Expansive Signature Residences",
      desc: "Generously proportioned 3, 4 & 4.5 Bed ultra-luxury homes among premier residential projects in Mundhwa, featuring private balconies and sunlit interiors.",
    },
    {
      num: "03",
      title: "Curated Balance & Well-Being",
      desc: "12+ bespoke lifestyle amenities at this Jhamtani Group residential project, including podcast studios, pickleball court, and a serene swimming lounge.",
    },
    {
      num: "04",
      title: "Bespoke Advisory & Support",
      desc: "Dedicated luxury relationship advisors offering private consultation previews, comprehensive floor plans, and transparent cost-sheets.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="relative z-10 py-12 sm:py-16 lg:py-20 bg-[#fbf8f2] text-[#26231f] overflow-hidden"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Top Heading with Scroll Reveal */}
        <div
          className={`text-center max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-12 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="block text-xs font-medium uppercase tracking-[0.25em] text-[#A0725B] mb-2.5">
            Overview
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#26231f] leading-[1.12] tracking-tight mb-4">
            ACE Abundance Mundhwa — <br className="hidden sm:inline" /> A Rarer Expression of Living.
          </h1>
          <p className="text-[#6f685c] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Standing apart among residential projects in Mundhwa, this signature Jhamtani Group residential project brings together expansive 3, 4 &amp; 4.5 BHK homes, prime East Pune connectivity, curated wellness amenities, and bespoke advisory.
          </p>
        </div>

        {/* 3-Column Layout with Interactive Staggered Entrance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (Slide in from Left) */}
          <div
            className={`lg:col-span-4 flex flex-col justify-between h-full space-y-8 sm:space-y-10 transition-all duration-1000 delay-150 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-serif font-normal text-[#26231f] leading-snug mb-4">
                A Signature Jhamtani Group Residential Project in Mundhwa
              </h2>
              <p className="text-[#6f685c] text-sm sm:text-base leading-relaxed mb-8">
                At ACE Abundance Mundhwa, finding your ideal home among residential projects in Mundhwa is seamless and inspiring. Guided by our four pillars—strategic connectivity, expansive residences, curated well-being, and dedicated support—every home reflects timeless craftsmanship.
              </p>
              
              {/* Luxury CTA Button with Shimmer Shine Effect */}
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-3 bg-[#26231f] text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-medium overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 hover:-translate-y-1"
              >
                {/* Sweeping Light Shine on Hover */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  About The Project
                </span>
                <span className="relative z-10 text-sm transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </a>
            </div>

            {/* Bottom Signature Credentials */}
            <div className="pt-6 border-t border-[#e2d9c8]/80">
              <span className="text-[0.7rem] uppercase tracking-widest text-[#6f685c] block mb-3.5 font-medium">
                Our Signature Credentials:
              </span>
              <div className="flex flex-wrap items-center gap-5 text-xs text-[#26231f]">
                <div className="flex items-center gap-2 font-sans font-medium text-[0.78rem] group/cred cursor-default hover:text-[#a8884f] transition-all duration-300 hover:-translate-y-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#a8884f] animate-pulse" />
                  <span>XO Signature</span>
                </div>
                <div className="flex items-center gap-2 font-sans font-medium text-[0.78rem] group/cred cursor-default hover:text-[#a8884f] transition-all duration-300 hover:-translate-y-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#a8884f]" />
                  <span>Jhamtani Group</span>
                </div>
                <div className="flex items-center gap-2 font-sans font-medium text-[0.78rem] group/cred cursor-default hover:text-[#a8884f] transition-all duration-300 hover:-translate-y-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#a8884f]" />
                  <span>MahaRERA Reg.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column: 3D Interactive Tilt Card with Luxury Glow */}
          <div
            className={`lg:col-span-4 flex justify-center transition-all duration-1000 delay-300 ease-out ${
              isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-12"
            }`}
          >
            <div
              className="relative w-full max-w-[420px] aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] rounded-md group cursor-pointer"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                perspective: "1000px",
              }}
            >
              {/* Ambient Gold Glow Behind Card */}
              <div className="absolute -inset-3 bg-gradient-to-r from-[#a8884f]/25 via-[#a8884f]/15 to-transparent rounded-md blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Inner 3D Tilt Wrapper */}
              <div
                className="w-full h-full rounded-md overflow-hidden shadow-2xl border-4 border-white bg-[#e6dfd0] transition-[transform,box-shadow] duration-200 ease-out group-hover:shadow-[0_25px_60px_rgba(38,35,31,0.22)]"
                style={{
                  transform: `rotateY(${cardTilt.x}deg) rotateX(${cardTilt.y}deg)`,
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
              >
                {/* Background Image with Parallax Zoom */}
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  style={{
                    backgroundImage: `url('/assets/landingpage/ace-abundance/the-signature-entrance.webp')`,
                  }}
                  role="img"
                  aria-label="The Signature Entrance at ACE Abundance"
                />

                {/* Dark Luxury Vignette Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-90" />

                {/* Top Floating Glass Badge */}
                <div className="absolute top-4 right-4 z-10 bg-black/40 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 text-white flex items-center gap-1.5 shadow-lg transform transition-transform duration-500 group-hover:scale-105">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ecd9ae] animate-ping" />
                  <span className="text-[0.62rem] uppercase tracking-widest font-medium text-white/95">
                    XO Signature
                  </span>
                </div>

                {/* Bottom Card Caption with Hover Shift */}
                <div className="absolute bottom-6 inset-x-6 text-white transform transition-transform duration-500 group-hover:-translate-y-1.5">
                  <span className="text-[0.68rem] uppercase tracking-widest text-[#ecd9ae] block mb-1 font-medium">
                    Grand Entrance
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl leading-tight block drop-shadow-md">
                    The Signature Arrival
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Distinct Key Pillars with Interactive Accents */}
          <div
            className={`lg:col-span-4 flex flex-col justify-between h-full transition-all duration-1000 delay-450 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="flex flex-col justify-between h-full space-y-3 sm:space-y-4">
              {pillars.map((pillar, idx) => {
                const isActive = activePillar === idx;
                return (
                  <div
                    key={pillar.num}
                    onMouseEnter={() => setActivePillar(idx)}
                    onMouseLeave={() => setActivePillar(null)}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                    className={`relative p-3.5 -mx-3 rounded-md cursor-default transition-all duration-400 group border-b border-[#e2d9c8] ${
                      isActive ? "bg-white/80 shadow-sm border-transparent" : "hover:bg-white/40"
                    }`}
                  >
                    {/* Header Row with Number, Title and Arrow */}
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-serif italic text-xs text-[#a8884f] font-semibold transition-colors duration-300 group-hover:text-[#26231f]">
                          {pillar.num}.
                        </span>
                        <h4 className="text-lg sm:text-xl font-serif text-[#26231f] font-normal transition-colors duration-300 group-hover:text-[#a8884f]">
                          {pillar.title}
                        </h4>
                      </div>
                      <span className="text-xs text-[#a8884f] transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 opacity-70 group-hover:opacity-100">
                        ↗
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#6f685c] leading-relaxed pl-6 transition-colors duration-300 group-hover:text-[#4a453e]">
                      {pillar.desc}
                    </p>

                    {/* Animated Gold Bottom Border Expansion on Hover */}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#a8884f] to-transparent rounded-full transform origin-left transition-transform duration-500 ease-out ${
                        isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                      }`}
                    />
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
