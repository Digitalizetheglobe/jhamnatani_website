import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, JetBrains_Mono } from "next/font/google";
import "./biz-one.css";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: BIZONE_DATA.meta.title,
  description: BIZONE_DATA.meta.description,
  keywords: BIZONE_DATA.meta.keywords,
  openGraph: {
    title: BIZONE_DATA.meta.title,
    description: BIZONE_DATA.meta.description,
    type: "website",
    locale: "en_IN",
    siteName: "Jhamtani Group",
  },
};

export default function BizOneLandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`biz-one-lp min-h-screen bg-[#fff] text-[#191F26] font-sans selection:bg-[#191F26] selection:text-[#E5D2B8] ${cormorant.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      {children}
    </div>
  );
}
