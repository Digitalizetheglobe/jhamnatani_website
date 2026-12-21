"use client";

import Image from "next/image";
import Link from "next/link";

export default function ReferenceHero() {
  return (
    <section className="relative w-full min-h-[450px] sm:min-h-[520px] lg:min-h-[580px] bg-[#0B0F13] text-white flex flex-col justify-between overflow-hidden">
      {/* Full-bleed Architectural Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/refrence-hero.png"
          alt="Jhamtani Customer Referral Programme"
          fill
          priority
          quality={90}
          className="object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/62 to-black/80" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A880]/60 to-transparent" />
      </div>

      {/* Top Bar: Main Website Logo + J Connect Logo on Left + Programme Label on Right */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-10 pt-6 sm:pt-8 pb-4 flex items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link href="/" className="relative flex items-center shrink-0">
            <Image
              src="/assets/logo.webp"
              alt="Jhamtani Logo"
              width={145}
              height={70}
              priority
              className="h-9 sm:h-13 w-auto object-contain brightness-0 invert"
            />
          </Link>

          <span className="h-6 sm:h-9 w-px bg-white/25 shrink-0" aria-hidden="true" />

          <div className="flex items-center bg-white/95 px-2 py-1 sm:px-3 sm:py-1.5 rounded-sm shadow-sm shrink-0">
            <Image
              src="/assets/reference-form/j-connect.webp"
              alt="J Connect - Connecting The Chosen Ones"
              width={815}
              height={192}
              priority
              className="h-6 sm:h-8 w-auto object-contain"
            />
          </div>
        </div>

        <span className="font-sans text-[9px] sm:text-xs font-medium tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#C5A880] text-right">
          Customer Referral Programme
        </span>
      </div>

      {/* Centered Warm & Human Hero Copy */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 sm:py-16 text-center my-auto">
        <p className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#C5A880]">
          Our Community &middot; Your Trust
        </p>

        <h1 className="mt-4 font-serif text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.12] font-normal text-white drop-shadow-sm">
          Invite Someone Special
          <br />
          to the Jhamtani Family.
        </h1>

        <p className="mt-5 font-sans text-[14px] sm:text-[15.5px] leading-relaxed text-zinc-200 max-w-4xl mx-auto">
          Nothing means more to us than a recommendation from someone who already calls a Jhamtani home their own.
          <br className="hidden md:inline" />{" "}
          Introduce a friend, loved one, or colleague below, and we&apos;ll look after them just like family.
        </p>
      </div>
    </section>
  );
}
