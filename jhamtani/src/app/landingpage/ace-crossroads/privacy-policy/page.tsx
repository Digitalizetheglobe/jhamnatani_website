import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/components/landingpage/ace-crossroads/lib/data";
import { Logo } from "@/components/landingpage/ace-crossroads/Header";
import Footer from "@/components/landingpage/ace-crossroads/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | ACE Crossroads Thergaon",
  description:
    "Privacy Policy for ACE Crossroads Thergaon by Jhamtani & Venkateshwara, explaining how your contact details and enquiry information are collected, used, and protected.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-[100svh] flex-col bg-cream text-ink">
      <main className="flex-1 bg-cream py-8 sm:py-12">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-copper/20 pb-6">
            <Link
              href="/landingpage/ace-crossroads"
              aria-label={`${site.name} Home`}
              className="transition-opacity hover:opacity-80"
            >
              <Logo tone="dark" />
            </Link>

            <Link
              href="/landingpage/ace-crossroads"
              className="inline-flex cursor-pointer items-center gap-2 rounded-none border border-ink bg-ink px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)] sm:text-xs"
            >
              <ArrowLeft size={14} />
              Back to Home
            </Link>
          </div>

          {/* Eyebrow + Main Heading + Project Subtitle */}
          <div className="mt-10">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest text-copper">
              <span aria-hidden="true" className="h-px w-6 bg-copper/60" />
              <span>Legal &amp; Compliance</span>
            </div>

            <h1 className="mt-4 font-serif text-[34px] leading-[1.1] tracking-wide text-zinc-900 sm:text-[44px] lg:text-[52px]">
              Privacy Policy
            </h1>

            <p className="mt-3 text-[15px] font-light text-muted sm:text-base">
              {site.short} | Commercial High Street Plaza by Jhamtani &amp; Venkateshwara
            </p>
          </div>

          {/* 5 Numbered Sections */}
          <div className="mt-8 space-y-8 rounded-none border border-copper/20 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(25,31,38,0.1)] sm:p-10 lg:p-12">
            <section>
              <h2 className="font-serif text-[24px] leading-snug text-ink sm:text-[26px]">
                1. Information We Collect
              </h2>
              <p className="mt-2.5 text-[15px] font-light leading-relaxed text-muted sm:text-base">
                When you submit an enquiry, request a floor plan, or schedule a site visit for{" "}
                <strong className="font-semibold text-ink">{site.short}</strong>, we collect the contact details you
                voluntarily provide, including your full name, 10 digit mobile number, email address, interested space
                type (Retail Shop, Premium Showroom, or Office Space).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-[24px] leading-snug text-ink sm:text-[26px]">
                2. How We Use Your Information
              </h2>
              <p className="mt-2.5 text-[15px] font-light leading-relaxed text-muted sm:text-base">
                Your information is used solely by Jhamtani, Venkateshwara, and their authorised relationship advisors
                to share official project brochures, floor plans, pricing details, availability updates, and to
                coordinate your site visits. By checking the consent box on our enquiry forms, you authorise
                communication via Email, SMS, WhatsApp, and Phone Call, overriding DND / NDNC preferences.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-[24px] leading-snug text-ink sm:text-[26px]">
                3. Data Protection &amp; Confidentiality
              </h2>
              <p className="mt-2.5 text-[15px] font-light leading-relaxed text-muted sm:text-base">
                We do not sell, rent, or trade your personal contact information to unrelated third parties. Submitted
                enquiry details are securely transmitted to our authorised CRM system solely for customer relationship
                management and regulatory compliance.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-[24px] leading-snug text-ink sm:text-[26px]">
                4. MahaRERA &amp; Project Information
              </h2>
              <p className="mt-2.5 text-[15px] font-light leading-relaxed text-muted sm:text-base">
                <strong className="font-semibold text-ink">{site.short}</strong> is registered under MahaRERA Phase 1 (
                <strong className="font-mono font-semibold text-ink">{site.reraPhase1}</strong>) and Phase 2 (
                <strong className="font-mono font-semibold text-ink">{site.rera}</strong>). Official project details
                may also be verified at{" "}
                <a
                  href={site.reraUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink underline decoration-copper/60 underline-offset-4 transition-colors hover:text-copper"
                >
                  maharera.mahaonline.gov.in
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-serif text-[24px] leading-snug text-ink sm:text-[26px]">5. Contact Us</h2>
              <p className="mt-2.5 text-[15px] font-light leading-relaxed text-muted sm:text-base">
                For any privacy related questions or to update or remove your contact details, please reach out to us at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-copper underline decoration-copper/50 underline-offset-4 transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
                .
              </p>
              <p className="mt-3 text-[13px] font-light text-muted/90">
                Site Address: CTS No, Ace Ayodhya, Near Dange Chowk, On Aundh Ravet BRTS Road, Thergaon, Pune 411033
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
