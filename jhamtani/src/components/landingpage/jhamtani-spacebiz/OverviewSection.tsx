"use client";

import { motion } from "framer-motion";

export default function OverviewSection() {
  return (
    <section id="about" className="overview-luxury-section">
      <div className="wrap">
        <motion.div
          className="overview-content-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow */}
          <div className="overview-eyebrow-wrap">
            <span className="overview-eyebrow">OVERVIEW</span>
          </div>

          {/* Main Title with SEO Keywords */}
          <h1 className="overview-title">
            Premier Commercial Property in Baner
          </h1>

          {/* Description Paragraph with SEO Keywords (Normal weight - no bold) */}
          <p className="overview-desc">
            Discover Jhamtani Spacebiz Pune, a landmark commercial property in Baner setting new benchmarks for business excellence. Designed as the most prestigious commercial office space in baner, Jhamtani Spacebiz Baner seamlessly blends convenience, luxury, and modern architecture across 37 floors—creating an iconic destination where premier enterprises thrive.
          </p>

          {/* High-conversion Action Buttons */}
          <div className="overview-cta-row">
            <a href="#contact" className="btn solid overview-btn">
              Download Investment Deck
            </a>
            <a href="#contact" className="btn overview-btn">
              Schedule an Investor Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
