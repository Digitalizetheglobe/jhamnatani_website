"use client";

import { useEffect, useRef, useState } from "react";

// A picture that fades in while gently zooming out the first time it is seen.
// Pass `active={false}` to hold it back, for example until the preloader ends.
export default function SmoothImage({ src, alt, active = true, position = "center", className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setSeen(true);
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`smooth ${seen && active ? "is-seen" : ""} ${className}`}>
      <img src={src} alt={alt} style={{ objectPosition: position }} />
    </div>
  );
}
