import type { Metadata } from "next";
import "./ace-abundance.css";

export const metadata: Metadata = {
  title: "Signature 3, 4 and 4.5 BHK Luxury Residences | ACE Abundance Mundhwa",
  description:
    "Explore ACE Abundance by Jhamtani Group, a luxury 3, 4 and 4.5 BHK residential project in Mundhwa, Pune, with 12+ amenities starting from ₹2.05 Cr. Book a site visit today.",
  keywords:
    "residential projects in Mundhwa, ultra luxury homes, lifestyle amenities, apartments in Mundhwa, new launch projects in Pune, residential projects in East Pune, flats near Kharadi, flats near Koregaon Park, flats near Amanora Mall, flats near Hadapsar, ACE Abundance, Jhamtani Group, XO Signature Series, ACE Abundance Mundhwa",
  openGraph: {
    title: "Signature 3, 4 and 4.5 BHK Luxury Residences | ACE Abundance Mundhwa",
    description:
      "Explore ACE Abundance by Jhamtani Group, a luxury 3, 4 and 4.5 BHK residential project in Mundhwa, Pune, with 12+ amenities starting from ₹2.05 Cr. Book a site visit today.",
    images: ["/assets/landingpage/ace-abundance/Abundacne_Elevaion.webp"],
  },
};

export default function AceAbundanceLandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="ace-abundance-lp min-h-screen">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Manrope:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      {children}
    </div>
  );
}
