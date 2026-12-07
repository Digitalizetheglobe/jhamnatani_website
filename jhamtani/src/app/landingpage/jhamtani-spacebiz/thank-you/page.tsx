import type { Metadata } from "next";
import Navbar from "@/components/landingpage/jhamtani-spacebiz/Navbar";
import Footer from "@/components/landingpage/jhamtani-spacebiz/Footer";
import ThankYouAutoClose from "@/components/landingpage/jhamtani-spacebiz/ThankYouAutoClose";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You | Jhamtani Spacebiz",
  description:
    "Thank you for your interest in Jhamtani Spacebiz Baner, Pune. Our commercial property advisory specialist will reach out shortly with complete project details.",
  robots: {
    index: false,
    follow: false,
  },
};

const WA_HREF =
  "https://wa.me/917411652324?text=Hi%2C%20I%20have%20submitted%20an%20enquiry%20for%20Jhamtani%20Spacebiz%20Baner%20and%20would%20like%20more%20details.";

export default function ThankYouPage() {
  return (
    <main className="thankyou-page-main">
      <Navbar />

      <section className="thankyou-hero-section">
        <div className="wrap thankyou-wrap">
          {/* Animated Success Badge */}
          <div className="thankyou-badge-wrap">
            <div className="thankyou-badge-icon">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span className="thankyou-badge-ring" />
          </div>

          <span className="thankyou-eyebrow">ENQUIRY RECEIVED</span>
          <h1 className="thankyou-title">Thank You for Reaching Out</h1>
          <p className="thankyou-lead">
            We have received your details for <strong>Jhamtani Spacebiz</strong> — Grade A Commercial Spaces on Baner Road, Pune.
            Our dedicated commercial advisory specialist will connect with you shortly with the complete project deck, pricing schedule, and customized floor plans.
          </p>

          {/* 15-Second Auto Close & Return Countdown */}
          <ThankYouAutoClose seconds={15} />

          {/* Next Steps Grid */}
          <div className="thankyou-cards-grid">
            <div className="thankyou-card">
              <div className="thankyou-card-num">01</div>
              <h3>Prompt Advisory Call</h3>
              <p>Our commercial specialist will review your requirement and call you directly with verified unit availability.</p>
            </div>

            <div className="thankyou-card">
              <div className="thankyou-card-num">02</div>
              <h3>Brochure &amp; Pricing</h3>
              <p>Get the authentic architectural brochure, floor plans, and investment ROI deck delivered straight to your WhatsApp or Email.</p>
            </div>

            <div className="thankyou-card">
              <div className="thankyou-card-num">03</div>
              <h3>Private Site Experience</h3>
              <p>Schedule an exclusive on-site presentation and walkthrough at Survey No. 266/1/3/B, Baner Main Road, Kalpana Nagar, Pashan, Pune.</p>
            </div>
          </div>

          {/* Quick Connect Actions */}
          <div className="thankyou-actions-row">
            <a
              href={WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="thankyou-btn thankyou-btn-whatsapp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.586 1.861.884 2.802.884 3.182 0 5.769-2.587 5.77-5.766.001-3.18-2.585-5.771-5.776-5.771zm0-2.172c4.375 0 7.925 3.551 7.925 7.926 0 4.375-3.55 7.926-7.925 7.926-1.332 0-2.588-.328-3.708-.916l-5.323 1.396 1.423-5.197c-.689-1.185-1.077-2.551-1.077-4.009 0-4.375 3.55-7.926 7.685-7.926z" />
              </svg>
              <span>Instant WhatsApp Connect</span>
            </a>

            <a href="tel:+917411652324" className="thankyou-btn thankyou-btn-call">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Call +91 74116 52324</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
