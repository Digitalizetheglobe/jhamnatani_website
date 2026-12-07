"use client";

import { amenityColumns } from "./lib/data";

// Interleave columns back into original 1..32 order for the single-row horizontal slider
const maxLen = Math.max(...amenityColumns.map((c) => c.length));
const allAmenities = [];
for (let i = 0; i < maxLen; i++) {
  for (let col = 0; col < amenityColumns.length; col++) {
    if (amenityColumns[col][i]) allAmenities.push(amenityColumns[col][i]);
  }
}

export default function Amenities() {
  // Duplicate once for a seamless infinite horizontal loop
  const loopItems = [...allAmenities, ...allAmenities];

  return (
    <section id="amenities" className="amenities-section" data-bg="#fbf8f3" data-ink="#1c1714">
      <div className="amenities-header">
        <span className="label">Amenities</span>
        <h2>Curated for Mindful Living</h2>
        <p>Explore world-class leisure, recreational, sports and wellness settings crafted for every generation.</p>
      </div>

      <div className="amenities-viewport" aria-label="Amenities horizontal slider">
        <div className="amenities-h-track">
          {loopItems.map((item, idx) => (
            <article key={`${item.name}-${idx}`} className="amenity-card">
              <div className="amenity-img-wrap">
                <img
                  src={item.src}
                  alt={item.name}
                  loading="lazy"
                  onError={(e) => {
                    if (item.fallback && e.currentTarget.src !== item.fallback) {
                      e.currentTarget.src = item.fallback;
                    }
                  }}
                />
              </div>
              <div className="amenity-info">
                <h3 className="amenity-name">{item.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
