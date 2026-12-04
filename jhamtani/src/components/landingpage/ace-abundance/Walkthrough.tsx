"use client";

import { useState } from "react";

interface WalkthroughProps {
  onOpenVideo: () => void;
}

const YT_ID = "pklYwLDPjOc";

export default function Walkthrough({ onOpenVideo }: WalkthroughProps) {
  const [thumbSrc, setThumbSrc] = useState(
    `https://img.youtube.com/vi/${YT_ID}/maxresdefault.jpg`
  );

  return (
    <section id="walk" className="py-12 sm:py-16 lg:py-20 bg-[#f3ede1]">
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-8 sm:mb-10 lg:mb-12">
          <div>
            <span className="block text-xs font-medium uppercase tracking-[0.25em] text-[#A0725B] mb-2.5">
              Project Walkthrough
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#26231f]">
              Experience Ace Abundance.
            </h2>
          </div>
          <p className="text-[#6f685c] max-w-sm text-sm sm:text-base leading-relaxed">
            Take a closer look at the architecture, design and thoughtfully planned spaces.
          </p>
        </div>

        {/* Video Thumbnail Button (reduced height & YouTube video thumbnail) */}
        <button
          onClick={onOpenVideo}
          aria-label="Play project walkthrough video"
          className="relative w-full h-[240px] sm:h-[350px] lg:h-[600px] block overflow-hidden rounded-md group cursor-pointer focus:outline-none shadow-lg"
        >
          <img
            src={thumbSrc}
            alt="ACE Abundance Walkthrough Video Thumbnail"
            onError={() =>
              setThumbSrc(`https://img.youtube.com/vi/${YT_ID}/hqdefault.jpg`)
            }
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[#191612]/35 group-hover:bg-[#191612]/20 transition-colors duration-500" />

          {/* Centered Play Button */}
          <div className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#26231f] flex items-center justify-center shadow-2xl transition-all duration-400 group-hover:scale-110 group-hover:bg-white">
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      </div>
    </section>
  );
}
