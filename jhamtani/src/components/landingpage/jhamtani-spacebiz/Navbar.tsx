"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MENU_ITEMS = [
  { num: "01", label: "ABOUT", href: "about" },
  { num: "02", label: "AMENITIES", href: "amenities" },
  { num: "03", label: "CONNECTIVITY", href: "location" },
  { num: "04", label: "PRICING", href: "pricing" },
  { num: "05", label: "FLOOR PLANS", href: "floor-plans" },
  { num: "06", label: "GALLERY", href: "gallery" },
  { num: "07", label: "LOCATION", href: "location-map" },
  { num: "08", label: "CONTACT", href: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector(".hero") as HTMLElement | null;
      const bannerHeight = hero ? hero.offsetHeight : window.innerHeight;
      setScrolled(window.scrollY >= bannerHeight - 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleBookNow = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent("open-enquire-modal"));
  };

  return (
    <>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#" className="nav-logo" aria-label="Jhamtani Spacebiz">
          <img src="/assets/landingpage/jhamtani-spacebiz/Spacebiz logo.webp" alt="Jhamtani Spacebiz" height={48} />
        </a>

        <div className="nav-right">
          <a href="#contact" className="btn nav-cta-desktop" onClick={handleBookNow}>
            Book a private tour
          </a>
          <a href="#contact" className="btn nav-cta-mobile" onClick={handleBookNow}>
            Enquiry
          </a>

          {/* 3-Line Hamburger Menu Button (Desktop) */}
          <button
            type="button"
            className={`nav-hamburger ${menuOpen ? "is-active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="hamburger-line line-1" />
            <span className="hamburger-line line-2" />
            <span className="hamburger-line line-3" />
          </button>
        </div>
      </nav>

      {/* Fullscreen Editorial Dark Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fs-menu-overlay"
            data-lenis-prevent
            initial={{ opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
          >
            {/* Top Bar inside Fullscreen Menu: Brand Logo Left + Close Button Right */}
            <div className="fs-menu-topbar">
              <a
                href="#"
                className="fs-menu-logo"
                onClick={() => setMenuOpen(false)}
                aria-label="Jhamtani Spacebiz"
              >
                <img src="/assets/landingpage/jhamtani-spacebiz/Spacebiz logo.webp" alt="Jhamtani Spacebiz" height={42} />
              </a>

              <button
                type="button"
                className="fs-menu-close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Numbered Editorial Navigation Rows */}
            <div className="fs-menu-body">
              <ul className="fs-menu-list">
                {MENU_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.num}
                    className="fs-menu-item"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + idx * 0.04, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${item.href}`}
                      className="fs-menu-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="fs-menu-left">
                        <span className="fs-menu-num">{item.num}</span>
                        <span className="fs-menu-label">{item.label}</span>
                      </span>
                      <span className="fs-menu-arrow" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Bottom Full-Width Outlined CTA Button */}
              <motion.div
                className="fs-menu-footer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.3 }}
              >
                <a
                  href="#contact"
                  className="fs-menu-book-btn"
                  onClick={handleBookNow}
                >
                  BOOK A PRIVATE TOUR
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
