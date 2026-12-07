"use client";

import SmoothImage from "./SmoothImage";
import { highlights, img } from "./lib/data";

export default function Highlights() {
  return (
    <section className="highlights" data-bg="#fbf8f3" data-ink="#1c1714">
      <div className="head">
        <p className="label">Project Highlights</p>
        <h2>Considered in Full</h2>
        <p>Thoughtful planning, personal privacy and well-being come together to shape a more balanced way of living.</p>
      </div>
      <div className="stagger">
        {highlights.map((h) => (
          <article key={h.key}>
            <div className="frame">
              <SmoothImage src={img[h.key]} alt={h.title} />
            </div>
            <div className="caption">
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="note">Artistic impressions</p>
    </section>
  );
}
