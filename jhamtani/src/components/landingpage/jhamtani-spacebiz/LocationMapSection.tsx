"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";

export default function LocationMapSection() {
  return (
    <section id="location-map" className="loc-map-section">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="LOCATION MAP"
          title="Strategic Baner Road Location"
          sub="Centrally situated on Baner's most prominent commercial boulevard, seamlessly connected to Pune's leading business hubs and transit arteries."
        />

        {/* Full Width Location Map */}
        <motion.div
          className="loc-map-full-wrap"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loc-map-frame-full">
            <iframe
              src="https://maps.google.com/maps?q=266%2F1%2F3%2FB%2C+Baner+Road%2C+Kalpana+Nagar%2C+Pashan%2C+Pune+-+411045&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title="Jhamtani Spacebiz Location Map"
              className="loc-map-iframe"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
