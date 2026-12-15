import type { Metadata } from "next";
import "./ace-crossroads.css";

export const metadata: Metadata = {
  title: "ACE Crossroads Thergaon | Premium Commercial Shops & Showrooms in Pune",
  description:
    "Explore ACE Crossroads, a premium commercial high street plaza in Thergaon, Pune. Retail shops, showrooms and office spaces starting at ₹1.05 Cr*. Enquire today!",
  keywords: [
    "Commercial property in Thergaon",
    "Commercial shops in Wakad",
    "Commercial property in Pune",
    "Retail shops in Thergaon",
    "Showrooms in Wakad",
    "Commercial office spaces in Pune",
    "High street retail spaces Pune",
    "Commercial investment in Pune",
  ],
  alternates: {
    canonical: "https://jhamtani.com/landingpage/ace-crossroads",
  },
  icons: {
    icon: [{ url: "/assets/landingpage/ace-crossroads/images/logo_1.webp", type: "image/webp" }],
    shortcut: "/assets/landingpage/ace-crossroads/images/logo_1.webp",
    apple: "/assets/landingpage/ace-crossroads/images/logo_1.webp",
  },
  openGraph: {
    title: "ACE Crossroads Thergaon | Premium Commercial Shops & Showrooms in Pune",
    description:
      "Explore ACE Crossroads, a premium commercial high street plaza in Thergaon, Pune. Retail shops, showrooms and office spaces starting at ₹1.05 Cr*. Enquire today!",
    url: "https://jhamtani.com/landingpage/ace-crossroads",
    siteName: "ACE Crossroads Thergaon",
    type: "website",
  },
};

export default function AceCrossroadsLandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="ace-crossroads-lp min-h-screen font-sans">{children}</div>;
}
