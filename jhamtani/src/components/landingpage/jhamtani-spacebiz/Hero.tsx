"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BannerLeadForm from "./BannerLeadForm";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <header ref={ref} className="hero">
      <div className="hero-bg">
        <img
          src="/assets/landingpage/jhamtani-spacebiz/hero-banner-new.jpg"
          alt="Jhamtani Spacebiz Banner"
          className="hero-banner-img hero-banner-img-1"
        />
      </div>

      {/* Hero Heading on Left Side: "Grade A commercial spaces in Baner" together */}
      <motion.div className="hero-copy-left" style={{ opacity: fade }}>
        <motion.div
          className="hero-headline-group"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.4, ease }}
        >
          <span className="hero-corner-text hero-line-1">Grade A commercial</span>
          <span className="hero-corner-text hero-line-2">spaces in Baner</span>
        </motion.div>
      </motion.div>

      {/* Docked Lead Form Touching Right Screen Edge */}
      <BannerLeadForm />
    </header>
  );
}
