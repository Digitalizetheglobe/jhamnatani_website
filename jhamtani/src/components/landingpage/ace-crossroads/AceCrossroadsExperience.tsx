"use client";

import Header from "./Header";
import Hero from "./Hero";
import Overview from "./Overview";
import Highlights from "./Highlights";
import CommercialSpaces from "./CommercialSpaces";
import FloorPlans from "./FloorPlans";
import Connectivity from "./Connectivity";
import Gallery from "./Gallery";
import Walkthrough from "./Walkthrough";
import LocationMap from "./LocationMap";
import Contact from "./Contact";
import Footer from "./Footer";
import ScrollFX from "./ScrollFX";
import { EnquiryProvider } from "./enquiry";

export default function AceCrossroadsExperience() {
  return (
    <EnquiryProvider>
      <ScrollFX />
      <Header />
      {/* main sits above the footer so the footer is revealed like a curtain (large screens) */}
      <main className="relative z-10 bg-cream shadow-[0_30px_60px_-20px_rgba(25,31,38,0.35)]">
        {/* 1. Hero Banner */}
        <Hero />
        {/* 2. About ACE Crossroads */}
        <Overview />
        {/* 3. Project Highlights */}
        <Highlights />
        {/* 4. Commercial Spaces */}
        <CommercialSpaces />
        {/* 5. Space Configurations and Pricing */}
        <FloorPlans />
        {/* 6. Location Advantages */}
        <Connectivity />
        {/* 7. Project Gallery */}
        <Gallery />
        {/* 8. Project Walkthrough */}
        <Walkthrough />
        {/* 9. Location Map */}
        <LocationMap />
        {/* 10. Enquire Now - Lead Generation */}
        <Contact />
      </main>
      {/* 11. Visit ACE Crossroads */}
      <Footer />
    </EnquiryProvider>
  );
}
