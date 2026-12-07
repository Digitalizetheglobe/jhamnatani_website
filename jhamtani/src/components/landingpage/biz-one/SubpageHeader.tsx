import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";

interface SubpageHeaderProps {
  hideBackHome?: boolean;
}

export default function SubpageHeader({ hideBackHome = false }: SubpageHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#191F26]/10 text-[#191F26]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/landingpage/biz-one" className="flex items-center gap-3 shrink-0">
          <Image
            src={BIZONE_DATA.brand.logo}
            alt="Jhamtani Bizone Logo"
            width={200}
            height={100}
            priority
            className="h-12 sm:h-14 w-auto object-contain brightness-0"
          />
        </Link>

        <nav
          aria-label="Legal and main navigation"
          className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.16em] font-medium text-[#383F48]"
        >
          <Link href="/landingpage/biz-one" className="hover:text-[#191F26] transition-colors">
            Home
          </Link>
          <Link href="/landingpage/biz-one/privacy-policy" className="hover:text-[#191F26] transition-colors">
            Privacy Policy
          </Link>
          <Link href="/landingpage/biz-one/terms-and-conditions" className="hover:text-[#191F26] transition-colors">
            Terms &amp; Conditions
          </Link>
        </nav>

        {!hideBackHome && (
          <Link
            href="/landingpage/biz-one"
            className="text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-2 rounded-full border border-[#191F26] bg-transparent text-[#191F26] hover:bg-[#191F26] hover:text-white transition-all duration-200"
          >
            &larr; Back to Home
          </Link>
        )}
      </div>
    </header>
  );
}
