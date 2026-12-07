import type { Metadata } from "next";
import Link from "next/link";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import SubpageHeader from "@/components/landingpage/biz-one/SubpageHeader";
import Footer from "@/components/landingpage/biz-one/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | Jhamtani Bizone — Kokane Chowk, Pimple Saudagar",
  description:
    "Terms and Conditions, RERA disclosures, and legal disclaimers governing use of the Jhamtani Bizone website.",
};

export default function TermsAndConditionsPage() {
  const contact = BIZONE_DATA.contactSection;
  const headOffice = BIZONE_DATA.footer.headOffice;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#191F26]">
      <SubpageHeader />

      {/* Editorial Hero Header */}
      <section className="bg-[#191F26] text-white py-14 sm:py-20 border-b border-[#A0725B]/25">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#C5A880] mb-3">
            Legal &middot; Jhamtani Bizone
          </p>
          <h1 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Please read these Terms &amp; Conditions carefully before using the Jhamtani
            Bizone website or submitting an enquiry.
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            Last Updated: 2026
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-14 sm:py-16">
        <article className="max-w-4xl mx-auto px-6 sm:px-8 space-y-10 text-sm sm:text-[15px] leading-relaxed text-[#4E555E]">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or submitting an enquiry on this website for{" "}
              <strong className="font-medium text-[#191F26]">
                {BIZONE_DATA.brand.projectName}
              </strong>
              , you agree to be bound by these Terms &amp; Conditions and our{" "}
              <Link
                href="/landingpage/biz-one/privacy-policy"
                className="text-[#A0725B] underline underline-offset-2 hover:text-[#191F26]"
              >
                Privacy Policy
              </Link>
              . If you do not agree with any part of these terms, please refrain from
              using this website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              2. Project Information &amp; Indicative Visuals
            </h2>
            <p>
              All architectural renders, photographs, floor plans, connectivity distances,
              amenities, and specifications displayed on this website are artistic
              impressions intended purely for informational purposes. Nothing on this
              website constitutes a legal offer, contract, or guarantee of any kind.
              Actual project features, layouts, dimensions, and specifications shall be
              governed solely by the sanctioned plans and the final registered Agreement
              for Sale executed between the developer and the purchaser.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              3. MahaRERA Registration
            </h2>
            <p>
              Jhamtani Bizone is registered under the Maharashtra Real Estate Regulatory
              Authority (MahaRERA) with Registration Number{" "}
              <strong className="font-mono text-[#191F26]">{contact.rera.number}</strong>.
              Official project details can be verified directly on the MahaRERA portal at{" "}
              <a
                href={contact.rera.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A0725B] underline underline-offset-2 hover:text-[#191F26]"
              >
                {contact.rera.url}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              4. Project Mortgage &amp; Financing Disclosure
            </h2>
            <div className="bg-[#FAF8F5] border-l-2 border-[#A0725B] p-5 text-xs sm:text-sm text-[#383F48]">
              The Project is mortgaged in favour of Piramal Trusteeship Services Private
              Limited for funding by Piramal Finance Limited (Formerly known as Piramal
              Capital &amp; Housing Finance Limited) and the buyer will be required to
              obtain a no-objection certificate prior to entering into an Agreement for
              Sale of any unit in the project.
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              5. Pricing, Availability &amp; Allotment
            </h2>
            <p>
              Commercial unit availability, pricing, payment schedules, statutory taxes,
              and offers are subject to change without prior notice. Submitting an enquiry
              form on this website does not constitute a booking, allotment, or
              reservation of any office or retail unit at Jhamtani Bizone.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              6. Intellectual Property
            </h2>
            <p>
              All trademarks, brand logos, architectural imagery, text, graphics, videos,
              and layout designs on this website are the intellectual property of Jhamtani
              Group or its licensors. Unauthorized reproduction, copying, modification, or
              commercial distribution of any material from this website is strictly
              prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              7. Limitation of Liability
            </h2>
            <p>
              While we strive to keep all information accurate and up to date, Jhamtani
              Group makes no warranties regarding the completeness, reliability, or
              uninterrupted availability of this website and shall not be liable for any
              direct, indirect, or consequential loss arising from its use or reliance on
              illustrative content.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              8. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These Terms &amp; Conditions are governed by and construed in accordance
              with the laws of India. Any disputes arising out of or relating to the use
              of this website shall be subject to the exclusive jurisdiction of the
              competent courts in Pune, Maharashtra.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#191F26]/12">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              9. Contact Information
            </h2>
            <div className="bg-[#FAF8F5] border border-[#191F26]/10 p-5 sm:p-6 space-y-2 text-xs sm:text-sm text-[#383F48]">
              <p className="font-semibold text-[#191F26]">
                {BIZONE_DATA.brand.projectName} ({BIZONE_DATA.brand.developer})
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A0725B] mr-2">
                  Site Address:
                </span>
                {contact.siteAddress}
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A0725B] mr-2">
                  Corporate Office:
                </span>
                {headOffice.address}
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A0725B] mr-2">
                  Phone:
                </span>
                <a href={contact.sitePhoneHref} className="hover:text-[#A0725B]">
                  {contact.sitePhone}
                </a>
                {" | "}
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A0725B] mx-2">
                  Email:
                </span>
                <a href={contact.emailHref} className="hover:text-[#A0725B]">
                  {contact.email}
                </a>
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs">
              <Link
                href="/landingpage/biz-one/privacy-policy"
                className="font-mono uppercase tracking-[0.16em] text-[#A0725B] hover:text-[#191F26] transition-colors"
              >
                Read Privacy Policy &rarr;
              </Link>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
