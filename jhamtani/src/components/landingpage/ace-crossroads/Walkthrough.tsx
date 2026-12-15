"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const VIDEO_ID = "z_nZd-89ACs";

export default function Walkthrough() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="walkthrough" className="bg-cream pb-0 pt-12 text-ink md:pt-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered header */}
        <SectionHeading
          center
          eyebrow="Virtual Tour"
          title="Project Walkthrough"
          text="Explore the World of ACE Crossroads. Discover the architecture, commercial spaces and design vision of ACE Crossroads through the project walkthrough."
        />

        {/* Wider sharp-cornered video frame with hero image thumbnail & centered concentric play button */}
        <Reveal delay={140} className="mt-8">
          <div className="relative aspect-[16/8.4] w-full overflow-hidden rounded-none bg-stone">
            {playing ? (
              <iframe
                src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                title="ACE Crossroads Project Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play ACE Crossroads Project Walkthrough"
                className="group relative block h-full w-full cursor-pointer"
              >
                <Image
                  src="/assets/landingpage/ace-crossroads/images/3898_Ace_Ayodhya_Image_11.jpg.jpeg"
                  alt="ACE Crossroads Project Walkthrough"
                  fill
                  sizes="(min-width:1280px) 1280px, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-[#1e1b18]/25 transition-colors duration-500 group-hover:bg-[#1e1b18]/35" />

                {/* Centered minimalist play button */}
                <span className="absolute left-1/2 top-1/2 z-10 flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/85 bg-white/15 text-white backdrop-blur-[2px] transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30">
                  <Play size={22} fill="currentColor" className="ml-1" />
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
