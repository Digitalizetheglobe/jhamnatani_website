"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Footer from "@/components/landingpage/ace-ayodhya/Footer";

function ThankYouContent() {
  const [name, setName] = useState("");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("aceAyodhyaEnquiry");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.name) setName(String(parsed.name).trim());
      }
    } catch {}
  }, []);

  return (
    <div className="thankyou-card">
      <div className="thankyou-badge" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="34"
          height="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <span className="thankyou-eyebrow">ENQUIRY CONFIRMED</span>

      <h1 className="thankyou-title">
        {name ? `Thank You, ${name}` : "Thank You for Reaching Out"}
      </h1>

      <p className="thankyou-subtitle">
        We have received your request for <strong>Ace Ayodhya, Thergaon</strong>. Our dedicated luxury relationship advisor from Jhamtani Group will connect with you shortly with complete project details, floor plans, and private visit timings.
      </p>
    </div>
  );
}

export default function ThankYouPage() {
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
        </div>
      </header>

      {/* Main Confirmation Section */}
      <main className="subpage-main thankyou-main">
        <Suspense
          fallback={
            <div className="thankyou-card">
              <span className="thankyou-eyebrow">ENQUIRY CONFIRMED</span>
              <h1 className="thankyou-title">Thank You for Reaching Out</h1>
            </div>
          }
        >
          <ThankYouContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
