"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Nav from "@/components/landingpage/ace-ayodhya/Nav";
import Hero from "@/components/landingpage/ace-ayodhya/Hero";
import AboutUs from "@/components/landingpage/ace-ayodhya/AboutUs";
import Amenities from "@/components/landingpage/ace-ayodhya/Amenities";
import FloorPlans from "@/components/landingpage/ace-ayodhya/FloorPlans";
import Walkthrough from "@/components/landingpage/ace-ayodhya/Walkthrough";
import Gallery from "@/components/landingpage/ace-ayodhya/Gallery";
import Location from "@/components/landingpage/ace-ayodhya/Location";
import Footer from "@/components/landingpage/ace-ayodhya/Footer";
import EnquiryModal from "@/components/landingpage/ace-ayodhya/EnquiryModal";
import useSectionColour from "@/components/landingpage/ace-ayodhya/lib/useSectionColour";
import useSmoothFade from "@/components/landingpage/ace-ayodhya/lib/useSmoothFade";

export default function Page() {
  const [interest, setInterest] = useState("Site visit");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState("Site visit");
  const scrollPopupShownRef = useRef(false);
  useSectionColour();
  useSmoothFade();

  // Any enquire button opens the modal pop-up with relevant context
  const enquire = useCallback((choice) => {
    const selected = choice || "Site visit";
    setInterest(selected);
    setModalContext(selected);
    scrollPopupShownRef.current = true;
    setModalOpen(true);
  }, []);

  // Auto-open pop-up enquiry form once after scrolling 90% of the landing page
  useEffect(() => {
    const handleScroll = () => {
      if (scrollPopupShownRef.current) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      if (scrollTop / maxScroll >= 0.9) {
        scrollPopupShownRef.current = true;
        setModalContext("General Project Consultation");
        setModalOpen(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Nav onEnquire={enquire} />
      <main>
        <Hero ready={true} onEnquire={enquire} />
        <AboutUs onEnquire={enquire} />
        <Amenities />
        <FloorPlans onEnquire={enquire} />
        <Walkthrough onEnquire={enquire} />
        <Gallery />
        <Location />
      </main>
      <Footer />

      {/* Pop-up Enquiry Modal matching SpaceBiz reference */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialContext={modalContext}
      />
    </>
  );
}
