import { useEffect } from "react";

// The page itself changes colour: whichever [data-bg] section crosses the middle
// of the screen sets --page-bg and --page-ink, and CSS blends between them.
export default function useSectionColour() {
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          root.style.setProperty("--page-bg", e.target.dataset.bg);
          root.style.setProperty("--page-ink", e.target.dataset.ink);
        });
      },
      { rootMargin: "-50% 0px -49% 0px" }
    );
    const watch = document.querySelectorAll("[data-bg]");
    watch.forEach((el) => io.observe(el));

    // Amenities swaps its data-bg on hover; apply it straight away
    const mo = new MutationObserver((list) => {
      list.forEach(({ target }) => {
        const r = target.getBoundingClientRect();
        if (r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2)
          root.style.setProperty("--page-bg", target.dataset.bg);
      });
    });
    watch.forEach((el) => mo.observe(el, { attributes: true, attributeFilter: ["data-bg"] }));
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}
