"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import {
  ArrowUpIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  YouTubeIcon,
} from "./Icons";

export default function Footer() {
  const { socials } = BIZONE_DATA.footer;
  const contact = BIZONE_DATA.contactSection;
  const { lat, lng } = BIZONE_DATA.locationSection.coordinates;
  const siteMapsHref = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderSocialIcon = (name: string) => {
    switch (name) {
      case "Instagram":
        return <InstagramIcon className="w-3.5 h-3.5" />;
      case "Facebook":
        return <FacebookIcon className="w-3.5 h-3.5" />;
      case "YouTube":
        return <YouTubeIcon className="w-3.5 h-3.5" />;
      case "LinkedIn":
        return <LinkedInIcon className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-[#111622] text-[#fff] border-t border-[#A0725B]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-7 lg:py-8 space-y-5">
        {/* Compact Main Row */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] xl:grid-cols-[1fr_auto_1fr] items-center gap-5">
          {/* Left: Bizone Logo */}
          <div className="flex items-center justify-center lg:justify-start shrink-0">
            <Image
              src={BIZONE_DATA.brand.logo}
              alt="Jhamtani Bizone Logo"
              width={180}
              height={80}
              className="h-12 sm:h-14 w-auto object-contain brightness-0 invert"
            />
          </div>

          {/* Center: Compact Contact Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/70 text-center">
            {/* <a
              href={contact.sitePhoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#C5A880] transition-colors font-mono"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#A0725B]" />
              <span>{contact.sitePhone}</span>
            </a>

            <a
              href={contact.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#C5A880] transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 text-[#A0725B]" />
              <span>{contact.email}</span>
            </a> */}

            <a
              href={siteMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#C5A880] transition-colors"
            >
              <MapPinIcon className="w-3.5 h-3.5 text-[#A0725B] shrink-0" />
              <span>Kokane Chowk, Pimple Saudagar, Pune – 411017</span>
            </a>
          </div>

          {/* Right: Compact Socials & Scroll Top */}
          <div className="flex items-center justify-center lg:justify-end gap-2 shrink-0">
            {/* {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-8 h-8 border border-white/15 hover:border-[#A0725B] hover:bg-[#A0725B]/15 text-white/75 hover:text-[#C5A880] flex items-center justify-center transition-colors"
              >
                {renderSocialIcon(social.name)}
              </a>
            ))} */}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="ml-1 w-8 h-8 border border-[#A0725B]/50 hover:bg-[#A0725B] text-[#C5A880] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUpIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Slim Legal Strip */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/50 text-center sm:text-left">
          <p>
            Copyright © 2026 Jhamtani. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link
              href="/landingpage/biz-one/privacy-policy"
              className="hover:text-[#C5A880] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/25">&middot;</span>
            <Link
              href="/landingpage/biz-one/terms-and-conditions"
              className="hover:text-[#C5A880] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
