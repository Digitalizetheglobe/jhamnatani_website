"use client";

import React, { useEffect, useRef, useState } from "react";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import OverviewSpacesSection from "./OverviewSpacesSection";
import HighlightsSection from "./HighlightsSection";
import GallerySection from "./GallerySection";
import LocationSection from "./LocationSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import EnquiryModal, { type EnquiryContext } from "./EnquiryModal";
import VideoModal from "./VideoModal";
import { ArrowUpRightIcon, PlayIcon, WhatsAppIcon } from "./Icons";
import AboutHero from "./abouthero";

export default function BizOneExperience() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [showSecondHeader, setShowSecondHeader] = useState(false);

  const aboutWrapperRef = useRef<HTMLDivElement>(null);
  const showSecondHeaderRef = useRef(false);
  const revealTimerRef = useRef<number | null>(null);
  const scrollPopupTriggeredRef = useRef(false);
  const videoOpenRef = useRef(false);

  useEffect(() => {
    videoOpenRef.current = videoOpen;
  }, [videoOpen]);

  useEffect(() => {
    const handleScrollPopup = () => {
      if (scrollPopupTriggeredRef.current || videoOpenRef.current) return;

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;

      const scrollProgress = window.scrollY / scrollableHeight;
      if (scrollProgress >= 0.7) {
        scrollPopupTriggeredRef.current = true;
        setEnquiryContext({ title: "Book a Site visit" });
        setEnquiryOpen(true);
      }
    };

    window.addEventListener("scroll", handleScrollPopup, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollPopup);
  }, []);

  useEffect(() => {
    const updateHeaders = () => {
      const aboutEl = aboutWrapperRef.current;
      if (!aboutEl) return;

      // Header 1 is visible as long as AboutHero has not scrolled completely above the viewport
      const isFirstHeaderVisible = aboutEl.getBoundingClientRect().bottom > 0;

      if (isFirstHeaderVisible) {
        if (revealTimerRef.current !== null) {
          window.clearTimeout(revealTimerRef.current);
          revealTimerRef.current = null;
        }
        if (showSecondHeaderRef.current) {
          showSecondHeaderRef.current = false;
          setShowSecondHeader(false);
        }
      } else if (!showSecondHeaderRef.current && revealTimerRef.current === null) {
        // First header just closed — show second header after 3 seconds
        revealTimerRef.current = window.setTimeout(() => {
          revealTimerRef.current = null;
          showSecondHeaderRef.current = true;
          setShowSecondHeader(true);
        }, 3000);
      }
    };

    updateHeaders();
    window.addEventListener("scroll", updateHeaders, { passive: true });
    window.addEventListener("resize", updateHeaders);

    return () => {
      window.removeEventListener("scroll", updateHeaders);
      window.removeEventListener("resize", updateHeaders);
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
    };
  }, []);

  const openEnquiry = (context?: EnquiryContext) => {
    scrollPopupTriggeredRef.current = true;
    setEnquiryContext(context ?? { title: "Let's Connect." });
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fff] text-[#191F26]">
      {/* Section 1: AboutHero with its own dedicated Header 1 */}
      <div id="abouthero" ref={aboutWrapperRef}>
        <AboutHero onOpenEnquiry={openEnquiry} />
      </div>

      {/* Header 2: Hidden while Header 1 is visible, appears 3s after Header 1 closes */}
      <Navbar
        visible={showSecondHeader}
        onOpenEnquiry={openEnquiry}
        onOpenVideo={() => setVideoOpen(true)}
      />

      {/* Section 2+: Main Bizone sections */}
      <div className="relative flex-1 flex flex-col">
        <main className="flex-1">
          <HeroSection
            onOpenEnquiry={openEnquiry}
            onOpenVideo={() => setVideoOpen(true)}
          />
               <GallerySection onOpenEnquiry={openEnquiry} />
          {/* <OverviewSpacesSection onOpenEnquiry={openEnquiry} /> */}
          {/* <HighlightsSection onOpenEnquiry={openEnquiry} /> */}
     
          <LocationSection onOpenEnquiry={openEnquiry} />
          <ContactSection />
        </main>

        {/* Legal Disclaimer Band Above Footer */}
        <section
          aria-label="Project Disclaimer"
          className="bg-[#191F26] text-white/70 border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 text-xs leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5A880] shrink-0 pt-0.5">
              Disclaimer:
            </span>
            <p className="text-white/70">
              The Project is mortgaged in favour of Piramal Trusteeship Services Private
              Limited for funding by Piramal Finance Limited (Formerly known as Piramal
              Capital &amp; Housing Finance Limited) and the buyer will be required to
              obtain a no-objection certificate prior to entering into an Agreement for
              Sale of any unit in the project.
            </p>
          </div>
        </section>

        <Footer />
      </div>

      {/* Floating Quick Action Dock */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 p-1.5 rounded-full bg-[#111622]/90 backdrop-blur-xl border border-[#A0725B]/35 shadow-[0_12px_40px_rgba(17,22,34,0.4)]">
       
        <button
          type="button"
          onClick={() =>
            openEnquiry({
              title: "Quick Enquiry",
              message:
                "I would like to receive pricing, plans, and availability for Jhamtani Bizone.",
            })
          }
          className="inline-flex items-center gap-1.5 pl-4 pr-3.5 py-2.5 rounded-full bg-[#A0725B] hover:bg-[#B5846C] text-[#111622] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          <span>Enquiry</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      {enquiryOpen && (
        <EnquiryModal
          key={`${enquiryContext?.title ?? "default"}-${enquiryContext?.preference ?? ""}`}
          context={enquiryContext}
          onClose={() => setEnquiryOpen(false)}
        />
      )}

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
