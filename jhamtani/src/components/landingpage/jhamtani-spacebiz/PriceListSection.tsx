"use client";

import { motion } from "framer-motion";

export default function PriceListSection() {
  const handleOpenModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-enquire-modal"));
    }
  };

  return (
    <section id="pricing" className="investment-fit-section">
      <div className="wrap investment-fit-container">
        {/* Main Heading matching reference */}
        <motion.div
          className="investment-fit-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="investment-fit-title">
            Find your investment fit
          </h2>
        </motion.div>

        {/* Investment Spec Row (Carpet Range | 15 CR* Onwards) */}
        <motion.div
          className="investment-spec-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left Column: Carpet Range */}
          <div className="investment-stat-col left-col">
            <span className="investment-stat-label">Carpet Range</span>
            <span className="investment-stat-value">Starting 6266 sq ft</span>
          </div>

          {/* Vertical Divider Line */}
          <div className="investment-stat-divider" aria-hidden="true" />

          {/* Right Column: Price Onwards */}
          <div className="investment-stat-col right-col">
            <div className="investment-price-row">
              <span className="price-num">15 </span>
              <span className="price-cr">CR*</span>
              <span className="price-onwards"> Onwards</span>
            </div>
            <span className="investment-price-sub">( all inclusive )</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="investment-cta-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            onClick={handleOpenModal}
            className="investment-fit-btn"
          >
            <span>Request Detailed Breakdown</span>
            <span className="investment-btn-arrow" aria-hidden="true">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
