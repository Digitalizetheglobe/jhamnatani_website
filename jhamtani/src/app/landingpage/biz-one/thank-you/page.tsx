import type { Metadata } from "next";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import SubpageHeader from "@/components/landingpage/biz-one/SubpageHeader";
import Footer from "@/components/landingpage/biz-one/Footer";
import { CheckIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/landingpage/biz-one/Icons";

export const metadata: Metadata = {
  title: "Thank You | Jhamtani Bizone — Kokane Chowk, Pimple Saudagar",
  description:
    "Thank you for enquiring about commercial offices and retail spaces at Jhamtani Bizone, Kokane Chowk, Pimple Saudagar, Pune.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  const contact = BIZONE_DATA.contactSection;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#191F26]">
      <SubpageHeader hideBackHome />

      <main className="flex-1 flex items-center justify-center px-5 sm:px-8 py-16 sm:py-24">
        <div className="w-full max-w-2xl bg-white border border-[#191F26]/12 shadow-[0_20px_60px_rgba(25,31,38,0.06)] overflow-hidden">
          {/* Dark Top Accent Banner */}
          <div className="bg-[#191F26] text-white px-6 sm:px-10 py-9 text-center">
            <div className="w-14 h-14 mx-auto rounded-full border border-[#C5A880]/60 bg-[#A0725B]/20 text-[#C5A880] flex items-center justify-center mb-5">
              <CheckIcon className="w-6 h-6" />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C5A880]">
              Enquiry Received &middot; Jhamtani Bizone
            </p>
            <h1 className="font-serif font-light text-3xl sm:text-5xl text-white mt-2 leading-tight">
              Thank You for Connecting.
            </h1>
          </div>

          {/* Body Content */}
          <div className="px-6 sm:px-10 py-8 sm:py-10 text-center space-y-6">
            <p className="text-sm sm:text-base text-[#4E555E] leading-relaxed max-w-xl mx-auto">
              {contact.successMessage} Whether you are exploring executive office suites
              or double-height high-street retail spaces at Kokane Chowk, our team will
              share floor plans, availability, and private viewing slots shortly.
            </p>

            {/* Quick Contact Summary */}
            <div className="border-y border-[#191F26]/10 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#383F48]">
              <a
                href={contact.sitePhoneHref}
                className="flex flex-col items-center gap-1.5 hover:text-[#A0725B] transition-colors"
              >
                <PhoneIcon className="w-4 h-4 text-[#A0725B]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E757E]">
                  Sales Desk
                </span>
                <span className="font-mono font-medium text-[#191F26]">
                  {contact.sitePhone}
                </span>
              </a>

              <a
                href={contact.emailHref}
                className="flex flex-col items-center gap-1.5 hover:text-[#A0725B] transition-colors"
              >
                <MailIcon className="w-4 h-4 text-[#A0725B]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E757E]">
                  Email
                </span>
                <span className="font-medium text-[#191F26]">{contact.email}</span>
              </a>

              <div className="flex flex-col items-center gap-1.5">
                <MapPinIcon className="w-4 h-4 text-[#A0725B]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E757E]">
                  Location
                </span>
                <span className="font-medium text-[#191F26]">
                  Kokane Chowk, Pimple Saudagar
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={contact.sitePhoneHref}
                className="w-full sm:w-auto px-8 py-3.5 border border-[#191F26]/25 hover:border-[#A0725B] text-[#191F26] hover:text-[#A0725B] font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                Call Sales Desk
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
