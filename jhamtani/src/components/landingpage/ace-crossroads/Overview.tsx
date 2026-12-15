"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useEnquiry } from "./enquiry";
import { Reveal, RollText, SectionHeading, btnCopperSolid } from "./ui";

/**
 * Reveals an image in place by opening upward from its bottom edge (clip-path bottom -> top)
 * with a gentle scale settle when scrolled into view. Sharp corners (rounded-none).
 */
function BottomRevealImage({
  src,
  alt,
  sizes,
  delay = 0,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  delay?: number;
  className?: string;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-none ${className}`}>
      <div
        className="absolute inset-0 transition-[clip-path] duration-[1200ms] ease-luxe will-change-[clip-path]"
        style={{
          transitionDelay: `${delay}ms`,
          clipPath: visible ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-[1500ms] ease-out ${
            visible ? "scale-100" : "scale-110"
          } ${imgClassName}`}
          style={{ transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

export default function Overview() {
  const { open } = useEnquiry();

  return (
    <section
      id="overview"
      className="relative z-20 overflow-hidden bg-cream py-12 text-ink md:py-16"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Header aligned consistently with all website sections */}
        <SectionHeading
          center
          eyebrow="About ACE Crossroads"
          title="Business & Retail"
          accent="Destination in Thergaon, Pune."
        />

        {/* Editorial Copy (Left) stretched cleanly to match Image Row Height (Right) */}
        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal delay={200} className="space-y-3 text-[15px] font-light leading-relaxed text-muted sm:text-base">
            <p>
              ACE Crossroads brings together premium commercial spaces in a thoughtfully planned high street
              destination at Thergaon, Pune. Spread across a 5 acre land parcel, this commercial development features
              44 retail shops and 7 dedicated showrooms, designed to offer businesses a distinctive presence.
            </p>
            <p>
              With a prominent 45 metre frontage, spacious retail corridors and impressive showroom heights, ACE
              Crossroads offers an environment where brands, retailers, entrepreneurs and businesses can establish their
              presence. Whether you are looking for a retail outlet, a premium showroom or an office space, discover a
              commercial address designed around your business aspirations.
            </p>
          </Reveal>

          {/* Right Column: Dual sharp-edged images top-and-bottom aligned with left paragraph; right image smaller */}
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12 lg:gap-5">
            <BottomRevealImage
              src="/assets/landingpage/ace-crossroads/images/3898_Ace_Ayodhya_Image_11.jpg.jpeg"
              alt="ACE Crossroads Thergaon commercial high street plaza"
              sizes="(min-width:1024px) 34vw, 100vw"
              className="h-[220px] w-full bg-stone sm:col-span-7 sm:h-full"
              imgClassName="object-[72%_center]"
            />

            <BottomRevealImage
              src="/assets/landingpage/ace-crossroads/images/Showroom Spaces.jpg.jpeg"
              alt="ACE Crossroads retail frontage and showrooms"
              sizes="(min-width:1024px) 24vw, 100vw"
              delay={220}
              className="h-[180px] w-full bg-stone sm:col-span-5 sm:h-[78%]"
            />
          </div>
        </div>

        <Reveal delay={260} className="mt-6">
          <button onClick={() => open()} className={btnCopperSolid}>
            <RollText text="Contact Us" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
