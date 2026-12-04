import Link from "next/link";
import type { Metadata } from "next";
import { IMAGES } from "@/components/landingpage/ace-abundance/data/content";

export const metadata: Metadata = {
  title: "Privacy Policy | ACE Abundance Mundhwa by Jhamtani Group",
  description:
    "Privacy policy for ACE Abundance Mundhwa. Know how Jhamtani Group collects, uses and safeguards your details shared via enquiry forms, calls and WhatsApp.",
  keywords:
    "privacy policy, data protection policy, ACE Abundance, XO signature series, Jhamtani Group privacy policy",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#fbf8f2] text-[#26231f] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-8 border-b border-[#e2d9c8]">
          <Link href="/landingpage/ace-abundance" aria-label="ACE ABUNDANCE Home">
            <img
              src={IMAGES.logo}
              alt="ACE ABUNDANCE Logo"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>
          <Link
            href="/landingpage/ace-abundance"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#26231f] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#a8884f] transition-colors"
          >
            <span>←</span>
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="mt-10 mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#a8884f]/60" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a8884f]">
              Legal &amp; Compliance
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#26231f] font-normal">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#6f685c] mt-2">
            ACE ABUNDANCE — XO Signature Series by Jhamtani Group
          </p>
        </div>

        {/* Policy Content */}
        <div className="bg-white border border-[#e2d9c8] rounded-md p-6 sm:p-10 space-y-7 text-sm sm:text-base text-[#4a453e] leading-relaxed shadow-sm">
          <section>
            <h2 className="font-serif text-xl sm:text-2xl text-[#26231f] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry, request a floor plan, or schedule a private site visit for{" "}
              <strong>ACE ABUNDANCE</strong>, we collect the contact details you voluntarily provide, including your full name, 10-digit mobile number, email address, preferred residence configuration (3 BHK, 4 BHK, or 4.5 BHK), and any optional message.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl text-[#26231f] mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              Your information is used solely by Jhamtani Group and its authorized relationship advisors to share official project brochures, floor plans, pricing details, availability updates, and to coordinate your private site visits. By checking the consent box on our enquiry forms, you authorize communication via Email, SMS, WhatsApp, and Phone Call, overriding DND / NDNC preferences.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl text-[#26231f] mb-2">
              3. Data Protection &amp; Confidentiality
            </h2>
            <p>
              We do not sell, rent, or trade your personal contact information to unrelated third parties. Submitted enquiry details are securely transmitted to our authorized CRM system solely for customer relationship management and regulatory compliance.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl text-[#26231f] mb-2">
              4. MahaRERA &amp; Project Information
            </h2>
            <p>
              ACE ABUNDANCE is registered under MahaRERA Registration No.{" "}
              <strong>PR1260002500852</strong>. Official project details may also be verified at{" "}
              <a
                href="https://maharera.mahaonline.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a8884f] underline underline-offset-2"
              >
                maharera.mahaonline.gov.in
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl text-[#26231f] mb-2">
              5. Contact Us
            </h2>
            <p>
              For any privacy-related questions or to update or remove your contact details, please reach out to us at{" "}
              <a
                href="mailto:enquiry@jhamtani.com"
                className="text-[#a8884f] underline underline-offset-2"
              >
                enquiry@jhamtani.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+917026260354"
                className="text-[#a8884f] underline underline-offset-2"
              >
                +91 70262 60354
              </a>
              .
            </p>
            <p className="text-xs text-[#6f685c] mt-2">
              Site Address: RH/6, Late Bajirao Gyanba Lonkar Path, Jadhav Nagar, Mundhwa, Pune – 411036
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

