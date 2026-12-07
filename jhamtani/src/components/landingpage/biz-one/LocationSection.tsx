"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { BIZONE_DATA, type LandmarkItem } from "@/components/landingpage/biz-one/data/bizOneData";
import { ArrowUpRightIcon, ClockIcon, MapPinIcon } from "./Icons";

interface RadarPlacement {
  angleDeg: number;
  radius: number;
  lines: string[];
}

const RADAR_PLACEMENTS: Record<string, RadarPlacement> = {
  // Layer 1: Within 2 km (r: 72 -> 164)
  "Kokane Chowk": { angleDeg: -90, radius: 124, lines: ["Kokane Chowk"] },
  "Govind Garden Chowk": { angleDeg: -4, radius: 120, lines: ["Govind", "Garden"] },
  "Pimple Saudagar High Street": { angleDeg: 76, radius: 98, lines: ["Pimple", "Saudagar"] },
  "Rahatani Phata": { angleDeg: 136, radius: 104, lines: ["Rahatani", "Phata"] },

  // Layer 2: Within 4 km (r: 164 -> 256)
  "Dange Chowk": { angleDeg: -90, radius: 218, lines: ["Dange Chowk"] },
  "Wakad / Mumbai-Pune Expressway": {
    angleDeg: -24,
    radius: 218,
    lines: ["Wakad /", "Mumbai-Pune", "Expressway"],
  },
  "Phoenix Mall of the Millennium": {
    angleDeg: 36,
    radius: 198,
    lines: ["Phoenix Mall", "Millennium"],
  },
  "Kasarwadi Metro Station": {
    angleDeg: 118,
    radius: 192,
    lines: ["Kasarwadi", "Metro Station"],
  },
  "Aditya Birla Hospital": {
    angleDeg: -144,
    radius: 220,
    lines: ["Aditya Birla", "Hospital"],
  },

  // Layer 3: Within 6 km (r: 256 -> 348)
  "Chinchwad Railway Station": {
    angleDeg: -90,
    radius: 314,
    lines: ["Chinchwad", "Railway Station"],
  },
  "Pimpri Metro Station": {
    angleDeg: -34,
    radius: 312,
    lines: ["Pimpri Metro", "Station"],
  },
  "Baner High Street": {
    angleDeg: 24,
    radius: 294,
    lines: ["Baner", "High Street"],
  },
  Aundh: { angleDeg: 92, radius: 294, lines: ["Aundh"] },
  "Balewadi High Street": {
    angleDeg: -138,
    radius: 314,
    lines: ["Balewadi", "High Street"],
  },
};

function createArcWithLeftGap(cx: number, cy: number, r: number, gapDeg: number) {
  const startRad = ((180 + gapDeg) * Math.PI) / 180;
  const endRad = ((180 - gapDeg) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(startRad);
  const y1 = cy + r * Math.sin(startRad);
  const x2 = cx + r * Math.cos(endRad);
  const y2 = cy + r * Math.sin(endRad);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 1 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

interface LocationSectionProps {
  onOpenEnquiry: (context?: { title?: string; preference?: string; message?: string }) => void;
}

export default function LocationSection({ onOpenEnquiry }: LocationSectionProps) {
  const { headingLine1, headingLine2, description, coordinates, projectLabel, categories } =
    BIZONE_DATA.locationSection;

  const [activeCategory, setActiveCategory] = useState(categories[0].category);
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkItem | null>(null);
  const [viewMode, setViewMode] = useState<"radar" | "map">("radar");

  const currentGroup =
    categories.find((c) => c.category === activeCategory) ?? categories[0];

  const allLandmarks = useMemo(
    () =>
      categories.flatMap((group) =>
        group.items.map((item) => ({ ...item, groupName: group.category }))
      ),
    [categories]
  );

  // Compute verified non-overlapping concentric ring placements on the 720x720 radar
  const radarNodes = useMemo(() => {
    const cx = 360;
    const cy = 360;

    return allLandmarks.map((item, idx) => {
      const placement = RADAR_PLACEMENTS[item.name] ?? {
        angleDeg: -90 + idx * 30,
        radius: 210,
        lines: [item.name.split(" / ")[0]],
      };
      const rad = (placement.angleDeg * Math.PI) / 180;

      return {
        ...item,
        x: Number((cx + Math.cos(rad) * placement.radius).toFixed(2)),
        y: Number((cy + Math.sin(rad) * placement.radius).toFixed(2)),
        edgeX: Number((cx + Math.cos(rad) * 72).toFixed(2)),
        edgeY: Number((cy + Math.sin(rad) * 72).toFixed(2)),
        lines: placement.lines,
      };
    });
  }, [allLandmarks]);

  const mapQuery = selectedLandmark
    ? encodeURIComponent(selectedLandmark.query)
    : encodeURIComponent("Kokane Chowk, Pimple Saudagar, Pune 411017");

  const mapZoom = selectedLandmark
    ? selectedLandmark.distanceKm <= 1.5
      ? 15
      : selectedLandmark.distanceKm <= 8.5
        ? 13
        : 12
    : 15;

  const googleMapsUrl = selectedLandmark
    ? `https://www.google.com/maps/dir/?api=1&origin=${coordinates.lat},${coordinates.lng}&destination=${selectedLandmark.lat},${selectedLandmark.lng}&travelmode=driving`
    : `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;

  const selectedRadarNode = selectedLandmark
    ? radarNodes.find((n) => n.name === selectedLandmark.name) ?? null
    : null;

  return (
    <section
      id="connectivity"
      className="relative bg-[#EEEBE7] text-[#191F26] border-b border-[#191F26]/15"
    >
      {/* Full-Width Two-Tone Architectural Split Console */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left 5 Columns: Crisp Warm Stone Connectivity Ledger */}
        <div className="lg:col-span-5 bg-[#fff] border-b lg:border-b-0 lg:border-r border-[#191F26]/15 px-5 sm:px-8 lg:px-10 xl:px-12 py-14 lg:py-16 flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="pb-8 border-b border-[#191F26]/15">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A0725B] mb-3">
                Location &amp; Connectivity
              </p>
              <h2 className="font-serif font-light text-4xl sm:text-[44px] xl:text-[50px] leading-[1.04] tracking-tight text-[#191F26]">
                {headingLine1}
                <span className="block italic text-[#A0725B] mt-1">{headingLine2}</span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#4E555E] leading-relaxed">
                {description}
              </p>
            </div>

            {/* Print-Editorial Slash Category Switcher */}
            <div
              role="tablist"
              aria-label="Connectivity time zones"
              className="py-5 border-b border-[#191F26]/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"
            >
              {categories.map((group, idx) => {
                const isActive = group.category === activeCategory;
                return (
                  <React.Fragment key={group.category}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#191F26]/25 select-none">
                        /
                      </span>
                    )}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(group.category)}
                      className={`pb-1 border-b transition-colors cursor-pointer flex items-baseline gap-1.5 ${
                        isActive
                          ? "border-[#A0725B] text-[#191F26] font-semibold"
                          : "border-transparent text-[#6E757E] hover:text-[#191F26]"
                      }`}
                    >
                      <span>{group.category}</span>
                      <span className="font-mono text-[10px] opacity-70">
                        0{group.items.length}
                      </span>
                    </button>
                  </React.Fragment>
                );
              })}
            </div>

            {/* Hairline Landmark Directory */}
            <div className="divide-y divide-[#191F26]/12 border-b border-[#191F26]/15">
              {currentGroup.items.map((item, idx) => {
                const isSelected = selectedLandmark?.name === item.name;

                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedLandmark(isSelected ? null : item)}
                    className={`group w-full text-left py-4 pl-4 pr-2 border-l-2 transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? "border-[#A0725B] bg-[#191F26]/[0.05]"
                        : "border-transparent hover:border-[#191F26]/30 hover:bg-[#191F26]/[0.02]"
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-[11px] tracking-widest shrink-0 ${
                          isSelected ? "text-[#A0725B] font-semibold" : "text-[#858C95]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-sm sm:text-[15px] leading-snug truncate transition-colors ${
                            isSelected
                              ? "text-[#191F26] font-semibold"
                              : "text-[#191F26]/85 group-hover:text-[#191F26]"
                          }`}
                        >
                          {item.name}
                        </p>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E757E]">
                          Est. ~ {item.time}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-xs tracking-wider shrink-0 transition-colors ${
                        isSelected
                          ? "text-[#A0725B] font-bold"
                          : "text-[#4E555E] group-hover:text-[#191F26]"
                      }`}
                    >
                      {item.distance}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Editorial Action Row */}
          <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
            {selectedLandmark ? (
              <>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pb-1 border-b border-[#191F26] hover:border-[#A0725B] text-xs font-semibold uppercase tracking-[0.18em] text-[#191F26] hover:text-[#A0725B] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedLandmark(null)}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E757E] hover:text-[#191F26] transition-colors cursor-pointer"
                >
                  Show Project Location Only
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry({
                      title: "Jhamtani Bizone (Location)",
                      message:
                        "I would like location highlights, directions, and site visit details for Jhamtani Bizone at Kokane Chowk.",
                    })
                  }
                  className="inline-flex items-center gap-2 pb-1 border-b border-[#191F26] hover:border-[#A0725B] text-xs font-semibold uppercase tracking-[0.18em] text-[#191F26] hover:text-[#A0725B] transition-colors cursor-pointer"
                >
                  <span>Explore Location</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </button>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E757E] hover:text-[#191F26] transition-colors"
                >
                  <MapPinIcon className="w-3.5 h-3.5 text-[#A0725B]" />
                  <span>Google Directions</span>
                </a>
              </>
            )}
          </div>
        </div>

        {/* Right 7 Columns: Deep Architectural Cartography & Dual-Mode Stage */}
        <div className="lg:col-span-7 bg-[#111622] text-white flex flex-col justify-between relative overflow-hidden min-h-[540px] lg:min-h-[720px]">
          {/* Top Coordinate & Mode Bar */}
          <div className="relative z-20 px-5 sm:px-8 py-4 border-b border-white/10 bg-[#111622]/95 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-2 h-2 bg-[#A0725B] shrink-0" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C5A880] truncate">
                Showing: {selectedLandmark ? selectedLandmark.name : projectLabel}
              </span>
            </div>

            {/* Sharp Architectural Mode Switcher: Proximity Radar vs Live Map */}
            <div className="flex items-center border border-white/15 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("radar")}
                className={`px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  viewMode === "radar"
                    ? "bg-[#A0725B] text-white font-semibold"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Connectivity
              </button>
              <button
                type="button"
                onClick={() => setViewMode("map")}
                className={`px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] border-l border-white/15 transition-colors cursor-pointer ${
                  viewMode === "map"
                    ? "bg-[#A0725B] text-white font-semibold"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Live Map
              </button>
            </div>
          </div>

          {/* Center Interactive Stage */}
          <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden bg-[#14191F]">
            {viewMode === "radar" ? (
              <div className="relative w-full h-full min-h-[500px] sm:min-h-[600px] flex items-center justify-center p-4 sm:p-6 select-none bg-[#111622]">
                {/* Minimalist Concentric Proximity Radar (Verified Zero-Overlap 720x720 Geometry) */}
                <div className="relative w-full max-w-[640px] aspect-square flex items-center justify-center">
                  <svg
                    viewBox="0 0 720 720"
                    className="w-full h-full overflow-visible"
                    role="img"
                    aria-label="Concentric proximity radar around Jhamtani Bizone, Kokane Chowk"
                  >
                    {/* Inner Center Circle around Bizone Logo */}
                    <circle
                      cx="360"
                      cy="360"
                      r="72"
                      fill="none"
                      stroke="rgba(255,255,255,0.48)"
                      strokeWidth="1"
                    />

                    {/* 3 Concentric White Rings: 2 km, 4 km, 6 km */}
                    {[
                      { r: 164, gapDeg: 18, label: "Within 2 km", category: "Within 2 km" },
                      { r: 256, gapDeg: 12, label: "Within 4 km", category: "Within 4 km" },
                      { r: 348, gapDeg: 9, label: "Within 6 km", category: "Within 6 km" },
                    ].map((ring) => {
                      const isRingActive = activeCategory === ring.category;
                      return (
                        <g key={ring.label}>
                          <path
                            d={createArcWithLeftGap(360, 360, ring.r, ring.gapDeg)}
                            fill="none"
                            stroke={
                              isRingActive
                                ? "rgba(255,255,255,0.88)"
                                : "rgba(255,255,255,0.4)"
                            }
                            strokeWidth={isRingActive ? "1.2" : "0.95"}
                            className="transition-all duration-300"
                          />
                          <text
                            x={360 - ring.r}
                            y="360"
                            textAnchor="middle"
                            dominantBaseline="central"
                            transform={`rotate(-90 ${360 - ring.r} 360)`}
                            fill={
                              isRingActive
                                ? "#FFFFFF"
                                : "rgba(255,255,255,0.72)"
                            }
                            fontSize="11.5"
                            fontWeight={isRingActive ? "600" : "400"}
                            letterSpacing="0.04em"
                            className="cursor-pointer transition-colors"
                            onClick={() => setActiveCategory(ring.category)}
                          >
                            {ring.label}
                          </text>
                        </g>
                      );
                    })}

                    {/* Subtle Connector Line when a Landmark is Selected */}
                    {selectedRadarNode && (
                      <g>
                        <line
                          x1={selectedRadarNode.edgeX}
                          y1={selectedRadarNode.edgeY}
                          x2={selectedRadarNode.x}
                          y2={selectedRadarNode.y}
                          stroke="#C5A880"
                          strokeWidth="1.2"
                          strokeDasharray="3 4"
                        />
                        <circle
                          cx={selectedRadarNode.x}
                          cy={selectedRadarNode.y}
                          r="9"
                          fill="rgba(197,168,128,0.2)"
                          stroke="#C5A880"
                          strokeWidth="1"
                        />
                      </g>
                    )}

                    {/* All 14 Landmarks Centered Cleanly Inside Their Own Ring Band */}
                    {radarNodes.map((node) => {
                      const isSelected = selectedLandmark?.name === node.name;
                      const inActiveGroup = node.groupName === activeCategory;

                      return (
                        <g
                          key={node.name}
                          onClick={() => {
                            setActiveCategory(node.groupName);
                            setSelectedLandmark(isSelected ? null : node);
                          }}
                          className="cursor-pointer"
                          style={{
                            opacity: isSelected ? 1 : inActiveGroup ? 1 : 0.58,
                            transition: "opacity 250ms ease",
                          }}
                        >
                          {/* Larger hit area for effortless clicking */}
                          <circle cx={node.x} cy={node.y + 8} r="22" fill="transparent" />

                          {/* Crisp White / Champagne Dot Centered Above Label */}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isSelected ? 4.5 : 3}
                            fill={isSelected ? "#C5A880" : "#FFFFFF"}
                          />

                          {/* Centered Multi-line Label Strictly Contained Inside Its Band */}
                          <text
                            x={node.x}
                            y={node.y + 15}
                            textAnchor="middle"
                            fill={isSelected ? "#C5A880" : "rgba(255,255,255,0.88)"}
                            fontSize="11"
                            fontWeight={isSelected ? "600" : "400"}
                            fontFamily="var(--font-manrope), sans-serif"
                          >
                            {node.lines.map((line, lineIdx) => (
                              <tspan
                                key={line}
                                x={node.x}
                                dy={lineIdx === 0 ? 0 : 13.5}
                              >
                                {line}
                              </tspan>
                            ))}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Centered White Jhamtani Bizone Logo Inside Inner Circle (Logo already includes KOKANE CHOWK) */}
                  <button
                    type="button"
                    onClick={() => setSelectedLandmark(null)}
                    aria-label="Reset radar to Jhamtani Bizone, Kokane Chowk"
                    className="absolute inset-0 m-auto w-[112px] h-[112px] rounded-full flex items-center justify-center cursor-pointer group"
                  >
                    <Image
                      src={BIZONE_DATA.brand.logo}
                      alt="Jhamtani Bizone Logo"
                      width={110}
                      height={52}
                      className="w-20 sm:w-24 h-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                </div>
              </div>
            ) : (
              <iframe
                key={`${mapQuery}-${mapZoom}`}
                title={
                  selectedLandmark
                    ? `Map showing ${selectedLandmark.name}`
                    : "Map showing Jhamtani Bizone at Kokane Chowk, Pimple Saudagar"
                }
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=${mapZoom}&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[420px] sm:min-h-[520px] grayscale-[30%] contrast-[1.06]"
              />
            )}
          </div>

          {/* Bottom Flush Telemetry Ledger Bar (Sharp Architectural Spec Strip — Zero Floating Blobs) */}
          <div className="relative z-20 border-t border-white/15 bg-[#111622] grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-white/10">
            <div className="p-4 sm:p-5 col-span-2 sm:col-span-2">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#C5A880]">
                {selectedLandmark ? "Selected Destination" : "Project Epicentre"}
              </span>
              <p className="font-serif text-lg sm:text-xl text-white mt-0.5 truncate">
                {selectedLandmark ? selectedLandmark.name : "Jhamtani Bizone, Kokane Chowk"}
              </p>
            </div>

            <div className="p-4 sm:p-5">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45">
                {selectedLandmark ? "Road Distance" : "Coordinates"}
              </span>
              <p className="font-mono text-sm sm:text-base font-semibold text-[#C5A880] mt-1">
                {selectedLandmark
                  ? selectedLandmark.distance
                  : `${coordinates.lat.toFixed(4)}° N`}
              </p>
            </div>

            <div className="p-4 sm:p-5">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45">
                {selectedLandmark ? "Est. Drive Time" : "Longitude"}
              </span>
              <p className="font-mono text-sm sm:text-base font-semibold text-white mt-1 flex items-center gap-1.5">
                {selectedLandmark ? (
                  <>
                    <ClockIcon className="w-3.5 h-3.5 text-[#A0725B]" />
                    <span>~ {selectedLandmark.time}</span>
                  </>
                ) : (
                  <span>{coordinates.lng.toFixed(4)}° E</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
