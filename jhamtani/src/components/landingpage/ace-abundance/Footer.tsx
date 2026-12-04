import Link from "next/link";
import { IMAGES } from "@/components/landingpage/ace-abundance/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#fbf8f2] border-t border-[#e2d9c8] py-4 sm:py-5 text-[#6f685c]">
      <div className="max-w-[1560px] mx-auto px-16 sm:px-20 lg:px-24">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
          {/* Left: Full-height Logo (clear of floating left buttons) */}
          <a href="#top" aria-label="Back to top" className="shrink-0 flex items-center">
            <img
              src={IMAGES.logo}
              alt="ACE ABUNDANCE Logo"
              className="h-24 sm:h-28 md:h-32 w-auto object-contain hover:opacity-90 transition-opacity"
            />
          </a>

          {/* Right: Copyright, Privacy Policy & Disclaimer */}
          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Copyright */}
              <p className="text-[0.72rem] sm:text-xs text-[#6f685c] text-center sm:text-left tracking-wide">
                © {new Date().getFullYear()} Jhamtani. All Rights Reserved.
              </p>

              {/* Internal Privacy Policy Link (clear of floating top button) */}
              <Link
                href="/landingpage/ace-abundance/privacy-policy"
                className="text-[0.7rem] uppercase tracking-[0.18em] font-medium text-[#26231f] hover:text-[#a8884f] transition-colors shrink-0"
              >
                Privacy Policy
              </Link>
            </div>

            {/* Disclaimer */}
            <p className="mt-3 pt-3 border-t border-[#e2d9c8]/70 text-[0.68rem] sm:text-[0.72rem] text-[#6f685c]/80 text-center sm:text-left leading-relaxed">
              <strong className="font-medium text-[#26231f]/80">Disclaimer:</strong> All images, renders, layouts, and specifications shown are artistic impressions and conceptual representations for informational purposes only and do not constitute a legal offer. Please verify all details with the developer and refer to MahaRERA (PR1260002500852).
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
