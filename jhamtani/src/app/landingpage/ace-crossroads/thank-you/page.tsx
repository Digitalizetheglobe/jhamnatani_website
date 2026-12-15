import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { site } from "@/components/landingpage/ace-crossroads/lib/data";
import { Logo } from "@/components/landingpage/ace-crossroads/Header";
import Footer from "@/components/landingpage/ace-crossroads/Footer";
import RedirectTimer from "./RedirectTimer";

export const metadata: Metadata = {
  title: "Thank You | ACE Crossroads Thergaon",
  description:
    "Thank you for enquiring about ACE Crossroads Thergaon. Our team will share the cost sheet, floor plans and project details shortly.",
};

export default function ThankYouPage() {
  return (
    <div className="flex min-h-[100svh] flex-col bg-cream text-ink">
      <main className="flex flex-1 flex-col bg-cream py-8 sm:py-12">
        <div className="mx-auto flex w-full max-w-[900px] flex-1 flex-col px-5 sm:px-8">
          {/* Top Bar */}
          <div className="flex items-center justify-start border-b border-copper/20 pb-6">
            <Link
              href="/landingpage/ace-crossroads"
              aria-label={`${site.name} Home`}
              className="transition-opacity hover:opacity-80"
            >
              <Logo tone="dark" />
            </Link>
          </div>

          {/* Centered Thank You Card */}
          <div className="my-auto py-12 sm:py-16">
            <div className="rounded-none border border-copper/20 bg-white px-6 py-10 text-center shadow-[0_24px_60px_-28px_rgba(25,31,38,0.12)] sm:px-12 sm:py-14">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-copper text-white shadow-[0_0_24px_rgba(160,114,91,0.45)]">
                <Check size={30} strokeWidth={2.5} />
              </span>

              <div className="mt-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest text-copper">
                <span aria-hidden="true" className="h-px w-6 bg-copper/60" />
                <span>Enquiry Received</span>
                <span aria-hidden="true" className="h-px w-6 bg-copper/60" />
              </div>

              <h1 className="mt-4 font-serif text-[34px] leading-[1.1] tracking-wide text-zinc-900 sm:text-[46px] lg:text-[52px]">
                Thank You.
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-[15px] font-light leading-relaxed text-muted sm:text-base">
                Your enquiry for <strong className="font-semibold text-ink">{site.name}</strong> has been received.
                Our relationship advisor will get in touch with you shortly to share the latest cost sheet, floor
                plans and availability details.
              </p>

              <RedirectTimer seconds={15} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
