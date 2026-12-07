"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutUs({ onEnquire }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className={`about-asym-section ${visible ? "is-visible" : ""}`}
      data-bg="#fbf8f3"
      data-ink="#1c1714"
    >
      <div className="about-asym-container">
        {/* Left Column: Eyebrow + Big Headline + Subtitle on Top + Sharp Image on Bottom */}
        <div className="about-asym-col left-col">
          <div className="about-asym-headline-wrap">
            <span className="about-asym-eyebrow">OVERVIEW</span>
            <h2 className="about-asym-headline">
              Thoughtfully Planned in Every Detail, Naturally Balanced for Life
            </h2>
            <p className="about-asym-subtitle">
              A landmark residential sanctuary in Thergaon, Pune, shaped around light, privacy, and expansive community living.
            </p>
          </div>

          <div className="about-asym-img-card about-fade-left">
            <img
              src="/assets/landingpage/ace-ayodhya/hero.webp"
              alt="Ace Ayodhya Luxury Towers in Thergaon, Pune"
              className="about-asym-img"
              style={{ objectPosition: "center 72%" }}
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Column: Image on Top + Narrative & Action on Bottom */}
        <div className="about-asym-col right-col">
          <div className="about-asym-img-card top-img about-fade-left about-fade-delay">
            <img
              src="/assets/landingpage/ace-ayodhya/gallery/the-living-lounge.webp"
              alt="The Living Lounge at Ace Ayodhya"
              className="about-asym-img"
              loading="lazy"
            />
          </div>

          <div className="about-asym-content-wrap">
            <p className="about-asym-para">
              Ace Ayodhya by Jhamtani brings thoughtfully planned 2 and 3 BHK flats to Thergaon, Pimpri-Chinchwad (PCMC).
            </p>
            <p className="about-asym-para">
              From home layouts that make room for natural light and privacy to open greens and recreation spaces across multiple levels, every detail reflects Jhamtani’s focus on how families live every day. It’s a place to spend time together, find a quiet moment, and come home to a little more sukoon.
            </p>

            <div className="about-asym-action-row">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onEnquire && onEnquire("About Ace Ayodhya Enquiry");
                }}
                className="about-asym-pill-btn"
              >
                <span>More About Us</span>
                <span className="pill-arrow-circle" aria-hidden="true">
                  <svg
                    viewBox="0 0 16 16"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
