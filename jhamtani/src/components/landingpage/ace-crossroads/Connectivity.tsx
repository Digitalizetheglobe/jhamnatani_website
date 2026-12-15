"use client";

import { useMemo, useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { places } from "@/components/landingpage/ace-crossroads/lib/data";
import { Reveal, SectionHeading } from "./ui";

type PlaceEntry = (typeof places)[number] & { minutes: number; minLabel: string };

type Bucket = {
  id: string;
  title: string;
  subtitle: string;
  items: PlaceEntry[];
};

export default function Connectivity() {
  const buckets: Bucket[] = useMemo(() => {
    const parsed: PlaceEntry[] = places.map((p) => ({
      ...p,
      minutes: Number.parseInt(p.time.replace(/\D/g, ""), 10) || 0,
      minLabel: p.time.replace(/^~\s*/, "").replace(/mins$/, "min"),
    }));

    const defs = [
      { id: "2min", title: "Within 2 min", min: 0, max: 2 },
      { id: "4min", title: "Within 4 min", min: 3, max: 4 },
      { id: "8min", title: "Within 8 min", min: 5, max: 8 },
      { id: "12min", title: "Within 12 min", min: 9, max: 12 },
    ];

    return defs.map((d) => {
      const items = parsed.filter((p) => p.minutes >= d.min && p.minutes <= d.max);
      return {
        id: d.id,
        title: d.title,
        subtitle: items.map((i) => i.name).join(" · "),
        items,
      };
    });
  }, []);

  const [bucketIdx, setBucketIdx] = useState(1);
  const activeBucket = buckets[bucketIdx] ?? buckets[0];

  return (
    <section
      id="connectivity"
      className="relative overflow-hidden bg-cream pb-0 pt-2 text-ink md:pt-4"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Section Header */}
        <SectionHeading
          center
          eyebrow="Location Advantages"
          title="Your Business, Connected"
          accent="to Opportunity."
          text="Located in Thergaon, Pune, ACE Crossroads offers a commercial address in the wider Wakad and Thergaon growth corridor, connected to residential catchments, business districts, educational institutions, healthcare facilities and major roads."
        />

        {/* Reference-matched Split: Left Stacked Time Buckets | Right Locations Showcase Card */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
          {/* Left: Interactive Chevron Travel-Time Cards */}
          <Reveal className="space-y-4">
            {buckets.map((bucket, i) => {
              const isActive = i === bucketIdx;
              return (
                <button
                  key={bucket.id}
                  type="button"
                  onMouseEnter={() => setBucketIdx(i)}
                  onClick={() => setBucketIdx(i)}
                  style={
                    isActive
                      ? { clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%)" }
                      : undefined
                  }
                  className={`group relative flex w-full cursor-pointer flex-col justify-center rounded-none px-6 py-5 text-left transition-all duration-300 sm:px-8 sm:py-6 ${
                    isActive
                      ? "border-l-[3px] border-gold bg-ink text-white shadow-[0_18px_40px_-18px_rgba(25,31,38,0.45)]"
                      : "border border-copper/20 bg-white/80 text-ink hover:-translate-y-0.5 hover:border-copper/50 hover:bg-white hover:shadow-[0_14px_30px_-16px_rgba(160,114,91,0.3)]"
                  }`}
                >
                  <span
                    className={`pr-4 font-serif text-[26px] leading-tight sm:text-[30px] ${
                      isActive ? "text-white" : "text-ink group-hover:text-copper"
                    }`}
                  >
                    {bucket.title}
                  </span>
                  <p
                    className={`mt-1.5 pr-4 text-[15px] font-light leading-relaxed sm:text-base ${
                      isActive ? "text-gold" : "text-muted"
                    }`}
                  >
                    {bucket.subtitle}
                  </p>
                </button>
              );
            })}
          </Reveal>

          {/* Right: White Framed Card Displaying Only the Locations for the Active Time Bucket */}
          <Reveal delay={140} className="relative">
            <div
              key={activeBucket.id}
              className="relative rounded-none border border-copper/20 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(25,31,38,0.16)] animate-pop-in sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-copper/15 pb-4">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-copper">
                    {activeBucket.title}
                  </span>
                  <h3 className="mt-1 font-serif text-[26px] leading-tight text-ink sm:text-[32px]">
                    Nearby Key Locations
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-none border border-copper/20 bg-cream px-3.5 py-1 text-[11px] font-semibold text-copper">
                  <Clock size={12} /> {activeBucket.title}
                </span>
              </div>

              <div className="mt-4 divide-y divide-copper/15">
                {activeBucket.items.map((item, idx) => (
                  <div key={item.name} className="flex items-start justify-between gap-4 py-4">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-copper/20 bg-cream font-serif text-sm text-copper">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <MapPin size={14} className="text-copper" />
                          <h4 className="font-serif text-[21px] leading-snug text-ink sm:text-[23px]">
                            {item.name}
                          </h4>
                        </div>
                        <p className="mt-1 text-[15px] font-light leading-relaxed text-muted sm:text-base">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <span className="mt-1 shrink-0 rounded-none border border-copper/25 bg-[#faf7f2] px-3 py-1 text-[11px] font-semibold text-copper">
                      {item.minLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
