import type { Metadata } from "next";
import Link from "next/link";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import SubpageHeader from "@/components/landingpage/biz-one/SubpageHeader";
import Footer from "@/components/landingpage/biz-one/Footer";

export const metadata: Metadata = {
  title: "Jhamtani Bizone Commercial Property in Pimple Saudagar | Privacy Policy",
  description:
    "Read the privacy policy of Jhamtani Bizone, Kokane Chowk, Pune. Learn how we collect, use and protect your personal data submitted through enquiry forms.",
  keywords: [
    "privacy policy",
    "data protection policy",
    "Personal data collection",
    "Commercial property in Pimple saudagar",
    "Jhamtani Bizone privacy policy",
    "Jhamtani Group",
    "Jhamtani Bizone",
  ],
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
            Your privacy matters to us. This policy outlines how Jhamtani Group collects,
            processes, and safeguards personal information shared through the Jhamtani
            Bizone website.
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            Last Updated: 2026
          </p>
        </div>
      </section>

      {/* Main Policy Content */}
      <main className="flex-1 py-14 sm:py-16">
        <article className="max-w-4xl mx-auto px-6 sm:px-8 space-y-10 text-sm sm:text-[15px] leading-relaxed text-[#4E555E]">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry form or interact with the Jhamtani Bizone
              website, we may collect personal details you voluntarily provide, including:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Full Name</li>
              <li>Mobile Number</li>
              <li>Email ID</li>
              <li>
                Technical usage details such as browser type, device information, IP
                address, and pages visited to improve website performance.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              2. How We Use Your Information
            </h2>
            <p>We use the information collected strictly for legitimate business purposes:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Responding to your enquiries regarding commercial offices, retail spaces,
                pricing, availability, and project brochures at Jhamtani Bizone.
              </li>
              <li>Scheduling and coordinating private site visits at Kokane Chowk, Pimple Saudagar.</li>
              <li>
                Sharing project updates, construction milestones, and commercial offers
                from Jhamtani Group.
              </li>
              <li>Maintaining regulatory compliance and internal customer records.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              3. Communication &amp; Contact Authorization
            </h2>
            <p>
              By submitting your Name, Mobile Number, and Email ID on this website, you
              authorize Jhamtani Group and its authorized sales representatives to contact
              you via phone call, SMS, WhatsApp, or email with information related to
              Jhamtani Bizone, even if your number is registered on the National Do Not
              Call (DND / NDNC) registry.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              4. Cookies &amp; Analytics
            </h2>
            <p>
              Our website may use cookies and standard analytics technologies to understand
              visitor preferences, evaluate campaign effectiveness, and deliver a smoother
              browsing experience. You may manage or disable cookies through your browser
              settings at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              5. Data Sharing &amp; Protection
            </h2>
            <p>
              We do not sell, rent, or trade your personal information to third parties.
              Your data may be shared only with authorized internal teams, channel
              partners, CRM/communication service providers assisting with your enquiry, or
              regulatory/legal authorities when required under applicable Indian law. We
              implement appropriate administrative and technical safeguards to protect your
              information against unauthorized access or disclosure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              6. Third-Party Links
            </h2>
            <p>
              This website may include links to external websites such as the MahaRERA
              portal, Google Maps, or social media platforms. Jhamtani Group is not
              responsible for the privacy practices or content of third-party websites.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              7. Your Rights &amp; Opt-Out
            </h2>
            <p>
              You may request access to, correction of, or deletion of your personal
              contact details, or opt out of promotional communications at any time by
              writing to us at{" "}
              <a
                href={contact.emailHref}
                className="text-[#A0725B] underline underline-offset-2 hover:text-[#191F26]"
              >
                {contact.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#191F26]/12">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#191F26]">
              8. Contact Us
            </h2>
            <p>
              For any privacy-related questions or requests regarding Jhamtani Bizone,
              please contact:
            </p>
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
                href="/landingpage/biz-one/terms-and-conditions"
                className="font-mono uppercase tracking-[0.16em] text-[#A0725B] hover:text-[#191F26] transition-colors"
              >
                Read Terms &amp; Conditions &rarr;
              </Link>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
