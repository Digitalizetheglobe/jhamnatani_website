import type { Metadata } from "next";
import { Marcellus, Figtree } from "next/font/google";
import SmoothScroll from "@/components/landingpage/jhamtani-spacebiz/SmoothScroll";
import Preloader from "@/components/landingpage/jhamtani-spacebiz/Preloader";
import EnquiryModal from "@/components/landingpage/jhamtani-spacebiz/EnquiryModal";
import "./jhamtani-spacebiz.css";

const display = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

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
  icons: {
    icon: [{ url: "/assets/landingpage/jhamtani-spacebiz/Spacebiz logo.webp", type: "image/webp" }],
    shortcut: "/assets/landingpage/jhamtani-spacebiz/Spacebiz logo.webp",
    apple: "/assets/landingpage/jhamtani-spacebiz/Spacebiz logo.webp",
  },
};

export default function SpacebizLandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`jhamtani-spacebiz-lp min-h-screen ${display.variable} ${body.variable}`}>
      <Preloader />
      <SmoothScroll>{children}</SmoothScroll>
      <EnquiryModal />
    </div>
  );
}
