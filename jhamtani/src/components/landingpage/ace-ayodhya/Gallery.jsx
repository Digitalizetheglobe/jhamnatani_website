"use client";

import { useEffect, useRef, useState } from "react";
import { gallery, img } from "./lib/data";
import { clamp, ease, reducedMotion } from "./lib/motion";

const STEP = 0.65; // screen heights of scrolling per picture

/*
  Pinned showcase. As you scroll, the next picture rises over the current one
  like a curtain, while the picture inside settles from a slight zoom.
*/
export default function Gallery() {
  const section = useRef(null), stage = useRef(null), bar = useRef(null);
  const [active, setActive] = useState(0);
  const count = gallery.length;

  useEffect(() => {
    const s = section.current;
    const slides = [...stage.current.children];
    const still = reducedMotion();
    let frame = 0, current = null, last = 0;

    const draw = (now) => {
      frame = 0;
      const travel = s.offsetHeight - window.innerHeight;
      const target = travel > 0 ? clamp(-s.getBoundingClientRect().top / travel) * (count - 1) : 0;
      const dt = last ? Math.min(64, now - last) : 16;
      if (current === null || still) current = target;
      else current += (target - current) * (1 - Math.exp(-dt / 160));
      if (Math.abs(target - current) < 0.001) current = target;

      slides.forEach((slide, i) => {
        // Hold each picture for a moment, then reveal the next one
        let enter = i === 0 ? 1 : ease(clamp((current - (i - 1) - 0.15) / 0.7));
        let leave = i === count - 1 ? 0 : ease(clamp((current - i - 0.15) / 0.7));
        if (still) { enter = Math.round(enter); leave = Math.round(leave); }
        slide.style.clipPath = `inset(${(1 - enter) * 100}% 0 0 0)`;
        slide.style.visibility = enter === 0 || leave === 1 ? "hidden" : "visible";
        slide.firstChild.style.transform =
          `translate3d(0,${(1 - enter) * 14 - leave * 10}%,0) scale(${1 + (1 - enter) * 0.18})`;
        slide.firstChild.style.filter = `brightness(${1 - leave * 0.45})`;
      });
      bar.current.style.transform = `scaleX(${(current + 1) / count})`;
      setActive(Math.round(current));

      if (current !== target) { last = now; frame = requestAnimationFrame(draw); }
      else last = 0;
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };

    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [count]);

  const show = (i) => {
    const s = section.current;
    const travel = s.offsetHeight - window.innerHeight;
    const top = s.getBoundingClientRect().top + window.scrollY + (travel * i) / (count - 1);
    window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
  };
  const next1 = (active + 1) % count;
  const next2 = (active + 2) % count;
  const next3 = (active + 3) % count;

  return (
    <section id="gallery" ref={section} className="gallery" data-bg="#fbf8f3" data-ink="#1c1714"
      style={{ "--length": `${100 + (count - 1) * STEP * 100}vh` }}>
      <div className="show">
        <div className="show-intro">
          <p className="label">Gallery Showcase</p>
          <h2>A Closer Look at Ace Ayodhya</h2>
          <div className="show-title" aria-live="polite">
            <p key={active}>{gallery[active].title}</p>
          </div>
          <div className="show-progress" aria-hidden="true"><span ref={bar} /></div>
          <div className="show-next-group">
            <span className="show-next-label">Next</span>
            <div className="show-next-thumbs">
              <button
                className="thumb"
                onClick={() => show(next1)}
                aria-label={`View ${gallery[next1].title}`}
                title={gallery[next1].title}
              >
                <img key={next1} src={img[gallery[next1].key]} alt={gallery[next1].title} />
              </button>
              <button
                className="thumb"
                onClick={() => show(next2)}
                aria-label={`View ${gallery[next2].title}`}
                title={gallery[next2].title}
              >
                <img key={next2} src={img[gallery[next2].key]} alt={gallery[next2].title} />
              </button>
              <button
                className="thumb"
                onClick={() => show(next3)}
                aria-label={`View ${gallery[next3].title}`}
                title={gallery[next3].title}
              >
                <img key={next3} src={img[gallery[next3].key]} alt={gallery[next3].title} />
              </button>
            </div>
          </div>
        </div>

        <div className="show-frame">
          <div className="show-stage" ref={stage}>
            {gallery.map((g) => (
              <figure key={g.key}>
                <img src={img[g.key]} alt={g.title} />
                <figcaption>{g.title}</figcaption>
              </figure>
            ))}
          </div>
          <p className="note">Artistic impression</p>
        </div>

        <ol className="show-index">
          {gallery.map((g, i) => (
            <li key={g.key}>
              <button aria-current={i === active} onClick={() => show(i)}>{g.title}</button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
