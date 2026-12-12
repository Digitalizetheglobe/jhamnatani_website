"use client";

import { ExternalLink } from "lucide-react";
import { mapsLinks } from "@/components/landingpage/ace-crossroads/lib/data";
import { Reveal, SectionHeading } from "./ui";

export default function LocationMap() {
  return (
    <section id="location-map" className="bg-cream pb-0 pt-12 text-ink md:pt-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="Location Map"
          title="Well Connected to"
          accent="Where Business Happens."
        />

        <Reveal delay={140} className="mt-8">
          <div className="relative overflow-hidden rounded-none border border-copper/20 bg-stone shadow-[0_24px_60px_-24px_rgba(25,31,38,0.22)]">
            <a
              href={mapsLinks.open}
              target="_blank"
              rel="noreferrer"
              className="group absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-2 rounded-none border border-copper/30 bg-white px-4 py-2 text-xs font-semibold text-copper shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)]"
            >
              Open in Maps
              <ExternalLink size={13} className="text-copper transition-colors group-hover:text-white" />
            </a>

            <iframe
              src={mapsLinks.embed}
              title="ACE Crossroads Location Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 sm:h-[460px]"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
