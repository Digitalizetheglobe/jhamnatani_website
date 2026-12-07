"use client";

import { useEffect, useRef, useState } from "react";
import { clamp } from "./lib/motion";

/* Single Intro Card for Ace Ayodhya (No cycling) */
const INTRO_ITEM = {
  src: "/assets/landingpage/ace-ayodhya/gallery/the-court-in-the-sky.webp",
  label: "LIFESTYLE & SPORTS",
  name: "The Sky Arena",
  desc: "Elevated courts under vast open horizons",
};

// Right architectural image: /assets/landingpage/ace-ayodhya/hero.webp (D:\DTG\ayodhya\public\images\hero.webp)
const INTRO_BUILDING_IMAGE = "/assets/landingpage/ace-ayodhya/hero.webp";

// Title split by words for accurate typographic spacing
const INTRO_WORDS = ["ACE", "AYODHYA"];
const INTRO_TAGLINE = ["A DELUXE PROJECT", "CHOOSE SUKOON IN THERGAON, PUNE"];

export default function Preloader({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState("loading"); // 'loading' | 'intro' | 'exit' | 'done'
  const [cardShown, setCardShown] = useState(false);
  const timers = useRef([]);
  const hasCalledDone = useRef(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

    // --- counter 0 -> 100% ---
    const DURATION = 2200;
    const t0 = performance.now();
    let raf = 0;

    const count = (now) => {
      const t = clamp((now - t0) / DURATION, 0, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setPercent(Math.floor(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(count);
      } else {
        setPercent(100);
      }
    };
    raf = requestAnimationFrame(count);

    // --- Timeline phases ---
    const INTRO_AT = DURATION + 400;
    later(() => setPhase("intro"), INTRO_AT);

    // Single card reveals smoothly under title (no cycling)
    later(() => setCardShown(true), INTRO_AT + 700);

    // Exit phase: right image opens & expands into the big hero section image
    const EXIT_AT = INTRO_AT + 2300;
    later(() => {
      setPhase("exit");
      if (!hasCalledDone.current && onDone) {
        hasCalledDone.current = true;
        onDone();
      }
    }, EXIT_AT);

    // Done phase: clean up preloader after right image has expanded into full hero
    later(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, EXIT_AT + 1200);

    return () => {
      cancelAnimationFrame(raf);
      timers.current.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  if (phase === "done") return null;

  const intro = phase !== "loading";
  let charCount = 0;

  return (
    <div
      className={`pre-overlay ${phase === "exit" ? "pre-exit" : ""}`}
      role="status"
      aria-label="Loading Ace Ayodhya"
    >
      {/* Warm gradient that rises as percentage advances */}
      <div
        className="pre-rise"
        style={{ transform: `translateY(${100 - percent}%)` }}
      />

      {/* Vertical architectural divider lines */}
      <div className="pre-pline" style={{ left: "33.33%" }} />
      <div className="pre-pline" style={{ left: "66.66%" }} />

      {/* Soft atmospheric leaf shadows */}
      <div className={`pre-pleaf ${intro ? "on" : ""}`} />

      {/* Top/Middle Labels: LOADING & Percentage */}
      <div className={`pre-lbl left ${intro ? "off" : ""}`}>LOADING</div>
      <div className={`pre-lbl right ${intro ? "off" : ""}`}>{percent}%</div>

      {/* Right image: hero.webp slides in, then expands to full-screen hero image on exit */}
      <div
        className={`pre-building ${intro ? "on" : ""}`}
        style={{ backgroundImage: `url(${INTRO_BUILDING_IMAGE})` }}
      />

      {/* Title: letters rise out of masks with staggered delays */}
      <h1 className="pre-title" aria-label={INTRO_WORDS.join(" ")}>
        {INTRO_WORDS.map((word, wi) => (
          <span key={wi} className="pre-word">
            {word.split("").map((ch) => {
              const delay = charCount++ * 55;
              return (
                <span key={ch + delay} className="pre-mask">
                  <span
                    className={`pre-ch ${intro ? "on" : ""}`}
                    style={{ transitionDelay: `${delay}ms` }}
                  >
                    {ch}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </h1>

      {/* Single card on left (only 1 image, no cycling through 3 images) */}
      <div className="pre-slot">
        <div className={`pre-item ${cardShown ? "on" : ""}`}>
          <div
            className="pre-img"
            style={{ backgroundImage: `url(${INTRO_ITEM.src})` }}
          />
          <div className="pre-cap">
            <div className="pre-capLabel">{INTRO_ITEM.label}</div>
            <div className="pre-capName">{INTRO_ITEM.name}</div>
            <div className="pre-capDesc">{INTRO_ITEM.desc}</div>
          </div>
        </div>
      </div>

      {/* Tagline at bottom of left 66.66% area */}
      <div className={`pre-tag ${intro ? "on" : ""}`}>
        {INTRO_TAGLINE.map((t) => (
          <div key={t}>{t}</div>
        ))}
      </div>
    </div>
  );
}
