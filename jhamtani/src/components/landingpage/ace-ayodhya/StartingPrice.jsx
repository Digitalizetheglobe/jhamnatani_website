"use client";

export default function StartingPrice({
  onEnquire,
  price = "1.14 Cr*",
  location = "Thergaon, Pune",
  configuration = "2 & 3 BHK Luxury Residences",
}) {
  return (
    <section id="pricing" className="sp-section" data-bg="#fbf8f3" data-ink="#1c1714">
      <div className="sp-container">
        <div className="sp-card">
          {/* Subtle Golden Arc Flourishes */}
          <svg className="sp-arc sp-arc-top-left" viewBox="0 0 320 220" fill="none" aria-hidden="true">
            <path d="M-60,220 C20,150 90,60 220,-40" stroke="#d6a553" strokeWidth="1" opacity="0.45" />
            <path d="M-40,250 C45,180 120,85 260,-20" stroke="#d6a553" strokeWidth="0.75" opacity="0.25" />
          </svg>

          <svg className="sp-arc sp-arc-bottom-right" viewBox="0 0 320 220" fill="none" aria-hidden="true">
            <path d="M100,260 C230,160 300,70 380,-40" stroke="#d6a553" strokeWidth="1" opacity="0.45" />
            <path d="M60,280 C200,180 270,90 350,-20" stroke="#d6a553" strokeWidth="0.75" opacity="0.25" />
          </svg>

          {/* Right Image with Feather Mask */}
          <div className="sp-image-wrapper">
            <img
              src="/assets/landingpage/ace-ayodhya/hero.webp"
              alt="Ace Ayodhya Luxury Towers"
              className="sp-hero-image"
              loading="lazy"
            />
            <div className="sp-image-gradient-overlay" />
          </div>

          {/* Left Content Column */}
          <div className="sp-content">
            <div className="sp-eyebrow-wrap">
              <span className="sp-eyebrow">STARTING PRICE</span>
            </div>

            <div className="sp-heading-wrap">
              <h2 className="sp-price-heading">
                <span className="sp-rupee">₹</span>{price}
              </h2>
            </div>

            <p className="sp-subtitle">
              {configuration} <span className="sp-sub-sep">|</span> {location}
            </p>

            {/* 3 Key USPs / Badges */}
            <div className="sp-features-row">
              <div className="sp-feature-item">
                <div className="sp-feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
                    <path d="M9 21V13h6v8" />
                  </svg>
                </div>
                <div className="sp-feature-text">
                  <span>Premium</span>
                  <span>Homes</span>
                </div>
              </div>

              <div className="sp-features-divider" aria-hidden="true" />

              <div className="sp-feature-item">
                <div className="sp-feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="10" r="7" />
                    <path d="M12 3v18" />
                    <path d="M12 9l4-3" />
                    <path d="M12 13l-4-3" />
                    <path d="M12 13l4-3" />
                  </svg>
                </div>
                <div className="sp-feature-text">
                  <span>Green</span>
                  <span>Surroundings</span>
                </div>
              </div>

              <div className="sp-features-divider" aria-hidden="true" />

              <div className="sp-feature-item">
                <div className="sp-feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21c-4.5-5.5-7-8.5-7-12a7 7 0 1 1 14 0c0 3.5-2.5 6.5-7 12z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <div className="sp-feature-text">
                  <span>Prime</span>
                  <span>Location</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="sp-cta-wrap">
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
        </div>
      </div>
    </section>
  );
}
