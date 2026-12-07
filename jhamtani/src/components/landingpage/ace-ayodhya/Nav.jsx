"use client";

import { useEffect, useState } from "react";

const MAIN_NAV = [
  { label: "Overview", href: "#overview" },
  { label: "Residences", href: "#floor-plans" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact", isEnquire: true },
];

export default function Nav({ onEnquire }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setOpen(false);
    const onScroll = () => {
      const aboutSection = document.getElementById("overview");
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect();
        // Only start black background when scrolling down to the About Us section
        setScrolled(rect.top <= 80);
      } else {
        setScrolled(window.scrollY >= window.innerHeight - 80);
      }
    };
    onScroll();
    window.addEventListener("keydown", esc);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", esc);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        {/* Brand Logo */}
        <a href="#top" className="brand" aria-label="Ace Ayodhya">
          <img src="/assets/landingpage/ace-ayodhya/logo_1.webp" alt="Ace Ayodhya" className="nav-logo" />
        </a>

        {/* Center Desktop Navigation Links */}
        <nav className="nav-desktop-links" aria-label="Main Navigation">
          {MAIN_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-desktop-link"
              onClick={
                item.isEnquire
                  ? (e) => {
                      e.preventDefault();
                      onEnquire && onEnquire("Contact Enquiry");
                    }
                  : undefined
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="nav-actions">
          <button
            type="button"
            className="nav-enquire-btn"
            onClick={() => onEnquire && onEnquire("Enquire Now - Header")}
          >
            <span>ENQUIRE NOW</span>
            <span className="btn-arrow" aria-hidden="true">&rarr;</span>
          </button>

          {/* Mobile Hamburger Button */}
          <button
            className={`burger ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <i /><i /><i />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <nav id="mobile-menu" className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobile Navigation">
          {MAIN_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                setOpen(false);
                if (item.isEnquire) {
                  e.preventDefault();
                  onEnquire && onEnquire("Contact Enquiry");
                }
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>
  );
}
