import type { Metadata } from "next";
import Navbar from "@/components/landingpage/jhamtani-spacebiz/Navbar";
import Hero from "@/components/landingpage/jhamtani-spacebiz/Hero";
import HorizontalGallery from "@/components/landingpage/jhamtani-spacebiz/HorizontalGallery";
import AmenitiesShowcase from "@/components/landingpage/jhamtani-spacebiz/AmenitiesShowcase";
import ConnectivityMap from "@/components/landingpage/jhamtani-spacebiz/ConnectivityMap";
import LocationMapSection from "@/components/landingpage/jhamtani-spacebiz/LocationMapSection";
import OverviewSection from "@/components/landingpage/jhamtani-spacebiz/OverviewSection";
import PriceListSection from "@/components/landingpage/jhamtani-spacebiz/PriceListSection";
import FloorPlanSection from "@/components/landingpage/jhamtani-spacebiz/FloorPlanSection";
import Footer from "@/components/landingpage/jhamtani-spacebiz/Footer";
import SectionHead from "@/components/landingpage/jhamtani-spacebiz/SectionHead";
import CountUp from "@/components/landingpage/jhamtani-spacebiz/CountUp";
import { Reveal } from "@/components/landingpage/jhamtani-spacebiz/Reveal";

const stats: [number, number, string, string][] = [
  [150, 0, " m", "Tower height"],
  [37, 0, "", "Floors"],
  [3.36, 2, " L", "Sq. ft. carpet area"],
  [300, 0, " M", "From metro station"],
];

export const metadata: Metadata = {
  title: "Grade A Commercial Spaces in Baner Pune | Jhamtani Spacebiz",
  description:
    "Premium Grade A commercial property in Baner, Pune by Jhamtani Spacebiz. Retail & office spaces from 6,266 sq ft, ₹15 Cr onwards. Request the deck today.",
  keywords: [
    "commercial property",
    "commercial spaces",
    "office spaces",
    "retail corporate offices",
    "commercial spaces in baner",
    "premium grade A offices",
    "commercial property in baner",
    "corporate food court",
    "sky terraces",
    "commercial offices",
    "jhamtani groups",
    "jhamtani spacebiz",
  ],
};

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />

      <section className="stats-band">
        <div className="wrap stats-grid">
          {stats.map(([n, d, s, l], i) => (
            <Reveal key={l} delay={i * 0.1} className="stat-cell">
              <b><CountUp to={n} decimals={d} suffix={s} /></b>
              <span>{l}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <OverviewSection />

      <AmenitiesShowcase />

      <ConnectivityMap />

      <PriceListSection />

      <FloorPlanSection />

      <section className="dark walk">
        <div className="wrap">
          <SectionHead eyebrow="WALKTHROUGH" title="Experience Spacebiz" sub="Step inside and see the tower come to life." center />
          <Reveal>
            <div className="walkthrough-video-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/J000_UMusmU?rel=0&modestbranding=1"
                title="Jhamtani Spacebiz Architectural Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="walkthrough-iframe"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <HorizontalGallery />

      <LocationMapSection />

      <Footer />
    </main>
  );
}
