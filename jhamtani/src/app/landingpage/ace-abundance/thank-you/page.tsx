"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { IMAGES } from "@/components/landingpage/ace-abundance/data/content";

function ThankYouContent() {
  const [enquiry, setEnquiry] = useState<{ name?: string; config?: string }>({});

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("aceAbundanceEnquiry");
      if (saved) {
        setEnquiry(JSON.parse(saved));
      }
    } catch {}
  }, []);

  const name = enquiry.name?.trim();
  const config = enquiry.config?.trim();

  return (
    <div className="bg-white border border-[#e2d9c8] rounded-md p-8 sm:p-14 text-center shadow-sm">
      <div className="w-16 h-16 rounded-full bg-[#fbf6ed] border border-[#a8884f]/60 text-[#a8884f] flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <div className="inline-flex items-center gap-3 mx-auto mb-3">
        <span className="w-8 h-[1px] bg-[#a8884f]/60" />
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a8884f]">
          Enquiry Confirmed
        </span>
        <span className="w-8 h-[1px] bg-[#a8884f]/60" />
      </div>

      <h1 className="font-serif text-3xl sm:text-5xl text-[#26231f] font-normal mb-4">
        Thank You{name ? `, ${name}` : ""}.
      </h1>

      <p className="text-[#6f685c] text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8">
        Your enquiry{config ? ` for ${config}` : ""} has been received. Our dedicated luxury relationship advisor will connect with you shortly with complete floor plans, bespoke details, and private visit availability for{" "}
        <strong className="text-[#26231f] font-medium">ACE ABUNDANCE</strong>.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
        <Link
          href="/landingpage/ace-abundance"
          className="group relative inline-flex items-center justify-center gap-3 bg-[#26231f] text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
        >
          <span className="relative z-10">←</span>
          <span className="relative z-10">Back to Home</span>
        </Link>
        <a
          href="tel:+917026260354"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#e2d9c8] hover:border-[#a8884f] bg-[#fbf8f2] text-[#26231f] text-xs uppercase tracking-[0.18em] font-medium transition-colors"
        >
          Call +91 70262 60354
        </a>
      </div>

      <div className="pt-6 border-t border-[#e2d9c8]/80 text-xs text-[#6f685c] space-y-1">
        <p>
          <strong className="text-[#26231f] font-medium">Site Address:</strong> RH/6, Late Bajirao Gyanba Lonkar Path, Jadhav Nagar, Mundhwa, Pune – 411036
        </p>
        <p>
          Email:{" "}
          <a href="mailto:enquiry@jhamtani.com" className="text-[#a8884f] underline underline-offset-2">
            enquiry@jhamtani.com
          </a>{" "}
          · MahaRERA: PR1260002500852
        </p>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#fbf8f2] text-[#26231f] flex flex-col justify-between py-10 sm:py-14">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-center pb-8">
          <Link href="/landingpage/ace-abundance" aria-label="ACE ABUNDANCE Home">
            <img
              src={IMAGES.logo}
              alt="ACE ABUNDANCE Logo"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="bg-white border border-[#e2d9c8] rounded-md p-12 text-center text-sm text-[#6f685c]">
              Loading...
            </div>
          }
        >
          <ThankYouContent />
        </Suspense>
      </div>

      <footer className="mt-12 text-center text-xs text-[#6f685c] px-4">
        © {new Date().getFullYear()} Jhamtani Group. All Rights Reserved.
      </footer>
    </main>
  );
}

