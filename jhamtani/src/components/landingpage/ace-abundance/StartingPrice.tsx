"use client";

import { useEffect, useRef, useState } from "react";

export default function StartingPrice() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative z-[30] py-12 sm:py-16 lg:py-20 bg-[#fbf8f2] border-t border-[#e2d9c8]/70 overflow-hidden"
    >
      <style>{`
        @keyframes orbitFloat {
          0%, 100% { transform: rotate(-5deg) scale(1); }
          50% { transform: rotate(-1.5deg) scale(1.025); }
        }
        @keyframes orbitDraw {
          0% { stroke-dashoffset: 1200; opacity: 0; }
          20% { opacity: 0.75; }
          100% { stroke-dashoffset: 0; opacity: 0.75; }
        }
        @keyframes waveDrift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(8px, -6px, 0) scale(1.03); }
        }
        .animate-orbit-ring {
          animation: orbitFloat 8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .animate-orbit-draw {
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          animation: orbitDraw 1.8s cubic-bezier(0.22, 1, 0.36, 1) 0.25s forwards;
        }
        .animate-wave-drift {
          animation: waveDrift 12s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <div
          className={`group/card relative bg-white border border-[#e2d9c8] hover:border-[#c5a880] rounded-md px-6 sm:px-12 lg:px-16 py-12 sm:py-16 shadow-sm hover:shadow-[0_20px_50px_rgba(168,136,79,0.12)] overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
            isVisible
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-12 scale-[0.97]"
          }`}
        >
          {/* Subtle Warm Gold Corner Waves with Gentle Drift */}
          <svg
            viewBox="0 0 500 260"
            fill="none"
            aria-hidden="true"
            className="animate-wave-drift pointer-events-none absolute -top-4 -left-6 w-[200px] sm:w-[320px] opacity-75"
          >
            <path
              d="M-10 -10 L420 -10 C340 90, 210 130, 95 150 C30 162, 5 205, -10 245 Z"
              fill="#f3ede1"
              fillOpacity="0.65"
            />
            <path
              d="M320 -10 C275 80, 165 125, 65 154 C20 168, 0 190, -10 225"
              stroke="#a8884f"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
          </svg>

          <svg
            viewBox="0 0 520 260"
            fill="none"
            aria-hidden="true"
            className="animate-wave-drift pointer-events-none absolute -bottom-4 -right-6 w-[220px] sm:w-[360px] opacity-75"
            style={{ animationDelay: "-6s" }}
          >
            <path
              d="M530 270 L60 270 C150 190, 260 140, 385 110 C460 92, 500 50, 530 10 Z"
              fill="#f3ede1"
              fillOpacity="0.65"
            />
            <path
              d="M170 270 C245 205, 340 155, 435 120 C485 102, 510 70, 530 30"
              stroke="#a8884f"
              strokeOpacity="0.32"
              strokeWidth="1"
            />
          </svg>

          {/* Subtle Shimmer Sweep Across Card on Hover */}
          <span className="pointer-events-none absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#a8884f]/[0.05] to-transparent -translate-x-full group-hover/card:translate-x-[250%] transition-transform duration-[1400ms] ease-out" />

          {/* Centered Content with Staggered Reveal */}
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <span
              className={`block text-xs font-medium uppercase tracking-[0.25em] text-[#A0725B] mb-2.5 transition-all duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Starting Price
            </span>

            {/* Hero Price + Animated Orbital Ring */}
            <div
              className={`relative inline-flex items-center justify-center px-8 sm:px-14 py-3 sm:py-4 my-2 transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95"
              }`}
            >
              <svg
                viewBox="0 0 640 200"
                fill="none"
                aria-hidden="true"
                className="animate-orbit-ring pointer-events-none absolute inset-0 w-full h-full overflow-visible"
              >
                <path
                  d="M 88 122 C 25 148, 36 184, 175 186 C 340 189, 558 148, 594 86 C 618 44, 560 18, 455 24"
                  stroke="#a8884f"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  className={isVisible ? "animate-orbit-draw" : "opacity-0"}
                />
                <circle
                  cx="116"
                  cy="182"
                  r="4"
                  fill="#a8884f"
                  className={`transition-opacity duration-700 delay-700 ${
                    isVisible ? "opacity-100 animate-pulse" : "opacity-0"
                  }`}
                />
                <circle
                  cx="548"
                  cy="144"
                  r="3"
                  fill="#a8884f"
                  className={`transition-opacity duration-700 delay-700 ${
                    isVisible ? "opacity-100 animate-pulse" : "opacity-0"
                  }`}
                />
              </svg>

              <h2 className="relative z-10 font-serif text-5xl sm:text-6xl lg:text-[4.75rem] font-normal tracking-[0.03em] text-[#26231f] leading-none transition-transform duration-500 group-hover/card:scale-[1.02]">
                <span className="text-[#a8884f]">₹</span> 2.05 CR
                <sup className="text-[0.52em] top-[-0.42em] ml-0.5 text-[#a8884f]">*</sup>
              </h2>
            </div>

            <p
              className={`text-xs sm:text-sm text-[#6f685c] tracking-wide mt-4 mb-7 transition-all duration-700 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Ultra-Luxury 3, 4 &amp; 4.5 BHK Residences · Mundhwa, Pune
            </p>

            <div
              className={`transition-all duration-700 delay-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-modal"))}
                className="group relative inline-flex items-center justify-center gap-2.5 bg-[#26231f] text-white px-7 py-3 rounded-full text-[0.72rem] tracking-[0.16em] font-medium uppercase overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                <span className="relative z-10">Enquire Now</span>
                <span className="relative z-10 text-sm transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
