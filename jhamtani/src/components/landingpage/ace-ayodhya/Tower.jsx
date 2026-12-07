"use client";

import SmoothImage from "./SmoothImage";
import useScrollVar from "./lib/useScrollVar";
import { ease, clamp } from "./lib/motion";
import { img } from "./lib/data";

// The picture widens as you scroll; t runs from 0 to 1
const shape = (t) => `inset(0 ${(16 * (1 - t)).toFixed(2)}%)`;

export default function Tower({ onEnquire }) {
  const ref = useScrollVar((p, el) => {
    el.querySelector(".tower-window").style.clipPath = shape(ease(clamp((p - 0.2) / 0.7)));
  }, 0.8, -0.1);

  return (
    <section ref={ref} className="tower" data-bg="#151d26" data-ink="#f4efe8">
      <div className="tower-copy">
        <h2>Thoughtfully Planned.<br />Naturally Balanced.</h2>
        <p>
          Ace Ayodhya brings together well-planned homes, natural light, privacy and everyday ease,
          complemented by spaces for wellness, recreation and community.
        </p>
        <div className="actions">
          <button className="btn solid" onClick={() => onEnquire("Site visit")}>Schedule a Site Visit</button>
          <button className="btn" onClick={() => onEnquire("Brochure")}>Download Brochure</button>
          <button className="btn" onClick={() => onEnquire("Cost sheet")}>Get Cost Sheet</button>
        </div>
      </div>
      <figure>
        <div className="tower-window" style={{ clipPath: shape(0) }}>
          <SmoothImage src={img.tower} position="center center"
            alt="Ace Ayodhya thoughtfully planned luxury living spaces" />
        </div>
        <figcaption>Artistic impression</figcaption>
      </figure>
    </section>
  );
}
