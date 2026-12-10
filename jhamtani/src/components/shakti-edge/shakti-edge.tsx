"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const POINTS = [
  "Encourage continuous learning.",
  "Empower women to lead with confidence.",
  "Create opportunities for growth at every stage.",
  "Upgrades women into higher earning roles.",
  "Develops the overall personality and confidence in working women.",
];

const IMAGES = [
  {
    src: "/assets/permission/shakti-edge-3.webp",
    alt: "Shakti Edge - Empowering Women. Enabling Leaders.",
  },
  {
    src: "/assets/permission/shakti-edge-2.webp",
    alt: "Shakti Edge - Team & Core Values",
  },
];

export default function ShaktiEdge() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
    setActiveIndex(0);

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;

      if (totalScrollable <= 0) {
        setActiveIndex(0);
        return;
      }

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setActiveIndex(progress < 0.5 ? 0 : 1);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    const t1 = setTimeout(handleScroll, 50);
    const t2 = setTimeout(handleScroll, 150);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <div ref={containerRef} className="relative w-full bg-[#EFECE6] h-[200vh]">
      <section className="sticky top-0 w-full text-[#2B2B2B] overflow-hidden h-screen pt-16 sm:pt-20 lg:pt-24 flex flex-col lg:flex-row">
        {/* Left Content Area */}
        <div className="w-full lg:w-1/2 flex justify-end h-full">
          <div className="w-full max-w-[640px] px-6 sm:px-10 lg:px-14 py-4 lg:py-6 flex flex-col justify-center h-full space-y-6 sm:space-y-8 overflow-y-auto lg:overflow-visible">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4 sm:space-y-5"
            >
              {/* Main Headline */}
              <motion.h1
                variants={itemVariants}
                className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] text-[#A0725B] font-light tracking-tight"
              >
                Empowering Women. <br />
                Enabling Leaders.
              </motion.h1>

              {/* Descriptive Intro Paragraph */}
              <motion.p
                variants={itemVariants}
                className="font-sans text-sm sm:text-[15px] text-[#2B2B2B]/90 leading-relaxed font-light max-w-lg"
              >
                A dedicated initiative focused on empowering women across Jhamtani through workshops, learning opportunities, leadership development and meaningful conversations.
              </motion.p>
            </motion.div>

            {/* Bullet Points List */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3.5 sm:space-y-4 pt-2 border-t border-[#2B2B2B]/10"
            >
              {POINTS.map((point, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex items-start gap-3.5 group"
                >
                  <span className="w-2 h-2 rounded-[2px] bg-[#A0725B] shrink-0 mt-2 transition-transform duration-300 group-hover:scale-125" />
                  <span className="font-sans text-sm sm:text-[15px] text-[#2B2B2B] font-normal leading-relaxed">
                    {point}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Right Side Image Banner Stack (Layered sliding curtain reveal) */}
        <div className="w-full lg:w-1/2 relative min-h-[300px] sm:min-h-[400px] lg:h-full overflow-hidden">
          {IMAGES.map((img, idx) => {
            const isPassed = idx < activeIndex;
            const isUpcoming = idx > activeIndex;

            return (
              <motion.div
                key={img.src}
                initial={false}
                animate={{
                  y: isUpcoming ? "100%" : "0%",
                  opacity: isUpcoming ? 0 : 1,
                  scale: isPassed ? 0.95 : 1,
                }}
                transition={{
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ zIndex: idx }}
                className="absolute inset-0 w-full h-full overflow-hidden"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={idx === 0}
                  className="object-cover object-center"
                />
                {idx > 0 && (
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/30 to-transparent pointer-events-none" />
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
