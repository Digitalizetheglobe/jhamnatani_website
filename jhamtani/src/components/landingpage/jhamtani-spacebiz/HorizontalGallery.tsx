"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

interface GalleryItem {
  id: string;
  title: string;
  src: string;
  size: "small" | "big";
}

const slides: GalleryItem[] = [
  {
    id: "g1",
    title: "Premium Retail Frontage",
    src: "/assets/landingpage/jhamtani-spacebiz/image-1.webp",
    size: "small",
  },
  {
    id: "g3",
    title: "Executive Fitness Gym",
    src: "/assets/landingpage/jhamtani-spacebiz/image-3.webp",
    size: "big",
  },
  {
    id: "g4",
    title: "Iconic Tower Elevation",
    src: "/assets/landingpage/jhamtani-spacebiz/image-4.webp",
    size: "small",
  },
  {
    id: "g5",
    title: "Glass Facade & Sky Terraces",
    src: "/assets/landingpage/jhamtani-spacebiz/image-5.webp",
    size: "big",
  },
];

export default function HorizontalGallery() {
  const containerRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(1400);
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Mouse cursor spring physics for dynamic VIEW button
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cursorX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.25 });
  const cursorY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.25 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const updateScrollDistance = useCallback(() => {
    if (!trackRef.current) return;
    const trackWidth = trackRef.current.scrollWidth;
    const viewportWidth = window.innerWidth;
    const travel = trackWidth - viewportWidth + 80;
    if (travel > 0) {
      setMaxScroll(travel);
    }
  }, []);

  useEffect(() => {
    updateScrollDistance();

    const ro = new ResizeObserver(() => {
      updateScrollDistance();
    });

    if (trackRef.current) {
      ro.observe(trackRef.current);
    }

    window.addEventListener("resize", updateScrollDistance);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScrollDistance);
    };
  }, [updateScrollDistance]);

  // Lightbox keyboard navigation & scroll lock
  useEffect(() => {
    if (lightboxIdx === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % slides.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + slides.length) % slides.length));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIdx]);

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);
  const progressLine = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Track cursor movement across the section
  const handleMouseMove = (e: React.MouseEvent) => {
    const pin = pinRef.current;
    if (!pin) return;
    const rect = pin.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCardMouseEnter = (e: React.MouseEvent) => {
    const pin = pinRef.current;
    if (pin) {
      const rect = pin.getBoundingClientRect();
      const curX = e.clientX - rect.left;
      const curY = e.clientY - rect.top;
      mouseX.set(curX);
      mouseY.set(curY);
      cursorX.jump(curX);
      cursorY.jump(curY);
    }
    setIsHoveringImage(true);
  };

  const handleCardMouseLeave = () => {
    setIsHoveringImage(false);
  };

  const openLightbox = (index: number) => {
    setIsHoveringImage(false);
    setLightboxIdx(index);
  };

  const activeSlide = lightboxIdx !== null ? slides[lightboxIdx] : null;

  return (
    <>
      <section ref={containerRef} id="gallery" className="oneroof-gallery-section">
        <div
          ref={pinRef}
          className="oneroof-pin"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setIsHoveringImage(false)}
        >
          {/* Floating Cursor-Following VIEW Button (ONLY visible when hovering over image cards) */}
          <motion.div
            className="oneroof-cursor-btn"
            style={{
              x: cursorX,
              y: cursorY,
              opacity: isHoveringImage ? 1 : 0,
              scale: isHoveringImage ? 1 : 0.3,
            }}
            transition={{ duration: 0.18 }}
            aria-hidden="true"
          >
            <span>VIEW</span>
          </motion.div>

          {/* Top Header - Light Theme */}
          <div className="oneroof-header-wrap">
            <div className="wrap">
              <span className="oneroof-eyebrow">GALLERY SHOWCASE</span>
              <h2 className="oneroof-title">A Closer Look at Spacebiz</h2>
            </div>
          </div>

          {/* Dynamic Horizontal Track: Alternating Small (Portrait) & Big (Landscape) */}
          <motion.div ref={trackRef} className="oneroof-track" style={{ x }}>
            {slides.map((item, idx) => {
              const isBig = item.size === "big";
              return (
                <div
                  key={item.id}
                  className={`oneroof-card-col ${isBig ? "is-big" : "is-small"}`}
                >
                  {/* For Big Card: Title placed ABOVE the image */}
                  {isBig && (
                    <div className="oneroof-caption oneroof-caption-top">
                      <span className="oneroof-card-title">{item.title}</span>
                    </div>
                  )}

                  {/* Clickable Card Media - Opens Fullscreen Lightbox */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${item.title}`}
                    className={`oneroof-card-media ${isBig ? "media-big" : "media-small"}`}
                    onMouseEnter={handleCardMouseEnter}
                    onMouseLeave={handleCardMouseLeave}
                    onClick={() => openLightbox(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLightbox(idx);
                      }
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="oneroof-img"
                      onLoad={updateScrollDistance}
                    />
                  </div>

                  {/* For Small Card: Title placed BELOW the image */}
                  {!isBig && (
                    <div className="oneroof-caption oneroof-caption-bottom">
                      <span className="oneroof-card-title">{item.title}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>

          {/* Bottom Bar: Clean Progress Indicator */}
          <div className="oneroof-bottom-bar">
            <div className="oneroof-bar-left">
              <div className="oneroof-bar-progress">
                <motion.div
                  className="oneroof-bar-fill"
                  style={{ width: progressLine }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Image Lightbox Modal */}
      <AnimatePresence>
        {activeSlide && lightboxIdx !== null && (
          <motion.div
            className="gallery-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIdx(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.title}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery viewer"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <button
              type="button"
              className="gallery-lightbox-nav prev"
              onClick={() => setLightboxIdx((lightboxIdx - 1 + slides.length) % slides.length)}
              aria-label="Previous image"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <motion.div
              key={activeSlide.id}
              className="gallery-lightbox-stage"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={activeSlide.src}
                alt={activeSlide.title}
                className="gallery-lightbox-img"
              />
              <div className="gallery-lightbox-meta">
                <span className="gallery-lightbox-title">{activeSlide.title}</span>
                <span className="gallery-lightbox-count">
                  0{lightboxIdx + 1} / 0{slides.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              className="gallery-lightbox-nav next"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % slides.length)}
              aria-label="Next image"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
