import type { Metadata } from "next";
import Navbar from "@/components/landingpage/jhamtani-spacebiz/Navbar";
import Footer from "@/components/landingpage/jhamtani-spacebiz/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jhamtani Spacebiz Commercial Spaces in Baner Pune | Privacy Policy",
  description:
    "Jhamtani Spacebiz privacy policy, read how we handle your data, enquiries and investor call requests for our Grade A commercial property in Baner, Pune",
  keywords: [
    "privacy policy",
    "data protection policy",
    "Commercial property in baner",
    "office space for sale in Pune",
    "Jhamtani Spacebiz",
    "jhamtani groups",
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <main className="privacy-page-main">
      <Navbar />

      <section className="privacy-content-section">
        <div className="wrap privacy-content-wrap">
          <div className="privacy-header">
            <span className="privacy-eyebrow">LEGAL &amp; COMPLIANCE</span>
            <h1 className="privacy-title">Privacy Policy</h1>
            <p className="privacy-updated">Last Updated: November 2026</p>
          </div>

          <div className="privacy-body">
            <div className="privacy-block">
              <h2>1. Introduction</h2>
              <p>
                Welcome to Jhamtani Spacebiz (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We are committed to protecting
                your personal information and respecting your privacy. This Privacy Policy explains how we collect,
                use, disclose, and safeguard your details when you visit our website or submit an enquiry regarding
                Grade A commercial spaces, retail showrooms, or corporate offices at Jhamtani Spacebiz, Baner Road, Pune.
              </p>
            </div>

            <div className="privacy-block">
              <h2>2. Information We Collect</h2>
              <p>
                When you interact with our website or submit an enquiry, we may collect the following personal details:
              </p>
              <ul>
                <li><strong>Identity Information:</strong> Name, salutation, company name.</li>
                <li><strong>Contact Information:</strong> Phone/mobile number, email address.</li>
                <li><strong>Enquiry Details:</strong> Preferred commercial space configuration (Retail, Office, Penthouse, etc.), investment budget, and specific requirements.</li>
                <li><strong>Digital Interaction Data:</strong> IP address, browser type, referral URLs (UTM parameters), and pages visited to improve user experience.</li>
              </ul>
            </div>

            <div className="privacy-block">
              <h2>3. How We Use Your Information</h2>
              <p>
                The information you provide is used exclusively for legitimate real estate advisory and customer service purposes:
              </p>
              <ul>
                <li>Responding to your specific queries and sending detailed brochures, floor plans, and pricing decks.</li>
                <li>Scheduling private site walkthroughs and investor meetings.</li>
                <li>Forwarding your details to our certified sales advisory team and verified CRM system (MDocBox).</li>
                <li>Sending relevant project milestones, availability updates, and commercial leasing announcements via Call, SMS, Email, or WhatsApp as authorized by your explicit consent.</li>
              </ul>
            </div>

            <div className="privacy-block">
              <h2>4. Consent &amp; DNC/NDNC Guidelines</h2>
              <p>
                By submitting your contact information through any form on this website and checking the consent box,
                you explicitly authorize Jhamtani Spacebiz and authorized company representatives to contact you via Call,
                SMS, Email, or WhatsApp. This consent overrides any registration on the National Do Not Call (DNC) or
                National Do Not Disturb (NDNC) registry for communications regarding this project.
              </p>
            </div>

            <div className="privacy-block">
              <h2>5. Data Protection &amp; Security</h2>
              <p>
                We implement industry-standard encryption, strict access controls, and secure data storage to safeguard
                your personal data against unauthorized access, alteration, or disclosure. We do not sell, rent, or trade
                your personal information to third-party marketers.
              </p>
            </div>

            <div className="privacy-block">
              <h2>6. Third-Party Links &amp; Services</h2>
              <p>
                Our website may include embedded third-party tools such as Google Maps and YouTube walkthroughs.
                These third-party platforms maintain their own independent privacy policies, and we encourage you
                to review their respective policies when interacting with embedded content.
              </p>
            </div>

            <div className="privacy-block">
              <h2>7. Contact Information</h2>
              <p>
                For any questions or concerns regarding this Privacy Policy or your personal information, please contact us at:
              </p>
              <div className="privacy-contact-card">
                <p><strong>Project:</strong> Jhamtani Spacebiz</p>
                <p><strong>Site Address:</strong> Survey No. 266/1/3/B, Baner Main Road, Kalpana Nagar, Pashan, Pune – 411045, Maharashtra</p>
                <p><strong>Email:</strong> <a href="mailto:enquiry@jhamtani.com">enquiry@jhamtani.com</a></p>
                <p><strong>Phone:</strong> <a href="tel:+917411652324">+91 74116 52324</a></p>
              </div>
            </div>

            <div className="privacy-back-home">
              <Link href="/landingpage/jhamtani-spacebiz" className="privacy-back-btn">
                ← Return to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
