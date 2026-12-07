"use client";

export default function Hero({
  ready,
  onEnquire,
  price = "1.14 Cr*",
  location = "Thergaon, Pune",
  configuration = "2 & 3 BHK Luxury Residences",
}) {
  return (
    <section id="top" className={`hero ${ready ? "is-ready" : ""}`} data-bg="#fbf8f3" data-ink="#1c1714">
      {/* Background Architectural Media - Plain Image without any effects */}
      <div className="hero-media-wrap">
        <img
          src="/assets/landingpage/ace-ayodhya/hero.webp"
          alt="Ace Ayodhya Luxury Towers in Thergaon, Pune"
          className="hero-media-img"
          fetchPriority="high"
        />
      </div>

      {/* Minimal Hero Text Overlay (No Card) */}
      <div className="hero-price-overlay">
        <span className="hero-price-eyebrow">STARTING PRICE</span>
        <h1 className="hero-price-heading">
          <span className="hero-price-rupee">₹</span>{price}
        </h1>
        <p className="hero-price-subtitle">
          {configuration} <span className="hero-price-sep">|</span> {location}
        </p>
        <div className="hero-price-cta">
          <button
            type="button"
            className="sp-explore-btn"
            onClick={() => onEnquire && onEnquire(`Starting Price Enquiry - ₹ ${price}`)}
          >
            <span>Explore More</span>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right Edge Fixed Enquire Ribbon Tab */}
      <button
        type="button"
        className="hero-edge-enquire-tab"
        onClick={() => onEnquire && onEnquire("Enquire Now - Hero Tab")}
        aria-label="Enquire Now"
      >
        <span className="edge-chevron" aria-hidden="true">&gt;</span>
        <span className="edge-text">ENQUIRE NOW</span>
      </button>
    </section>
  );
}
