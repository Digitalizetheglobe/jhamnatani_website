"use client";

import { useState } from "react";

interface LocationItem {
  name: string;
  distance: string;
  time: string;
}

interface LocationGroup {
  category: string;
  items: LocationItem[];
}

const SITE_ADDRESS =
  "RH/6, Late Bajirao Gyanba Lonkar Path, Jadhav Nagar, Mundhwa, Pune – 411036";

const locationsData: LocationGroup[] = [
  {
    category: "Hospital",
    items: [
      {
        name: "Manipal Hospital, Kharadi",
        distance: "3.5 km",
        time: "9 mins",
      },
    ],
  },
  {
    category: "School",
    items: [
      {
        name: "The Orbis School",
        distance: "1.8 km",
        time: "5 mins",
      },
    ],
  },
  {
    category: "Mall & Hospitality",
    items: [
      {
        name: "Seasons Mall",
        distance: "2.2 km",
        time: "6 mins",
      },
      {
        name: "Amanora Mall",
        distance: "2.3 km",
        time: "6 mins",
      },
      {
        name: "The Westin",
        distance: "3.0 km",
        time: "8 mins",
      },
    ],
  },
  {
    category: "Key Landmarks & Transit",
    items: [
      {
        name: "Hadapsar Railway Station",
        distance: "0.5 km",
        time: "2 mins",
      },
      {
        name: "Kalyani Nagar Metro Station",
        distance: "4.0 km",
        time: "10 mins",
      },
      {
        name: "Pune Airport",
        distance: "7.5 km",
        time: "18 mins",
      },
    ],
  },
];

const ALL_ITEMS = locationsData.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.category }))
);

export default function Location() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const visibleItems =
    activeCategory === "All"
      ? ALL_ITEMS
      : ALL_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="location"
      className="relative z-[30] w-full py-16 sm:py-20 lg:py-24 bg-[#fbf8f2] border-t border-[#e2d9c8]/70"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="block text-xs font-medium uppercase tracking-[0.25em] text-[#A0725B] mb-2.5">
              Location & Connectivity
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#26231f] leading-tight">
              At the Heart of Access. Away from the Rush.
            </h2>
          </div>

          <div className="lg:text-right max-w-md">
            <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-[#A0725B] font-medium mb-1">
              Project Site
            </span>
            <p className="text-xs sm:text-sm text-[#6f685c] leading-relaxed">
              {SITE_ADDRESS}
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
          {["All", ...locationsData.map((g) => g.category)].map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[0.68rem] tracking-[0.14em] uppercase font-medium transition-all duration-300 cursor-pointer border ${
                  active
                    ? "bg-[#26231f] text-white border-[#26231f] shadow-sm"
                    : "bg-white text-[#6f685c] border-[#e2d9c8] hover:border-[#a8884f] hover:text-[#26231f]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Connectivity Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {visibleItems.map((item) => (
            <div
              key={item.name}
              className="group bg-white border border-[#e2d9c8] hover:border-[#a8884f] rounded-md p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_4px_20px_rgba(0,0,0,0.025)] hover:shadow-[0_14px_36px_rgba(168,136,79,0.12)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <div>
                <span className="block text-[0.62rem] uppercase tracking-[0.18em] text-[#A0725B] font-medium mb-1.5">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg sm:text-xl text-[#26231f] leading-snug group-hover:text-[#a8884f] transition-colors">
                  {item.name}
                </h3>
              </div>

              <div className="pt-4 border-t border-[#e2d9c8]/70 flex items-baseline justify-between">
                <span className="font-serif text-2xl text-[#26231f] leading-none">
                  {item.distance}
                </span>
                <span className="text-[0.68rem] tracking-[0.16em] uppercase text-[#6f685c] font-medium">
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
