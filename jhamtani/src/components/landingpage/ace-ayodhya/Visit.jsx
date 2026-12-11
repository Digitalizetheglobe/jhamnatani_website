"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { contact, img } from "./lib/data";
import { submitAceAyodhyaEnquiry } from "./lib/submitEnquiry";

const CONFIG_OPTIONS = [
  "2 BHK Luxury",
  "3 BHK Luxury",
  "4 BHK Royal Penthouse",
  "Site Visit",
  "Brochure & Pricing",
];

export default function Visit({ interest, setInterest }) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").replace(/\D/g, "");
    const email = String(f.get("email") || "").trim();
    const selectedConfig = String(f.get("config") || "").trim();
    const website = String(f.get("website") || "");
    const config = (selectedConfig || interest || "Private Site Visit").trim();

    if (!name) return setNote("Please enter your name");
    if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(name))
      return setNote("Please enter a valid name");
    if (!/^\d{10}$/.test(phone))
      return setNote("Please enter a valid 10-digit mobile number");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setNote("Please enter a valid email address");
    if (!selectedConfig) return setNote("Please select a preferred configuration");
    if (!authorized) return setNote("Please accept the terms to continue");

    setNote("");
    setSubmitting(true);
    const result = await submitAceAyodhyaEnquiry({
      name,
      phone,
      email,
      config,
      message: `${config} - Ace Ayodhya Landing Page - Visit Form`,
      website,
      sourceDescription: "Ace Ayodhya Landing Page - Visit Form",
    });
    setSubmitting(false);

    if (!result.ok) {
      setNote(result.error);
      return;
    }

    try {
      sessionStorage.setItem(
        "aceAyodhyaEnquiry",
        JSON.stringify({ name, interest: config })
      );
    } catch {}

    router.push("/landingpage/ace-ayodhya/thank-you");
  };

  return (
    <section
      id="visit"
      className="luxury-visit-section"
      data-bg="#fbf8f3"
      data-ink="#1c1714"
    >
      {/* 100% Fixed Parallax Background Layer from Video */}
      <div className="luxury-visit-fixed-bg" aria-hidden="true" />

      <div className="luxury-visit-container">
        {/* Left Side: Private Consultation Content matching user image */}
        <div className="luxury-consult-left">
          <span className="luxury-consult-eyebrow">PRIVATE CONSULTATION</span>

          <h2 className="luxury-consult-title">
            Start Your Journey to <br />
            Pure Abundance.
          </h2>

          <p className="luxury-consult-desc">
            Our dedicated luxury relationship advisors are on hand to arrange
            your private preview of ACE AYODHYA. Location: Pune.
          </p>

          <div className="luxury-consult-divider" aria-hidden="true" />

          {/* Site Address */}
          <div className="luxury-consult-address">
            <span className="address-label">Site Address :</span>
            <span className="address-text">
              CTS No, Ace Ayodhya, Near Dange Chowk, On Aundh-Ravet BRTS Road,
              Thergaon, Pune â€“ 411033
            </span>
          </div>

          {/* MahaRERA Section with QR Code */}
          <div className="luxury-consult-rera">
            <div className="rera-qr-box">
              <img
                src={img.qr}
                alt="MahaRERA QR Code"
                width="84"
                height="84"
                className="rera-qr-img"
              />
            </div>
            <div className="rera-text-wrap">
              <strong className="rera-number">
                <span className="rera-phase-label">Phase 1:</span> {contact.rera}
              </strong>
              <strong className="rera-number">
                <span className="rera-phase-label">Phase 2:</span> {contact.reraPhase2}
              </strong>
              <a
                href={contact.reraUrl}
                target="_blank"
                rel="noreferrer"
                className="rera-portal-link"
              >
                https://maharera.mahaonline.gov.in
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Clean Form Card matching user image */}
        <div className="luxury-consult-right">
          <div className="luxury-consult-card">
            <form onSubmit={send} className="consult-form-inner" noValidate>
              {/* Honeypot: leave hidden and empty. */}
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none" }}
                defaultValue=""
              />
              {/* 2-Column Inputs Grid */}
              <div className="consult-fields-grid">
                {/* Full Name */}
                <div className="consult-field-item">
                  <label htmlFor="consult-name" className="consult-field-label">
                    FULL NAME
                  </label>
                  <input
                    id="consult-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="consult-line-input"
                  />
                </div>

                {/* Mobile Number */}
                <div className="consult-field-item">
                  <label htmlFor="consult-phone" className="consult-field-label">
                    MOBILE NUMBER
                  </label>
                  <input
                    id="consult-phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    autoComplete="tel"
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                    }}
                    className="consult-line-input"
                  />
                </div>

                {/* Email Address */}
                <div className="consult-field-item">
                  <label htmlFor="consult-email" className="consult-field-label">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="consult-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="consult-line-input"
                  />
                </div>

                {/* Preferred Configuration */}
                <div className="consult-field-item">
                  <label htmlFor="consult-config" className="consult-field-label">
                    PREFERRED CONFIGURATION
                  </label>
                  <div className="consult-select-wrapper">
                    <select
                      id="consult-config"
                      name="config"
                      defaultValue=""
                      required
                      className="consult-line-select"
                    >
                      <option value="">Select</option>
                      {CONFIG_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <svg
                      viewBox="0 0 16 16"
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="consult-select-chevron"
                      aria-hidden="true"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Consent Checkbox */}
              <div className="consult-checkbox-wrap">
                <input
                  id="consult-auth"
                  type="checkbox"
                  checked={authorized}
                  onChange={(e) => setAuthorized(e.target.checked)}
                  required
                  className="consult-checkbox"
                />
                <label htmlFor="consult-auth" className="consult-checkbox-label">
                  I authorize Jhamtani and its representative to contact me with
                  updates and notifications via Email, SMS, WhatsApp and Call.
                  This will override the registry on DND / NDNC. View our{" "}
                  <Link href="/landingpage/ace-ayodhya/privacy-policy" className="enquire-privacy-link">
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {/* Pill Button: SCHEDULE A PRIVATE VISIT -> */}
              <button type="submit" disabled={submitting} className="consult-submit-pill">
                <span>{submitting ? "SUBMITTING..." : "SCHEDULE A PRIVATE VISIT"}</span>
                <span className="submit-arrow" aria-hidden="true">
                  â†’
                </span>
              </button>

              {note && (
                <p className="consult-status-msg" role="status">
                  {note}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
