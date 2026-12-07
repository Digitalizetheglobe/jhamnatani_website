"use client";

import Link from "next/link";

export default function Footer() {
  const handleOpenModal = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-enquire-modal"));
    }
  };

  const handleScrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="minimal-luxury-footer">
      <div className="minimal-footer-container">
        {/* Left column: MahaRERA QR Scanner & Details */}
        <div className="minimal-footer-left">
          <div className="footer-rera-container">
            <a
              href="https://maharera.mahaonline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-rera-scanner-link"
              title="Verify MahaRERA Registration: P52100054460"
            >
              <img
                src="/assets/landingpage/jhamtani-spacebiz/rera.webp"
                alt="MahaRERA QR Scanner"
                className="footer-rera-scanner-img"
              />
            </a>
            <div className="footer-rera-text-col">
              <div className="footer-rera-reg-row">
                <span className="minimal-rera-dot" aria-hidden="true" />
                <span className="footer-rera-reg-label">MahaRERA:</span>
                <a
                  href="https://maharera.mahaonline.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="minimal-rera-code"
                >
                  P52100054460
                </a>
              </div>
              <a
                href="https://maharera.mahaonline.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-rera-portal-link"
              >
                https://maharera.mahaonline.gov.in
              </a>
            </div>
          </div>
        </div>

        {/* Center column: Nav Links & Copyright */}
        <div className="minimal-footer-center">
          {/* Navigation Tabs Row */}
          <nav className="minimal-footer-nav" aria-label="Footer Navigation">
            <a href="#" onClick={handleScrollTop} className="minimal-footer-navlink">
              Home
            </a>
            <a href="#contact" onClick={handleOpenModal} className="minimal-footer-navlink">
              Contact Us
            </a>
            <a href="#enquire" onClick={handleOpenModal} className="minimal-footer-navlink">
              Request Tour
            </a>
            <Link href="/landingpage/jhamtani-spacebiz/privacy-policy" className="minimal-footer-navlink">
              Privacy Policy
            </Link>
          </nav>

          {/* Copyright directly below navlinks */}
          <p className="minimal-footer-copyright-note">
            Copyright © 2026 Jhamtani. All Rights Reserved.
          </p>
        </div>

        {/* Right column placeholder to balance the layout on desktop */}
        <div className="minimal-footer-right" aria-hidden="true" />
      </div>
    </footer>
  );
}
