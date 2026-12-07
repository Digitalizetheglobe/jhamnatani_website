"use client";

import Link from "next/link";
import { contact, img } from "./lib/data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer id="footer" className="footer-luxury-bar" data-bg="#fbf8f3" data-ink="#1c1714">
        <div className="footer-luxury-container">
          {/* Left Brand Logo */}
          <Link href="/" className="footer-brand-lockup" aria-label="Ace Ayodhya Home">
            <img
              src="/assets/landingpage/ace-ayodhya/logo_1.webp"
              alt="Ace Ayodhya"
              className="footer-brand-logo-img"
            />
          </Link>

          {/* Center Information, Address & Legal Area */}
          <div className="footer-content-col">
            {/* Top row: Copyright & Privacy Policy */}
            <div className="footer-top-row">
              <span className="footer-copyright">
                Â© 2026 Jhamtani. All Rights Reserved.
              </span>
              <Link href="/landingpage/ace-ayodhya/privacy-policy" className="footer-privacy-btn">
                PRIVACY POLICY
              </Link>
            </div>

            {/* Horizontal Divider Line */}
            <div className="footer-mid-divider" aria-hidden="true" />

            {/* Site Address */}
            <p className="footer-site-address">
              <strong>Site Address:</strong> CTS No, Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road, Thergaon, Pune â€“ 411033
            </p>

            {/* Bottom Disclaimer */}
            <p className="footer-disclaimer-text">
              <strong>Disclaimer:</strong> All images, renders, layouts, and specifications shown are artistic impressions and conceptual representations for informational purposes only and do not constitute a legal offer. Please verify all details with the developer and refer to MahaRERA.
            </p>
          </div>

          {/* Right MahaRERA Block (QR Code + Phase 1 & Phase 2 Numbers + Portal Link) */}
          <div className="footer-rera-block">
            <div className="footer-rera-qr-box">
              <img
                src={img.qr}
                alt="MahaRERA QR Code"
                width="74"
                height="74"
                className="footer-rera-qr-img"
              />
            </div>
            <div className="footer-rera-details">
              <span className="footer-rera-eyebrow">MahaRERA Registered</span>
              <strong className="footer-rera-line">
                <span className="footer-rera-phase">Phase 1:</span> {contact.rera}
              </strong>
              <strong className="footer-rera-line">
                <span className="footer-rera-phase">Phase 2:</span> {contact.reraPhase2}
              </strong>
              <a
                href={contact.reraUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-rera-link"
              >
                https://maharera.mahaonline.gov.in
              </a>
            </div>
          </div>
        </div>

        {/* Centered Co-Developer Credit Strip: A project by Jhamtani | Venkateshwara */}
        <div className="footer-developers-strip">
          <div className="footer-dev-heading-row">
            <span className="footer-dev-line" aria-hidden="true" />
            <span className="footer-dev-label">A project by</span>
            <span className="footer-dev-line" aria-hidden="true" />
          </div>
          <div className="footer-dev-logos">
            <div className="footer-dev-logo-crop is-jhamtani">
              <img
                src="/assets/landingpage/ace-ayodhya/jamtani.png"
                alt="Jhamtani â€” Crafting Skylines"
                className="footer-dev-logo-img is-jhamtani-img"
              />
            </div>
            <span className="footer-dev-vdivider" aria-hidden="true" />
            <img
              src="/assets/landingpage/ace-ayodhya/venkateshwara-logo.svg"
              alt="Venkateshwara"
              className="footer-dev-logo-img is-venkateshwara-img"
            />
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top Button on bottom right */}
      <button
        type="button"
        className="float-back-to-top"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </>
  );
}
