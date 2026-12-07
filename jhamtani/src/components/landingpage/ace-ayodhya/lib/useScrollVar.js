import { useEffect, useRef } from "react";
import { clamp } from "./motion";

// Calls `apply(progress, element)` while the element scrolls, without re-rendering React.
// start/end are viewport fractions: where the element's top is at progress 0 and 1.
export default function useScrollVar(apply, start = 0.9, end = 0.2) {
  const ref = useRef(null);
  const fn = useRef(apply);
  fn.current = apply;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top / window.innerHeight;
      fn.current(clamp((start - top) / (start - end)), el);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [start, end]);

  return ref;
}
