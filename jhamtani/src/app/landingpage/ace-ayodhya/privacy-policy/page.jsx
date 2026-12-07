import Link from "next/link";
import Footer from "@/components/landingpage/ace-ayodhya/Footer";
import { contact } from "@/components/landingpage/ace-ayodhya/lib/data";

export const metadata = {
  title: "Ace Ayodhya Thergaon by Jhamtani Group | Privacy Policy",
  description:
    "Read the Privacy Policy for Ace Ayodhya Thergaon by Jhamtani Builders. Learn how we collect, use, protect, and manage your personal data and enquiry details.",
  keywords: [
    "privacy policy",
    "data protection policy",
    "Ace Ayodhya privacy policy",
    "2 bhk flats in pcmc",
    "3 bhk flats in pcmc",
    "jhamtani builders",
    "ace ayodhya thergaon",
    "jhamtani pimpri chinchwad",
  ],
  openGraph: {
    title: "Ace Ayodhya Thergaon by Jhamtani Group | Privacy Policy",
    description:
      "Read the Privacy Policy for Ace Ayodhya Thergaon by Jhamtani Builders. Learn how we collect, use, protect, and manage your personal data and enquiry details.",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="subpage-shell">
      {/* Top Luxury Navigation Bar */}
      <header className="subpage-header">
        <div className="subpage-header-inner">
          <Link href="/landingpage/ace-ayodhya" className="brand" aria-label="Ace Ayodhya Home">
            <img
              src="/assets/landingpage/ace-ayodhya/logo_1.webp"
              alt="Ace Ayodhya"
              className="subpage-logo"
            />
          </Link>
          <Link href="/landingpage/ace-ayodhya" className="btn">
            <span aria-hidden="true">&larr;</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Privacy Content */}
      <main className="subpage-main">
        <div className="privacy-container">
          <div className="privacy-hero-block">
            <span className="privacy-eyebrow">LEGAL &amp; DATA PROTECTION</span>
            <h1 className="privacy-title">Privacy Policy</h1>
            <p className="privacy-updated">
              Effective Date: January 1, 2026 &nbsp;|&nbsp; Project: Ace Ayodhya, Thergaon, Pune (MahaRERA — Phase 1: {contact.rera} | Phase 2: {contact.reraPhase2})
            </p>
          </div>

          <div className="privacy-card">
            <section className="privacy-section">
              <h2>1. Introduction</h2>
              <p>
                Jhamtani Group (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting the privacy and personal data of every visitor and prospective homebuyer exploring <strong>Ace Ayodhya</strong>, Thergaon, Pune. This Privacy Policy explains how we collect, use, store, and safeguard the information you voluntarily share with us through this website.
              </p>
            </section>

            <section className="privacy-section">
              <h2>2. Information We Collect</h2>
              <p>
                When you submit an enquiry, download floor plans or brochures, or request a private site visit, we may collect the following details:
              </p>
              <ul className="privacy-list">
                <li>Full name and contact details (mobile number and email address).</li>
                <li>Preferred residence configuration (e.g., 2 BHK S, 2 BHK L, 3 BHK, or Tower Floor Plate).</li>
                <li>Communication preferences and explicit consent for contact authorization.</li>
                <li>Basic non-identifiable technical data such as browser type, device screen size, and pages visited to improve website performance.</li>
              </ul>
            </section>

            <section className="privacy-section">
              <h2>3. How We Use Your Information</h2>
              <p>We use the information you provide strictly for legitimate real-estate advisory and customer service purposes, including:</p>
              <ul className="privacy-list">
                <li>Sharing official project brochures, floor plans, cost sheets, and MahaRERA details.</li>
                <li>Scheduling private previews, guided walkthroughs, and site visits at Ace Ayodhya.</li>
                <li>Responding promptly to your inquiries regarding availability, pricing, and possession timelines.</li>
                <li>Notifying you of exclusive pre-launch privileges, construction milestones, or project updates.</li>
              </ul>
            </section>

            <section className="privacy-section">
              <h2>4. Communication &amp; DND / NDNC Consent</h2>
              <p>
                By selecting the authorization checkbox on our enquiry or private consultation forms, you explicitly authorize Jhamtani Group and its authorized representatives to contact you via Email, SMS, WhatsApp, and Phone Call regarding Ace Ayodhya. This authorization overrides your registration on the National Do Not Call (DND / NDNC) registry for project-related communication. You may opt out at any time by writing to{" "}
                <a href={`mailto:${contact.email}`} className="privacy-inline-link">
                  {contact.email}
                </a>.
              </p>
            </section>

            <section className="privacy-section">
              <h2>5. Data Security &amp; Confidentiality</h2>
              <p>
                We implement appropriate administrative and technical safeguards to protect your personal information from unauthorized access, misuse, or disclosure. We do <strong>not</strong> sell, rent, or trade your personal data to unrelated third-party marketers. Information is shared solely with authorized Jhamtani Group sales advisors, CRM systems, and legal/regulatory authorities when required by law.
              </p>
            </section>

            <section className="privacy-section">
              <h2>6. MahaRERA &amp; Artistic Impressions Disclaimer</h2>
              <p>
                All architectural visuals, elevation renders, layouts, amenities, and specifications shown on this website are artistic impressions for informational purposes only and do not constitute a legal offer or binding contract. Prospective buyers are advised to verify all project details directly with the developer and on the official MahaRERA portal at{" "}
                <a
                  href={contact.reraUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="privacy-inline-link"
                >
                  {contact.reraUrl}
                </a>{" "}
                under Registration Nos. <strong>Phase 1: {contact.rera}</strong> and <strong>Phase 2: {contact.reraPhase2}</strong>.
              </p>
            </section>

            <section className="privacy-section">
              <h2>7. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, wish to update your contact details, or would like to request deletion of your enquiry records, please reach out to us:
              </p>
              <div className="privacy-contact-box">
                <p><strong>Developer:</strong> Jhamtani Group — Ace Ayodhya</p>
                <p><strong>Site Address:</strong> {contact.site}</p>
                <p><strong>Corporate Office:</strong> {contact.office}</p>
                <p>
                  <strong>Phone:</strong>{" "}
                  <a href={`tel:${contact.sitePhone.replace(/\s/g, "")}`} className="privacy-inline-link">
                    {contact.sitePhone}
                  </a>
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${contact.email}`} className="privacy-inline-link">
                    {contact.email}
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
