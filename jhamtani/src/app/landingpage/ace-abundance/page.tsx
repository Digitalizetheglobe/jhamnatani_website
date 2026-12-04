"use client";

import { useState } from "react";
import Navbar from "@/components/landingpage/ace-abundance/Navbar";
import Hero from "@/components/landingpage/ace-abundance/Hero";
import Overview from "@/components/landingpage/ace-abundance/Overview";
import Residences from "@/components/landingpage/ace-abundance/Residences";
import StartingPrice from "@/components/landingpage/ace-abundance/StartingPrice";
import Amenities from "@/components/landingpage/ace-abundance/Amenities";
import Walkthrough from "@/components/landingpage/ace-abundance/Walkthrough";
import Location from "@/components/landingpage/ace-abundance/Location";
import EnquiryForm from "@/components/landingpage/ace-abundance/EnquiryForm";
import Footer from "@/components/landingpage/ace-abundance/Footer";
import WhatsAppButton from "@/components/landingpage/ace-abundance/WhatsAppButton";
import VideoModal from "@/components/landingpage/ace-abundance/VideoModal";
import LightboxModal from "@/components/landingpage/ace-abundance/LightboxModal";

export default function AceAbundanceLandingPage() {
  const [selectedConfig, setSelectedConfig] = useState<string>("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState<boolean>(false);

  return (
    <main className="min-h-screen bg-[#fbf8f2] text-[#26231f] relative selection:bg-[#a8884f] selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Overview Section */}
      <Overview />

      {/* Amenities Section */}
      <Amenities />

      {/* Residences with Configuration Selection */}
      <Residences onSelectConfig={(config) => setSelectedConfig(config)} />

      {/* Starting Price Showcase */}
      <StartingPrice />

      {/* Walkthrough Section */}
      <Walkthrough onOpenVideo={() => setVideoOpen(true)} />

      {/* Enquiry Consultation Form */}
      <EnquiryForm selectedConfig={selectedConfig} />

      {/* Location Section */}
      <Location />

      {/* Footer */}
      <Footer />

      {/* Fixed WhatsApp CTA */}
      <WhatsAppButton />

      {/* Lightbox Modal */}
      <LightboxModal
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />

      {/* Walkthrough Video Modal */}
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
      />
    </main>
  );
}
