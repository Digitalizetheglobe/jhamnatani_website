"use client";

import Image from "next/image";
import { site } from "@/components/landingpage/ace-crossroads/lib/data";
import { useEnquiry } from "./enquiry";
import { Reveal } from "./ui";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { open } = useEnquiry();
  const startingPrice = "₹1.05 Cr*";

  return (
    <section id="home" className="relative h-[100svh] w-full overflow-hidden bg-stone">
      <Image
        src="/assets/landingpage/ace-crossroads/images/3898_Ace_Ayodhya_Image_11.jpg.jpeg"
        alt={site.name}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Subtle top gradient so the transparent navbar stays legible */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#2b221b]/35 to-transparent" />

      {/* Left-aligned content box at bottom */}
      <div className="absolute inset-0 flex items-end pb-8 md:pb-12">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <Reveal className="max-w-sm">
            <div className="rounded-none border border-white/20 bg-black/40 p-4 text-white backdrop-blur-sm sm:p-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/80">
                  Starting Price
                </p>
                <p className="font-serif text-[clamp(40px,5vw,64px)] font-bold leading-none">
                  {startingPrice}
                </p>
              </div>
              <p className="mt-4 text-[clamp(14px,2vw,18px)] font-medium leading-tight text-white/95">
                Retail Shops · Offices | Thergaon, Pune
              </p>
              <button
                onClick={() => open()}
                className="mt-6 inline-flex items-center gap-2 rounded-none border border-white bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-copper transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.45)]"
              >
                EXPLORE MORE
                <ArrowRight size={14} />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Vertical Enquire button on right side */}
      <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block">
        <button
          onClick={() => open()}
          className="group flex h-[220px] w-16 flex-col items-center justify-center gap-2 border-l border-white/40 bg-black/30 px-3 text-white transition-all duration-300 hover:bg-copper hover:border-copper"
        >
          <span className="origin-center -rotate-90 whitespace-nowrap text-[11px] font-bold uppercase tracking-widest">
            Enquire Now
          </span>
        </button>
      </div>
    </section>
  );
}
