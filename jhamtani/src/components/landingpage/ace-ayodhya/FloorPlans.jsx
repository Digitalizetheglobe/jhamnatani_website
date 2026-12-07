"use client";

import { useState } from "react";

const ACE_FLOOR_PLANS = [
  {
    id: "2bhk-s",
    tabLabel: "2 BHK S",
    tabShort: "2 BHK S",
    plot: "Flat No: 03 & 08",
    unitType: "2BHK S",
    layoutType: "2bhk-s",
    statusAvailable: true,
    specs: [
      { label: "Flat Type:", value: "2BHK S" },
      { label: "RERA Area:", value: "743 sq.ft." },
      { label: "Balcony Area:", value: "63 sq.ft." },
      { label: "Total Carpet:", value: "806 sq.ft.", isHighlight: true },
    ],
  },
  {
    id: "2bhk-l",
    tabLabel: "2 BHK L",
    tabShort: "2 BHK L",
    plot: "Flat No: 02 & 05",
    unitType: "2BHK L",
    layoutType: "2bhk-l",
    statusAvailable: true,
    specs: [
      { label: "Flat Type:", value: "2BHK L" },
      { label: "RERA Area:", value: "772 sq.ft." },
      { label: "Balcony Area:", value: "72 sq.ft." },
      { label: "Total Carpet:", value: "844 sq.ft.", isHighlight: true },
    ],
  },
  {
    id: "3bhk",
    tabLabel: "3 BHK",
    tabShort: "3 BHK",
    plot: "Flat No: 01 & 06",
    unitType: "3BHK",
    layoutType: "3bhk",
    statusAvailable: true,
    specs: [
      { label: "Flat Type:", value: "3BHK" },
      { label: "RERA Area:", value: "968 sq.ft." },
      { label: "Balcony Area:", value: "139 sq.ft." },
      { label: "Total Carpet:", value: "1,107 sq.ft.", isHighlight: true },
    ],
  },
  {
    id: "typical-plate",
    tabLabel: "Tower Floor Plate",
    tabShort: "Tower Plate",
    plot: "Tower A & B",
    unitType: "Typical Floor Plan",
    layoutType: "typical-plate",
    statusAvailable: true,
    specs: [
      { label: "Flats per Floor:", value: "8 Residences" },
      { label: "Configuration:", value: "2 BHK & 3 BHK" },
      { label: "Total Carpet:", value: "805 – 1,107 sq.ft.", isHighlight: true },
    ],
  },
];

export default function FloorPlans({ onEnquire }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDimensionsModal, setShowDimensionsModal] = useState(false);

  const currentPlan = ACE_FLOOR_PLANS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? ACE_FLOOR_PLANS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === ACE_FLOOR_PLANS.length - 1 ? 0 : prev + 1));
  };

  const handleEnquire = () => {
    if (onEnquire) {
      onEnquire(`Ace Ayodhya Unit Plan - ${currentPlan.unitType}`);
    } else {
      setShowDimensionsModal(true);
    }
  };

  return (
    <section id="floor-plans" className="fp-ref-section" data-bg="#fbf8f3" data-ink="#1c1714">
      <div className="fp-ref-container">
        {/* Main Showcase Container */}
        <div className="fp-ref-card">
          {/* Left Aligned Section Header */}
          <div className="fp-ref-header">
            <span className="fp-ref-eyebrow">PLANS &amp; CONFIGURATIONS</span>
            <h2 className="fp-ref-headline">Unit Plan</h2>
          </div>

          {/* Segmented Filter Pills */}
          <div className="fp-ref-tabs-bar">
            {ACE_FLOOR_PLANS.map((plan, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`fp-ref-tab-pill ${isActive ? "is-active" : ""}`}
                >
                  <span className="tab-label-desktop">{plan.tabLabel}</span>
                  <span className="tab-label-mobile">{plan.tabShort}</span>
                </button>
              );
            })}
          </div>

          {/* Card Body with Carousel Controls */}
          <div className="fp-ref-body">
            {/* Desktop Left Chevron Navigation */}
            <button
              type="button"
              className="fp-ref-nav-btn prev"
              onClick={handlePrev}
              aria-label="Previous floor plan"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Showcase 2-Column Content */}
            <div className="fp-ref-content-grid">
              {/* Left Column: 2D Architectural CAD Floor Plan */}
              <div className="fp-ref-visual-col">
                <div className="fp-ref-plan-viewport">
                  {/* Mobile Chevrons flanking the plan */}
                  <button
                    type="button"
                    className="fp-ref-mobile-nav-btn prev"
                    onClick={handlePrev}
                    aria-label="Previous floor plan"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>

                  {/* 2D Architectural CAD Layout Vector */}
                  <div className="fp-ref-svg-wrapper" onClick={handleEnquire} title="Click to unlock complete floor plan">
                    {currentPlan.layoutType === "2bhk-s" ? (
                      <Ace2BhkSmartSVG />
                    ) : currentPlan.layoutType === "2bhk-l" ? (
                      <Ace2BhkLargeSVG />
                    ) : currentPlan.layoutType === "3bhk" ? (
                      <Ace3BhkImperialSVG />
                    ) : (
                      <AceTypicalTowerPlateSVG />
                    )}

                    {/* Frosted Glass Overlay with Lock Button */}
                    <div className="fp-ref-lock-overlay">
                      <div className="fp-ref-lock-card">
                        <div className="fp-lock-icon-outer" aria-hidden="true">
                          <div className="fp-lock-icon-inner">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="5" y="11" width="14" height="10" rx="2" />
                              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                              <line x1="12" y1="15" x2="12" y2="17" />
                            </svg>
                          </div>
                        </div>
                        <span className="fp-lock-badge-title">DOWNLOAD</span>
                        <span className="fp-lock-badge-desc">Click to Unlock Plan</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="fp-ref-mobile-nav-btn next"
                    onClick={handleNext}
                    aria-label="Next floor plan"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Right Column: Unit Details & Official Dimensions */}
              <div className="fp-ref-spec-col">
                <div className="fp-ref-spec-header">
                  <h3 className="fp-ref-plot-title">{currentPlan.unitType}</h3>
                </div>

                <div className="fp-ref-spec-list">
                  {currentPlan.specs.map((item, i) => (
                    <div key={i} className="fp-ref-spec-item">
                      <span className="spec-label">{item.label}</span>
                      {item.isStatus ? (
                        <span className="spec-value status-indicator">
                          <span className={`status-dot ${currentPlan.statusAvailable ? "is-available" : "is-limited"}`} />
                          {item.value}
                        </span>
                      ) : (
                        <span className={`spec-value ${item.isHighlight ? "highlight-carpet" : ""}`}>
                          {item.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Desktop Right Chevron Navigation */}
            <button
              type="button"
              className="fp-ref-nav-btn next"
              onClick={handleNext}
              aria-label="Next floor plan"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Room Dimensions & Plan Details Modal */}
      {showDimensionsModal && (
        <div className="floorplan-modal-backdrop" onClick={() => setShowDimensionsModal(false)}>
          <div className="floorplan-modal-window" onClick={(e) => e.stopPropagation()}>
            <button
              className="floorplan-modal-close"
              onClick={() => setShowDimensionsModal(false)}
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="floorplan-modal-content">
              <span className="modal-eyebrow">Ace Ayodhya Official Brochure Specifications</span>
              <h3 className="modal-title">{currentPlan.unitType}</h3>
              <p className="modal-desc">
                Total Carpet: <strong>{currentPlan.specs.find((s) => s.isHighlight)?.value}</strong>
              </p>

              {/* Carpet Area Statement from Brochure PDF */}
              <div className="modal-dimensions-table">
                <h4>Carpet Area Statement:</h4>
                <div className="dimensions-grid">
                  {currentPlan.specs.map((item, i) => (
                    <div key={i} className="dim-row">
                      <span className="dim-name">{item.label}</span>
                      <span className="dim-size">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-action-box">
                <p>
                  Receive the official high-resolution architectural layout, master floor plan PDF, and unit cost sheet directly via WhatsApp / Email.
                </p>
                <button
                  className="btn solid modal-submit-btn"
                  onClick={() => {
                    setShowDimensionsModal(false);
                    if (onEnquire) onEnquire(`Floor Plan - ${currentPlan.unitType}`);
                  }}
                >
                  <span>Receive Brochure PDF &amp; Pricing</span>
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* =========================================================================
   AUTHENTIC 2D ARCHITECTURAL CAD VECTORS FROM ACE AYODHYA BROCHURE PDF
   ========================================================================= */

// 1. ACE AYODHYA 2 BHK L (Page 4 of PDF: 772 RERA + 72 Balcony = 844 Total Carpet)
function Ace2BhkLargeSVG() {
  return (
    <svg viewBox="0 0 460 420" className="fp-cad-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background fill */}
      <rect width="460" height="420" fill="#faf7f2" />

      {/* Room Floor Areas */}
      {/* Living Room & Dining Hall */}
      <rect x="145" y="105" width="145" height="180" fill="#fcfbf8" />
      {/* Sit-out Balcony */}
      <rect x="145" y="45" width="85" height="60" fill="#f0ebe1" stroke="#d5ccbe" strokeWidth="1" strokeDasharray="3 3" />
      {/* Timber deck on balcony */}
      <line x1="145" y1="65" x2="230" y2="65" stroke="#dfd6c8" strokeWidth="0.8" />
      <line x1="145" y1="85" x2="230" y2="85" stroke="#dfd6c8" strokeWidth="0.8" />

      {/* Balcony Furniture & Plant */}
      <circle cx="195" cy="75" r="10" fill="#ffffff" stroke="#a09485" strokeWidth="1" />
      <ellipse cx="178" cy="75" rx="5" ry="4" fill="#e8dfd2" stroke="#a09485" strokeWidth="0.8" />
      <ellipse cx="212" cy="75" rx="5" ry="4" fill="#e8dfd2" stroke="#a09485" strokeWidth="0.8" />
      <circle cx="158" cy="58" r="6" fill="#d9e5d4" stroke="#7b9972" strokeWidth="0.8" />

      {/* Living Room Furniture (3.20 x 5.30 m) */}
      <rect x="155" y="125" width="22" height="60" rx="3" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <rect x="182" y="140" width="16" height="30" rx="2" fill="#f8f4ee" stroke="#9e9182" strokeWidth="0.8" />
      <line x1="230" y1="130" x2="230" y2="180" stroke="#1c1714" strokeWidth="2" />
      <text x="180" y="200" fontSize="9" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">LIVING ROOM</text>
      <text x="180" y="211" fontSize="7.5" fill="#a09485" fontFamily="sans-serif">3.20X5.30 (10'6"X17'5")</text>

      {/* Dining Area (1.61 x 2.98 m) */}
      <rect x="220" y="225" width="30" height="20" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <circle cx="228" cy="218" r="3" fill="#eee7dc" stroke="#a09485" strokeWidth="0.8" />
      <circle cx="242" cy="218" r="3" fill="#eee7dc" stroke="#a09485" strokeWidth="0.8" />
      <circle cx="228" cy="252" r="3" fill="#eee7dc" stroke="#a09485" strokeWidth="0.8" />
      <circle cx="242" cy="252" r="3" fill="#eee7dc" stroke="#a09485" strokeWidth="0.8" />

      {/* Kitchen & Dry Yard (3.28 x 2.45 m) */}
      <rect x="185" y="285" width="135" height="75" fill="#f5f0e8" />
      <rect x="200" y="340" width="115" height="18" fill="#eae3d7" stroke="#9e9182" strokeWidth="1" />
      <rect x="255" y="342" width="20" height="12" rx="2" fill="#ffffff" stroke="#7a7065" strokeWidth="0.8" />
      <rect x="215" y="342" width="20" height="12" rx="2" fill="#ded5c6" stroke="#7a7065" strokeWidth="0.8" />
      <text x="215" y="315" fontSize="8" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">KITCHEN</text>
      <text x="215" y="325" fontSize="7" fill="#a09485" fontFamily="sans-serif">3.28X2.45</text>

      {/* Dry Yard (1.52 x 1.93 m) */}
      <rect x="260" y="285" width="50" height="55" fill="#ede7dc" stroke="#d5ccbe" strokeDasharray="2 2" strokeWidth="0.8" />
      <rect x="275" y="315" width="16" height="16" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="0.8" />
      <text x="283" y="326" fontSize="6.5" fill="#7a7065" textAnchor="middle">W.M</text>

      {/* Foyer & Aangan (1.51 x 1.37 m) */}
      <rect x="85" y="275" width="95" height="45" fill="#f8f4ee" />
      <text x="135" y="295" fontSize="7.5" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">FOYER</text>
      <text x="95" y="295" fontSize="7.5" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">AANGAN</text>

      {/* Bedroom 2 (3.13 x 3.35 m) */}
      <rect x="235" y="105" width="85" height="95" fill="#f8f4ee" />
      <rect x="245" y="115" width="55" height="45" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <rect x="250" y="118" width="20" height="10" rx="1" fill="#eae3d7" />
      <rect x="275" y="118" width="20" height="10" rx="1" fill="#eae3d7" />
      <rect x="245" y="180" width="55" height="10" fill="#ded5c6" stroke="#9e9182" strokeWidth="0.8" />
      <text x="250" y="165" fontSize="8" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">BEDROOM 2</text>
      <text x="250" y="174" fontSize="7" fill="#a09485" fontFamily="sans-serif">3.13X3.35 (10'3"X11'0")</text>

      {/* Bedroom 1 (Master 3.20 x 4.35 m with Bay Window) */}
      <rect x="325" y="100" width="85" height="110" fill="#f8f4ee" />
      <rect x="340" y="130" width="55" height="60" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <rect x="345" y="178" width="20" height="10" rx="1" fill="#eae3d7" />
      <rect x="370" y="178" width="20" height="10" rx="1" fill="#eae3d7" />
      {/* Bay Window */}
      <rect x="325" y="93" width="75" height="7" fill="#c9e4eb" stroke="#5294a5" strokeWidth="0.8" />
      <text x="345" y="88" fontSize="7" fill="#5294a5" fontFamily="sans-serif" fontWeight="bold">BAY WINDOW</text>
      <text x="340" y="115" fontSize="8" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">BEDROOM 1</text>
      <text x="340" y="124" fontSize="7" fill="#a09485" fontFamily="sans-serif">3.20X4.35 (10'6"X14'3")</text>

      {/* Toilet 1 (Attached to Bedroom 1) */}
      <rect x="330" y="215" width="70" height="50" fill="#ede7dc" />
      <ellipse cx="345" cy="245" rx="6" ry="8" fill="#ffffff" stroke="#9e9182" strokeWidth="0.8" />
      <rect x="375" y="225" width="18" height="30" rx="3" fill="#ffffff" stroke="#9e9182" strokeWidth="0.8" />

      {/* Toilet 2 (Common) */}
      <rect x="260" y="220" width="45" height="60" fill="#ede7dc" />
      <ellipse cx="280" cy="240" rx="6" ry="8" fill="#ffffff" stroke="#9e9182" strokeWidth="0.8" />

      {/* SOLID CAD WALLS */}
      {/* Outer Perimeter */}
      <path
        d="M 140 40 H 235 V 95 H 415 V 270 H 330 V 365 H 180 V 325 H 80 V 270 H 140 Z"
        stroke="#1c1714"
        strokeWidth="5"
        fill="none"
      />
      {/* Partitions */}
      <line x1="235" y1="95" x2="235" y2="285" stroke="#1c1714" strokeWidth="3" />
      <line x1="325" y1="95" x2="325" y2="270" stroke="#1c1714" strokeWidth="3" />
      <line x1="140" y1="105" x2="235" y2="105" stroke="#1c1714" strokeWidth="3" />
      <line x1="180" y1="285" x2="330" y2="285" stroke="#1c1714" strokeWidth="3" />
      <line x1="260" y1="215" x2="330" y2="215" stroke="#1c1714" strokeWidth="3" />

      {/* Balcony Glass Sliding Door */}
      <line x1="145" y1="105" x2="230" y2="105" stroke="#d6a553" strokeWidth="4" />

      {/* Door Swings */}
      <path d="M 145 270 A 24 24 0 0 1 169 294" fill="none" stroke="#9e9182" strokeWidth="0.8" strokeDasharray="2 2" />
      <path d="M 240 200 A 22 22 0 0 1 262 222" fill="none" stroke="#9e9182" strokeWidth="0.8" strokeDasharray="2 2" />
      <path d="M 330 200 A 22 22 0 0 1 352 222" fill="none" stroke="#9e9182" strokeWidth="0.8" strokeDasharray="2 2" />

      {/* Entrance Arrow */}
      <polygon points="65,290 77,284 77,296" fill="#d6a553" />
    </svg>
  );
}

// 2. ACE AYODHYA 2 BHK S (Page 6 of PDF: 743 RERA + 63 Balcony = 806 Total Carpet)
function Ace2BhkSmartSVG() {
  return (
    <svg viewBox="0 0 460 420" className="fp-cad-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="420" fill="#faf7f2" />

      {/* Living Room & Dining Hall */}
      <rect x="260" y="160" width="115" height="150" fill="#fcfbf8" />
      {/* Sit-out Balcony */}
      <rect x="260" y="310" width="80" height="55" fill="#f0ebe1" stroke="#d5ccbe" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="285" cy="335" r="9" fill="#ffffff" stroke="#a09485" strokeWidth="1" />
      <ellipse cx="270" cy="335" rx="4" ry="3.5" fill="#e8dfd2" />
      <ellipse cx="300" cy="335" rx="4" ry="3.5" fill="#e8dfd2" />

      {/* Living Room Furniture (3.20 x 5.10 m) */}
      <rect x="345" y="180" width="18" height="55" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <line x1="270" y1="180" x2="270" y2="230" stroke="#1c1714" strokeWidth="2" />
      <text x="275" y="240" fontSize="8" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">LIVING ROOM</text>
      <text x="275" y="250" fontSize="7" fill="#a09485" fontFamily="sans-serif">3.20X5.10 (10'6"X16'9")</text>

      {/* Dining Area (1.61 x 2.78 m) */}
      <rect x="220" y="150" width="30" height="18" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <circle cx="228" cy="143" r="2.5" fill="#eee7dc" />
      <circle cx="242" cy="143" r="2.5" fill="#eee7dc" />

      {/* Kitchen & Dry Yard at Top (2.90 x 2.45 m) */}
      <rect x="210" y="80" width="115" height="60" fill="#f5f0e8" />
      <rect x="235" y="85" width="85" height="16" fill="#eae3d7" stroke="#9e9182" strokeWidth="0.8" />
      <text x="245" y="115" fontSize="7.5" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">KITCHEN</text>
      <text x="245" y="124" fontSize="6.5" fill="#a09485" fontFamily="sans-serif">2.90X2.45</text>

      {/* Dry Yard */}
      <rect x="180" y="80" width="40" height="50" fill="#ede7dc" stroke="#d5ccbe" strokeDasharray="2 2" strokeWidth="0.8" />
      <text x="190" y="110" fontSize="6" fill="#7a7065">DRY YARD</text>

      {/* Foyer & Aangan at Top-Right */}
      <rect x="310" y="80" width="45" height="70" fill="#f8f4ee" />
      <text x="315" y="105" fontSize="6.5" fill="#7a7065" fontWeight="bold">AANGAN</text>
      <text x="315" y="125" fontSize="6.5" fill="#7a7065" fontWeight="bold">FOYER</text>

      {/* Master Bedroom 1 (3.20 x 4.35 m) */}
      <rect x="85" y="195" width="85" height="110" fill="#f8f4ee" />
      <rect x="95" y="225" width="55" height="55" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      {/* Bay Window */}
      <rect x="85" y="305" width="75" height="7" fill="#c9e4eb" stroke="#5294a5" strokeWidth="0.8" />
      <text x="95" y="325" fontSize="7" fill="#5294a5" fontWeight="bold">BAY WINDOW</text>
      <text x="95" y="210" fontSize="7.5" fill="#7a7065" fontWeight="bold">BEDROOM 1</text>
      <text x="95" y="220" fontSize="6.5" fill="#a09485">3.20X4.35</text>

      {/* Bedroom 2 (3.13 x 3.35 m) */}
      <rect x="175" y="195" width="80" height="90" fill="#f8f4ee" />
      <rect x="185" y="225" width="50" height="50" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <text x="185" y="210" fontSize="7.5" fill="#7a7065" fontWeight="bold">BEDROOM 2</text>
      <text x="185" y="220" fontSize="6.5" fill="#a09485">3.13X3.35</text>

      {/* Toilets */}
      <rect x="100" y="145" width="65" height="45" fill="#ede7dc" />
      <rect x="170" y="135" width="45" height="55" fill="#ede7dc" />

      {/* CAD Solid Walls */}
      <path
        d="M 175 75 H 355 V 365 H 255 V 310 H 80 V 190 H 175 Z"
        stroke="#1c1714"
        strokeWidth="5"
        fill="none"
      />
      <line x1="175" y1="190" x2="175" y2="305" stroke="#1c1714" strokeWidth="3" />
      <line x1="255" y1="150" x2="255" y2="310" stroke="#1c1714" strokeWidth="3" />
      <line x1="260" y1="310" x2="340" y2="310" stroke="#d6a553" strokeWidth="4" />

      {/* Entrance Arrow */}
      <polygon points="360,95 348,89 348,101" fill="#d6a553" />
    </svg>
  );
}

// 3. ACE AYODHYA 3 BHK (Page 5 of PDF: 968 RERA + 139 Balcony = 1,107 Total Carpet)
function Ace3BhkImperialSVG() {
  return (
    <svg viewBox="0 0 460 420" className="fp-cad-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="420" fill="#faf7f2" />

      {/* Central Living & Dining Salon */}
      <rect x="195" y="120" width="95" height="150" fill="#fcfbf8" />

      {/* Living Balcony at Top */}
      <rect x="195" y="60" width="75" height="60" fill="#f0ebe1" stroke="#d5ccbe" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="225" cy="88" r="9" fill="#ffffff" stroke="#a09485" strokeWidth="1" />

      {/* Living Furniture (3.20 x 5.30 m) */}
      <rect x="200" y="135" width="18" height="50" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <line x1="275" y1="135" x2="275" y2="185" stroke="#1c1714" strokeWidth="2" />
      <text x="210" y="200" fontSize="8" fill="#7a7065" fontFamily="sans-serif" fontWeight="bold">LIVING ROOM</text>
      <text x="210" y="210" fontSize="7" fill="#a09485" fontFamily="sans-serif">3.20X5.30 (10'6"X17'5")</text>

      {/* Dining Area (1.51 x 2.98 m) */}
      <rect x="180" y="225" width="30" height="18" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />

      {/* Kitchen & Dry Yard at Bottom */}
      <rect x="180" y="275" width="95" height="65" fill="#f5f0e8" />
      <rect x="195" y="322" width="75" height="16" fill="#eae3d7" stroke="#9e9182" strokeWidth="0.8" />
      <text x="200" y="295" fontSize="7.5" fill="#7a7065" fontWeight="bold">KITCHEN</text>
      <text x="200" y="305" fontSize="6.5" fill="#a09485">3.20X2.45</text>
      {/* Dry Yard */}
      <rect x="140" y="275" width="40" height="50" fill="#ede7dc" stroke="#d5ccbe" strokeDasharray="2 2" strokeWidth="0.8" />
      <text x="145" y="300" fontSize="6" fill="#7a7065">DRY YARD</text>

      {/* Foyer & Aangan at Bottom Right */}
      <rect x="275" y="275" width="70" height="45" fill="#f8f4ee" />
      <text x="280" y="295" fontSize="6.5" fill="#7a7065" fontWeight="bold">FOYER</text>
      <text x="315" y="295" fontSize="6.5" fill="#7a7065" fontWeight="bold">AANGAN</text>

      {/* Master Bedroom 1 (Right Wing 3.20 x 4.35 m) */}
      <rect x="290" y="145" width="85" height="110" fill="#f8f4ee" />
      <rect x="305" y="165" width="55" height="55" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <text x="305" y="235" fontSize="7.5" fill="#7a7065" fontWeight="bold">BEDROOM 1</text>
      <text x="305" y="245" fontSize="6.5" fill="#a09485">3.20X4.35 (10'6"X14'3")</text>

      {/* Master Balcony & Ensuite Toilet (Top Right) */}
      <rect x="340" y="60" width="45" height="85" fill="#f0ebe1" stroke="#d5ccbe" strokeDasharray="3 3" strokeWidth="0.8" />
      <circle cx="362" cy="80" r="7" fill="#ffffff" stroke="#a09485" strokeWidth="0.8" />
      <rect x="290" y="60" width="50" height="65" fill="#ede7dc" />
      <text x="295" y="85" fontSize="6.5" fill="#7a7065">TOILET</text>

      {/* Bedroom 2 (Center Left 3.05 x 3.35 m) */}
      <rect x="110" y="120" width="80" height="90" fill="#f8f4ee" />
      <rect x="120" y="140" width="50" height="48" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <text x="120" y="132" fontSize="7.5" fill="#7a7065" fontWeight="bold">BEDROOM 2</text>

      {/* Bedroom 3 (Far Left Wing 3.20 x 4.35 m with Corner Balcony) */}
      <rect x="45" y="120" width="65" height="110" fill="#f8f4ee" />
      <rect x="52" y="140" width="48" height="50" rx="2" fill="#ffffff" stroke="#9e9182" strokeWidth="1" />
      <text x="52" y="210" fontSize="7" fill="#7a7065" fontWeight="bold">BEDROOM 3</text>
      <text x="52" y="220" fontSize="6" fill="#a09485">3.20X4.35</text>
      {/* Corner Balcony */}
      <rect x="45" y="65" width="45" height="55" fill="#f0ebe1" stroke="#d5ccbe" strokeDasharray="3 3" strokeWidth="0.8" />
      <circle cx="65" cy="88" r="6" fill="#ffffff" stroke="#a09485" strokeWidth="0.8" />

      {/* CAD Solid Walls */}
      <path
        d="M 40 60 H 90 V 115 H 195 V 55 H 385 V 255 H 345 V 340 H 140 V 270 H 40 Z"
        stroke="#1c1714"
        strokeWidth="5"
        fill="none"
      />
      <line x1="195" y1="115" x2="195" y2="270" stroke="#1c1714" strokeWidth="3" />
      <line x1="290" y1="120" x2="290" y2="270" stroke="#1c1714" strokeWidth="3" />
      <line x1="110" y1="115" x2="110" y2="225" stroke="#1c1714" strokeWidth="3" />

      {/* Entrance Arrow */}
      <polygon points="345,310 333,304 333,316" fill="#d6a553" />
    </svg>
  );
}

// 4. ACE AYODHYA TYPICAL TOWER A & B MASTER FLOOR PLATE (Page 2 of PDF: 8 Units Symmetrical Plate)
function AceTypicalTowerPlateSVG() {
  return (
    <svg viewBox="0 0 520 420" className="fp-cad-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="520" height="420" fill="#faf7f2" />

      {/* Central Wide Lift Lobby & Core */}
      <rect x="135" y="170" width="250" height="75" fill="#ded5c6" stroke="#b0a290" strokeWidth="1" />
      <rect x="180" y="195" width="160" height="25" fill="#f2ede4" />
      <text x="260" y="212" fontSize="7" fill="#4a423b" fontWeight="bold" textAnchor="middle">1.50M WIDE PASSAGE</text>
      <text x="185" y="185" fontSize="6.5" fill="#7a7065">2.10M WIDE LIFT LOBBY</text>
      <text x="335" y="185" fontSize="6.5" fill="#7a7065">2.10M WIDE LIFT LOBBY</text>

      {/* 4 High Speed Lifts */}
      <rect x="195" y="172" width="22" height="18" fill="#ffffff" stroke="#7a7065" strokeWidth="0.8" />
      <rect x="220" y="172" width="22" height="18" fill="#ffffff" stroke="#7a7065" strokeWidth="0.8" />
      <rect x="278" y="172" width="22" height="18" fill="#ffffff" stroke="#7a7065" strokeWidth="0.8" />
      <rect x="303" y="172" width="22" height="18" fill="#ffffff" stroke="#7a7065" strokeWidth="0.8" />

      {/* Dual Fire Staircases */}
      <rect x="138" y="175" width="24" height="45" fill="#ffffff" stroke="#7a7065" strokeWidth="0.8" />
      <line x1="138" y1="185" x2="162" y2="185" stroke="#7a7065" strokeWidth="0.6" />
      <line x1="138" y1="195" x2="162" y2="195" stroke="#7a7065" strokeWidth="0.6" />
      <line x1="138" y1="205" x2="162" y2="205" stroke="#7a7065" strokeWidth="0.6" />
      <rect x="358" y="195" width="24" height="45" fill="#ffffff" stroke="#7a7065" strokeWidth="0.8" />

      {/* TOP WING FLATS */}
      {/* Flat 01: 3 BHK Corner (Top-Left) */}
      <rect x="40" y="60" width="105" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="92" y="105" fontSize="8.5" fill="#8a3822" fontWeight="bold" textAnchor="middle">FLAT 01</text>
      <text x="92" y="117" fontSize="7" fill="#4a423b" textAnchor="middle">3 BHK (1,107 Sq.Ft.)</text>

      {/* Flat 02: 2 BHK L (Top-Center-Left) */}
      <rect x="150" y="60" width="80" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="190" y="105" fontSize="8.5" fill="#1c1714" fontWeight="bold" textAnchor="middle">FLAT 02</text>
      <text x="190" y="117" fontSize="7" fill="#4a423b" textAnchor="middle">2 BHK L (844 Sq.Ft.)</text>

      {/* Flat 05: 2 BHK L (Top-Center-Right) */}
      <rect x="290" y="60" width="80" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="330" y="105" fontSize="8.5" fill="#1c1714" fontWeight="bold" textAnchor="middle">FLAT 05</text>
      <text x="330" y="117" fontSize="7" fill="#4a423b" textAnchor="middle">2 BHK L (844 Sq.Ft.)</text>

      {/* Flat 06: 3 BHK Corner (Top-Right) */}
      <rect x="375" y="60" width="105" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="427" y="105" fontSize="8.5" fill="#8a3822" fontWeight="bold" textAnchor="middle">FLAT 06</text>
      <text x="427" y="117" fontSize="7" fill="#4a423b" textAnchor="middle">3 BHK (1,107 Sq.Ft.)</text>

      {/* BOTTOM WING FLATS */}
      {/* Flat 04: 3 BHK Corner (Bottom-Left) */}
      <rect x="40" y="250" width="105" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="92" y="295" fontSize="8.5" fill="#8a3822" fontWeight="bold" textAnchor="middle">FLAT 04</text>
      <text x="92" y="307" fontSize="7" fill="#4a423b" textAnchor="middle">3 BHK (1,107 Sq.Ft.)</text>

      {/* Flat 03: 2 BHK S (Bottom-Center-Left) */}
      <rect x="150" y="250" width="80" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="190" y="295" fontSize="8.5" fill="#1c1714" fontWeight="bold" textAnchor="middle">FLAT 03</text>
      <text x="190" y="307" fontSize="7" fill="#4a423b" textAnchor="middle">2 BHK S (805 Sq.Ft.)</text>

      {/* Flat 08: 2 BHK S (Bottom-Center-Right) */}
      <rect x="290" y="250" width="80" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="330" y="295" fontSize="8.5" fill="#1c1714" fontWeight="bold" textAnchor="middle">FLAT 08</text>
      <text x="330" y="307" fontSize="7" fill="#4a423b" textAnchor="middle">2 BHK S (805 Sq.Ft.)</text>

      {/* Flat 07: 3 BHK Corner (Bottom-Right) */}
      <rect x="375" y="250" width="105" height="105" fill="#f8f4ee" stroke="#1c1714" strokeWidth="1.5" />
      <text x="427" y="295" fontSize="8.5" fill="#8a3822" fontWeight="bold" textAnchor="middle">FLAT 07</text>
      <text x="427" y="307" fontSize="7" fill="#4a423b" textAnchor="middle">3 BHK (1,107 Sq.Ft.)</text>

      {/* Compass Indicator */}
      <circle cx="475" cy="385" r="16" fill="#ffffff" stroke="#d6a553" strokeWidth="1.2" />
      <path d="M 475 372 L 478 385 L 475 382 L 472 385 Z" fill="#8a3822" />
      <text x="475" y="398" fontSize="8" fill="#1c1714" fontWeight="bold" textAnchor="middle">N</text>
    </svg>
  );
}
