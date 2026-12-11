"use client";

import Image from "next/image";
import Link from "next/link";

export default function ReferenceHero() {
  return (
    <section className="relative w-full min-h-[360px] sm:min-h-[420px] lg:min-h-[460px] bg-[#0B0F13] text-white flex flex-col justify-between overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/contact.webp"
          alt="Jhamtani Customer Referral Programme"
          fill
          priority
          quality={90}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/70" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A880]/60 to-transparent" />
      </div>

      {/* Top Bar with ONLY Jhamtani Main Logo on the Left */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-10 pt-6 sm:pt-8 pb-4 flex items-center justify-start">
        <Link href="/" className="relative flex items-center shrink-0">
          <Image
            src="/assets/logo.webp"
            alt="Jhamtani Logo"
            width={145}
            height={70}
            priority
            className="h-12 sm:h-14 w-auto object-contain brightness-0 invert"
          />
        </Link>
      </div>

      {/* Centered Hero Text */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-14 sm:py-20 text-center my-auto">
        <p className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#C5A880]">
          Customer Referral Programme
        </p>

        <h1 className="mt-4 font-serif text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.12] font-normal text-white drop-shadow-sm">
          Share a connection.
          <br />
          Help someone find their space.
        </h1>
      </div>
    </section>
  );
}
