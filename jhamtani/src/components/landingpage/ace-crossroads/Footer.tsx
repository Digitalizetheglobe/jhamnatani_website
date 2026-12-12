"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronUp } from "lucide-react";
import { site } from "@/components/landingpage/ace-crossroads/lib/data";
import { Logo } from "./Header";
import { scrollToTarget } from "./ScrollFX";

const RERA_QR_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 41 41\" shape-rendering=\"crispEdges\"><path stroke=\"#191f26\" d=\"M0 0.5h7m4 0h4m1 0h4m2 0h2m1 0h1m2 0h5m1 0h7M0 1.5h1m5 0h1m2 0h3m2 0h1m3 0h1m3 0h1m1 0h5m5 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h1m3 0h2m1 0h1m3 0h1m1 0h1m2 0h1m3 0h1m5 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h4m3 0h1m1 0h1m1 0h2m1 0h5m1 0h2m1 0h2m1 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h3m4 0h2m1 0h4m3 0h1m1 0h4m3 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h1m2 0h7m2 0h2m2 0h1m2 0h1m4 0h1m1 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h4m1 0h2m2 0h3m4 0h1m3 0h1m1 0h1m1 0h1M0 8.5h1m1 0h5m4 0h1m2 0h1m3 0h1m2 0h1m2 0h3m1 0h1m1 0h3m1 0h5M1 9.5h1m2 0h1m2 0h2m1 0h1m1 0h4m2 0h1m2 0h1m6 0h2m1 0h2m1 0h3m2 0h2M0 10.5h1m1 0h1m3 0h5m6 0h2m1 0h2m2 0h1m1 0h1m1 0h2m1 0h2m3 0h1M1 11.5h1m1 0h1m1 0h1m4 0h1m3 0h3m1 0h1m1 0h4m3 0h1m1 0h1m2 0h1m2 0h3M0 12.5h1m2 0h1m2 0h1m1 0h1m4 0h1m1 0h1m1 0h1m3 0h2m1 0h1m1 0h2m2 0h1m5 0h1m1 0h2M3 13.5h1m1 0h1m2 0h2m2 0h1m2 0h7m1 0h3m2 0h1m1 0h3m1 0h2m4 0h1M1 14.5h6m4 0h4m1 0h2m3 0h2m2 0h4m6 0h1m2 0h1M0 15.5h1m2 0h1m1 0h1m1 0h1m2 0h1m1 0h1m2 0h2m2 0h3m6 0h1m2 0h2m2 0h1m4 0h1M1 16.5h1m3 0h2m4 0h4m1 0h5m1 0h1m1 0h2m3 0h1m1 0h1m1 0h1m5 0h1M1 17.5h4m6 0h2m3 0h4m1 0h3m1 0h1m2 0h1m2 0h6M1 18.5h1m1 0h1m1 0h2m2 0h2m2 0h2m1 0h2m2 0h1m1 0h1m1 0h1m1 0h3m1 0h1m2 0h1m1 0h1m2 0h1M0 19.5h1m1 0h2m1 0h1m1 0h2m2 0h1m2 0h3m1 0h2m1 0h2m1 0h1m2 0h1m4 0h1m3 0h2m1 0h2M0 20.5h2m1 0h1m1 0h2m2 0h2m1 0h2m2 0h3m3 0h1m1 0h6m3 0h1m4 0h1M2 21.5h2m1 0h1m1 0h1m1 0h5m1 0h2m1 0h1m1 0h2m1 0h2m3 0h1m1 0h1m2 0h4m1 0h1M0 22.5h4m1 0h2m5 0h6m6 0h1m1 0h2m1 0h2m2 0h1M0 23.5h2m1 0h1m4 0h2m4 0h2m2 0h1m2 0h1m4 0h2m2 0h1m1 0h1m1 0h1m1 0h2M0 24.5h2m2 0h3m1 0h1m1 0h2m2 0h1m3 0h1m2 0h1m1 0h1m2 0h3m1 0h1m1 0h2m4 0h1M0 25.5h4m1 0h1m2 0h2m2 0h1m1 0h1m1 0h2m3 0h1m2 0h1m2 0h2m1 0h1m1 0h5m1 0h3M1 26.5h1m1 0h2m1 0h1m3 0h1m1 0h1m3 0h2m5 0h2m4 0h1m3 0h1m1 0h2M0 27.5h1m1 0h4m1 0h1m1 0h1m2 0h4m3 0h1m1 0h4m2 0h1m2 0h5m1 0h2M4 28.5h3m2 0h1m3 0h1m3 0h1m3 0h2m1 0h2m1 0h1m10 0h1m1 0h1M0 29.5h3m8 0h5m1 0h1m1 0h1m1 0h1m1 0h1m4 0h1m2 0h1m1 0h4m3 0h1M0 30.5h1m1 0h2m2 0h1m1 0h1m2 0h1m1 0h1m2 0h2m3 0h2m1 0h1m2 0h4m1 0h2m1 0h4M0 31.5h1m1 0h2m1 0h1m1 0h1m3 0h1m1 0h1m1 0h2m2 0h3m1 0h1m3 0h1m2 0h1m2 0h1m1 0h3m2 0h1M0 32.5h1m2 0h2m1 0h4m1 0h2m2 0h3m2 0h1m1 0h6m1 0h1m2 0h5m1 0h2M8 33.5h1m2 0h1m1 0h3m1 0h4m1 0h5m1 0h5m3 0h3m1 0h1M0 34.5h7m3 0h1m1 0h1m2 0h3m4 0h1m1 0h1m2 0h2m1 0h1m1 0h1m1 0h1m1 0h4M0 35.5h1m5 0h1m1 0h1m2 0h3m2 0h1m4 0h2m3 0h1m1 0h1m1 0h3m3 0h2m2 0h1M0 36.5h1m1 0h3m1 0h1m1 0h1m2 0h1m1 0h1m2 0h1m1 0h1m3 0h2m1 0h5m2 0h5m1 0h1M0 37.5h1m1 0h3m1 0h1m1 0h1m2 0h2m1 0h6m1 0h3m3 0h1m2 0h1m2 0h1m1 0h1m3 0h1M0 38.5h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h1m2 0h1m2 0h1m1 0h1m1 0h1m2 0h1m2 0h1m3 0h4m1 0h1M0 39.5h1m5 0h1m2 0h2m5 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h3m1 0h1m2 0h1m1 0h3m1 0h1M0 40.5h7m1 0h1m1 0h1m2 0h1m2 0h2m3 0h2m1 0h1m2 0h1m5 0h1m2 0h3\"/></svg>\n";

function ReraBlock() {
  return (
    <div className="flex items-center gap-3.5">
      <div className="h-16 w-16 shrink-0 border border-copper/20 bg-white p-1.5">
        <div
          className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
          aria-label={`QR code for MahaRERA registration ${site.rera}`}
          role="img"
          dangerouslySetInnerHTML={{ __html: RERA_QR_SVG }}
        />
      </div>
      <div className="text-[10.5px] leading-[1.55] text-zinc-600">
        <div className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-copper">MahaRERA Registered</div>
        <div className="mt-0.5 text-ink">
          <span className="font-semibold text-copper">PHASE 1: </span>
          <span className="font-mono font-semibold tracking-tight text-ink">{site.reraPhase1}</span>
        </div>
        <div className="text-ink">
          <span className="font-semibold text-copper">PHASE 2: </span>
          <span className="font-mono font-semibold tracking-tight text-ink">{site.rera}</span>
        </div>
        <a
          href={site.reraUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-0.5 block text-[10px] underline decoration-zinc-400 underline-offset-2 transition-colors hover:text-copper"
        >
          https://maharera.mahaonline.gov.in
        </a>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 bg-cream text-ink">
      <div className="mx-auto max-w-[1280px] px-5 pb-10 pt-10 sm:px-8 md:pb-11 md:pt-11">
        {/* Top Row: Project Logo | Address & Disclaimer | Vertical Rule | MahaRERA QR */}
        <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_auto_auto] lg:gap-8">
          <div className="justify-self-start">
            <Logo tone="dark" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-copper/15 pb-2.5 text-[10.5px] text-zinc-500">
              <span>
                © {new Date().getFullYear()} {site.developer}. All Rights Reserved.
              </span>
              <Link
                href="/landingpage/ace-crossroads/privacy-policy"
                className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-copper"
              >
                Privacy Policy
              </Link>
            </div>

            <p className="mt-2.5 text-[10.5px] leading-relaxed text-zinc-700">
              <strong className="font-semibold text-ink">Site Address:</strong> CTS No, Ace Ayodhya, Near Dange Chowk,
              On Aundh Ravet BRTS Road, Thergaon, Pune 411033
            </p>

            <p className="mt-1 text-[10px] font-light leading-relaxed text-zinc-500">
              <strong className="font-semibold text-zinc-700">Disclaimer:</strong> All images, renders, layouts,
              starting price (₹1.05 Cr*), carpet area (355 to 1,147 sq. ft.) and specifications shown are artistic
              impressions and conceptual representations for informational purposes only and do not constitute a legal
              offer. Please verify all details with the developer and refer to MahaRERA.
            </p>
          </div>

          {/* Subtle vertical divider matching reference */}
          <span aria-hidden="true" className="hidden h-20 w-px bg-copper/20 lg:block" />

          <div className="justify-self-start lg:justify-self-end">
            <ReraBlock />
          </div>
        </div>

        {/* Centered "A project by" Co-Developer Strip */}
        <div className="mx-auto mt-8 max-w-[520px] text-center">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-copper/35" />
            <span className="text-[11.5px] font-medium tracking-wide text-ink">A project by</span>
            <span className="h-px flex-1 bg-copper/35" />
          </div>

          <div className="mt-3 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
            <div className="flex items-center justify-center overflow-hidden">
              <Image
                src="/assets/landingpage/ace-crossroads/images/jamtani.png"
                alt="Jhamtani, Crafting Skylines"
                width={240}
                height={240}
                className="-my-6 h-24 w-auto object-contain mix-blend-multiply sm:-my-7 sm:h-28"
              />
            </div>

            <span aria-hidden="true" className="hidden h-8 w-px bg-ink/35 sm:block" />

            <div className="flex items-center justify-center overflow-hidden">
              <Image
                src="/assets/landingpage/ace-crossroads/images/ven.png"
                alt="Venkateshwara"
                width={240}
                height={240}
                className="-my-7 h-24 w-auto object-contain mix-blend-multiply sm:-my-8 sm:h-28"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sharp Back-to-Top button tucked at bottom-right */}
      <button
        type="button"
        onClick={() => scrollToTarget(0)}
        aria-label="Back to top"
        className="absolute bottom-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-none border border-copper bg-copper text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-copper hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)] sm:bottom-6 sm:right-6"
      >
        <ChevronUp size={17} />
      </button>
    </footer>
  );
}
