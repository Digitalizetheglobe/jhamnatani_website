"use client";

import { useEffect, useRef, useState } from "react";

const DISTANCE_LAYERS = [
  {
    id: "2km",
    tabLabel: "Within 2 km",
    items: [
      {
        id: "spandan",
        name: "Spandan Hospital",
        shortLabel: "SPANDAN HOSPITAL",
        category: "Hospital",
        time: "EST. ~ 5 MINS",
        km: "2 km",
        x: 31,
        y: 34,
        depth: 0.7,
      },
      {
        id: "phoenix",
        name: "Phoenix Mall of the Millennium",
        shortLabel: "PHOENIX MALL OF THE MILLENNIUM",
        category: "Mall",
        time: "EST. ~ 5 MINS",
        km: "2 km",
        x: 70,
        y: 32,
        depth: 0.75,
      },
    ],
  },
  {
    id: "4km",
    tabLabel: "Within 4 km",
    items: [
      {
        id: "podar",
        name: "Podar International School",
        shortLabel: "PODAR INTL. SCHOOL",
        category: "School",
        time: "EST. ~ 9 MINS",
        km: "3.5 km",
        x: 50,
        y: 14,
        depth: 1.0,
      },
      {
        id: "orchid",
        name: "Orchid International School",
        shortLabel: "ORCHID INTL. SCHOOL",
        category: "School",
        time: "EST. ~ 8 MINS",
        km: "3.5 km",
        x: 20,
        y: 57,
        depth: 1.05,
      },
      {
        id: "expressway",
        name: "Mumbai–Pune Express Highway",
        shortLabel: "MUMBAI–PUNE EXPRESSWAY",
        category: "Key Landmark",
        time: "EST. ~ 10 MINS",
        km: "4 km",
        x: 80,
        y: 54,
        depth: 1.1,
      },
      {
        id: "metro",
        name: "Proposed Metro Stations",
        shortLabel: "PROPOSED METRO STATIONS",
        category: "Key Landmark",
        time: "EST. ~ 10 MINS",
        km: "4 km",
        x: 52,
        y: 84,
        depth: 1.0,
      },
    ],
  },
  {
    id: "8km",
    tabLabel: "Within 8 km",
    items: [
      {
        id: "hinjawadi",
        name: "Rajiv Gandhi IT Park, Hinjawadi",
        shortLabel: "HINJAWADI IT PARK",
        category: "Key Landmark",
        time: "EST. ~ 18 MINS",
        km: "8 km",
        x: 20,
        y: 82,
        depth: 1.4,
      },
      {
        id: "balewadi",
        name: "Balewadi High Street",
        shortLabel: "BALEWADI HIGH STREET",
        category: "Key Landmark",
        time: "EST. ~ 20 MINS",
        km: "8.5 km",
        x: 81,
        y: 80,
        depth: 1.4,
      },
    ],
  },
];

const ALL_ITEMS = DISTANCE_LAYERS.flatMap((layer) =>
  layer.items.map((item) => ({ ...item, layerId: layer.id }))
);

export default function Location() {
  const [activeLayerId, setActiveLayerId] = useState("2km");
  const [mapMode, setMapMode] = useState("connectivity"); // "connectivity" | "actual"
  const [hoveredId, setHoveredId] = useState(null);

  // Smooth Framer-style cursor-following parallax state for constellation nodes
  const stageRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });

  const startAnimation = () => {
    if (rafRef.current) return;
    const step = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.085;
      currentRef.current.y += dy * 0.085;

      setCursorOffset({
        x: currentRef.current.x,
        y: currentRef.current.y,
      });

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        currentRef.current.x = targetRef.current.x;
        currentRef.current.y = targetRef.current.y;
        setCursorOffset({
          x: targetRef.current.x,
          y: targetRef.current.y,
        });
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleStageMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    targetRef.current = { x: nx, y: ny };
    startAnimation();
  };

  const handleStageMouseLeave = () => {
    targetRef.current = { x: 0, y: 0 };
    startAnimation();
  };

  const activeLayer =
    DISTANCE_LAYERS.find((layer) => layer.id === activeLayerId) ||
    DISTANCE_LAYERS[0];

  const focusedItem = hoveredId
    ? ALL_ITEMS.find((item) => item.id === hoveredId)
    : null;

  const statusText = focusedItem
    ? `${focusedItem.name} (${focusedItem.km})`
    : "Thergaon & Dange Chowk (Ace Ayodhya)";

  // Center banner shifts subtly in opposite direction for magnetic depth
  const centerX = 50 - cursorOffset.x * 1.4;
  const centerY = 50 - cursorOffset.y * 1.4;

  return (
    <section
      id="location"
      className="strat-connect-section"
      data-bg="#fbf8f3"
      data-ink="#1c1714"
    >
      <div className="strat-connect-container">
        <div className="loc-editorial-shell">
          {/* LEFT COLUMN: Light Editorial Panel (Website Typography & Colors) */}
          <div className="loc-editorial-left">
            <div className="loc-left-top">
              <span className="strat-connect-eyebrow">CONNECTIVITY AND MAP</span>
              <h2 className="strat-connect-title">
                At the Heart of
                <br />
                Thergaon &amp; Dange Chowk
              </h2>
              <p className="loc-editorial-desc">
                Strategically located near Dange Chowk on the Aundh–Ravet BRTS
                Road in Thergaon, Ace Ayodhya keeps everyday essentials, premier
                schools, healthcare, Phoenix Mall of the Millennium, the
                Mumbai–Pune Express Highway, proposed metro stations, and
                Hinjawadi IT Park effortlessly close.
              </p>

              {/* 3 Distance Layer Tabs (Within 2 km | Within 4 km | Within 8 km) */}
              <div
                className="loc-layer-tabs"
                role="tablist"
                aria-label="Connectivity distance layers"
              >
                {DISTANCE_LAYERS.map((layer) => {
                  const isActive = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`loc-layer-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => {
                        setActiveLayerId(layer.id);
                        setHoveredId(null);
                      }}
                    >
                      <span>{layer.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Numbered Connectivity List for Active Layer */}
              <div className="loc-landmark-list" role="tabpanel">
                {activeLayer.items.map((item, idx) => {
                  const numStr = String(idx + 1).padStart(2, "0");
                  const isHighlighted = hoveredId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`loc-landmark-row ${
                        isHighlighted ? "is-highlighted" : ""
                      }`}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => {
                        setMapMode("connectivity");
                        setHoveredId(item.id);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setMapMode("connectivity");
                          setHoveredId(item.id);
                        }
                      }}
                    >
                      <div className="loc-row-left">
                        <span className="loc-row-index">{numStr}</span>
                        <div className="loc-row-info">
                          <span className="loc-row-name">{item.name}</span>
                          <span className="loc-row-meta">
                            {item.time} &bull; {item.category}
                          </span>
                        </div>
                      </div>
                      <span className="loc-row-km">{item.km}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Utility Links */}
            <div className="loc-left-footer">
              <button
                type="button"
                className="loc-footer-action loc-footer-explore"
                onClick={() =>
                  setMapMode((prev) =>
                    prev === "connectivity" ? "actual" : "connectivity"
                  )
                }
              >
                <span>
                  {mapMode === "connectivity"
                    ? "EXPLORE ACTUAL MAP"
                    : "EXPLORE CONNECTIVITY"}
                </span>
                <svg
                  viewBox="0 0 16 16"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 12L12 4M12 4H6M12 4V10" />
                </svg>
              </button>

              <a
                href="https://maps.google.com/maps?q=Ace+Ayodhya+Thergaon+Dange+Chowk+Pune"
                target="_blank"
                rel="noreferrer"
                className="loc-footer-action loc-footer-directions"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>GOOGLE DIRECTIONS</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Dark Interactive Constellation Map + Actual Google Map */}
          <div className="loc-editorial-right">
            {/* Top Status Bar & Map Mode Toggle */}
            <div className="loc-map-topbar">
              <div className="loc-map-status">
                <span className="loc-status-dot" aria-hidden="true" />
                <span className="loc-status-text">SHOWING: {statusText}</span>
              </div>

              <div
                className="loc-map-mode-switch"
                role="group"
                aria-label="Map view mode"
              >
                <button
                  type="button"
                  className={`loc-mode-btn ${
                    mapMode === "connectivity" ? "is-active" : ""
                  }`}
                  onClick={() => setMapMode("connectivity")}
                >
                  CONNECTIVITY
                </button>
                <button
                  type="button"
                  className={`loc-mode-btn ${
                    mapMode === "actual" ? "is-active" : ""
                  }`}
                  onClick={() => setMapMode("actual")}
                >
                  ACTUAL MAP
                </button>
              </div>
            </div>

            {/* Center Stage: Mirador-Style Cursor-Responsive Radial Constellation OR Actual Google Map */}
            <div className="loc-map-stage">
              {mapMode === "connectivity" ? (
                <div
                  ref={stageRef}
                  className="loc-constellation-stage"
                  onMouseMove={handleStageMouseMove}
                  onMouseLeave={handleStageMouseLeave}
                >
                  {/* Dynamic Hairline Spoke Connectors locked to moving nodes */}
                  <svg
                    className="loc-spoke-svg"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {ALL_ITEMS.map((item) => {
                      const nx = item.x + cursorOffset.x * item.depth * 3.2;
                      const ny = item.y + cursorOffset.y * item.depth * 3.0;
                      const inActiveLayer = item.layerId === activeLayerId;
                      const isFocused = hoveredId === item.id;
                      return (
                        <line
                          key={item.id}
                          x1={centerX}
                          y1={centerY}
                          x2={nx}
                          y2={ny}
                          className={`loc-spoke-line ${
                            isFocused
                              ? "is-focused"
                              : inActiveLayer
                              ? "is-layer-active"
                              : "is-layer-muted"
                          }`}
                        />
                      );
                    })}
                  </svg>

                  {/* Center Circular Banner Medallion (Replaces "M" in reference) */}
                  <div
                    className="loc-center-banner-circle"
                    style={{
                      left: `${centerX}%`,
                      top: `${centerY}%`,
                    }}
                  >
                    <img
                      src="/assets/landingpage/ace-ayodhya/hero.webp"
                      alt="Ace Ayodhya Towers"
                      className="loc-center-banner-img"
                    />
                    <span
                      className="loc-center-banner-ring"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Cursor-Reactive Floating Landmark Nodes */}
                  {ALL_ITEMS.map((item) => {
                    const nx = item.x + cursorOffset.x * item.depth * 3.2;
                    const ny = item.y + cursorOffset.y * item.depth * 3.0;
                    const inActiveLayer = item.layerId === activeLayerId;
                    const isFocused = hoveredId === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`loc-constellation-node ${
                          inActiveLayer ? "is-layer-active" : "is-layer-muted"
                        } ${isFocused ? "is-focused" : ""}`}
                        style={{
                          left: `${nx}%`,
                          top: `${ny}%`,
                        }}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => {
                          setActiveLayerId(item.layerId);
                          setHoveredId(item.id);
                        }}
                      >
                        <span className="loc-node-dot" aria-hidden="true" />
                        <span className="loc-node-distance">{item.km}</span>
                        <span className="loc-node-title">
                          {item.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="loc-actual-map-wrap">
                  <iframe
                    title="Ace Ayodhya Actual Location Map"
                    src="https://maps.google.com/maps?q=Ace+Ayodhya+Thergaon+Dange+Chowk+Pune&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    className="loc-actual-iframe"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            {/* Bottom 3-Column Epicentre Metadata Strip */}
            <div className="loc-map-bottombar">
              <div className="loc-meta-cell">
                <span className="loc-meta-kicker">PROJECT EPICENTRE</span>
                <strong className="loc-meta-val">
                  Ace Ayodhya, Thergaon
                </strong>
              </div>
              <div className="loc-meta-cell">
                <span className="loc-meta-kicker">COORDINATES</span>
                <strong className="loc-meta-val">18.6061° N</strong>
              </div>
              <div className="loc-meta-cell">
                <span className="loc-meta-kicker">LONGITUDE</span>
                <strong className="loc-meta-val">73.7654° E</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
