import { useEffect } from "react";

const REVEAL_SELECTORS = [
  ".about-asym-headline-wrap",
  ".about-asym-content-wrap",
  ".amenities-header",
  ".amenities-viewport",
  ".fp-ref-header",
  ".fp-ref-tabs-bar",
  ".fp-ref-body",
  ".sp-card",
  ".walkthrough-spacebiz-head",
  ".walkthrough-spacebiz-video-wrapper",
  ".show-intro",
  ".show-frame",
  ".show-index",
  ".strat-connect-head",
  ".strat-cards-column",
  ".strat-map-column",
  ".luxury-consult-left",
  ".luxury-consult-right",
  ".footer-luxury-bar",
];

const STAGGER_SELECTORS = new Set([
  ".amenities-viewport",
  ".fp-ref-body",
  ".walkthrough-spacebiz-video-wrapper",
  ".show-frame",
  ".strat-cards-column",
  ".luxury-consult-right",
]);

const STAGGER_DEEP_SELECTORS = new Set([
  ".show-index",
  ".strat-map-column",
]);

export default function useSmoothFade() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const elements = [];
    REVEAL_SELECTORS.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add("site-fade-item");
        if (STAGGER_SELECTORS.has(selector)) {
          el.classList.add("site-fade-delay-1");
        } else if (STAGGER_DEEP_SELECTORS.has(selector)) {
          el.classList.add("site-fade-delay-2");
        }
        elements.push(el);
      });
    });

    if (!elements.length) return;

    const reveal = (el) => {
      el.classList.add("is-faded-in");
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        reveal(el);
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, []);
}
