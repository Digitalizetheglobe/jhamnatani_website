"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { submitAceAyodhyaEnquiry } from "./lib/submitEnquiry";

const CONFIG_OPTIONS = [
  "2 BHK S (805 Sq.Ft.)",
  "2 BHK L (844 Sq.Ft.)",
  "3 BHK (1,107 Sq.Ft.)",
  "Tower Floor Plate",
  "General Project Consultation",
];

export default function EnquiryModal({ isOpen, onClose, initialContext = "" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [config, setConfig] = useState(initialContext || CONFIG_OPTIONS[0]);
  const [website, setWebsite] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const clearError = (field) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = "Please enter your name";
    else if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(name.trim()))
      next.name = "Please enter a valid name";
    if (!/^\d{10}$/.test(phone.replace(/\D/g, "")))
      next.phone = "Please enter a valid 10-digit mobile number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Please enter a valid email address";
    if (!authorized) next.consent = "Please accept the terms to continue";
    return next;
  };

  useEffect(() => {
    if (initialContext) {
      const match = CONFIG_OPTIONS.find((c) =>
        initialContext.toLowerCase().includes(c.slice(0, 5).toLowerCase())
      );
      setConfig(match || initialContext || CONFIG_OPTIONS[0]);
    }
  }, [initialContext]);

  // Handle escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    const result = await submitAceAyodhyaEnquiry({
      name: name.trim(),
      phone: phone.replace(/\D/g, ""),
      email: email.trim(),
      config,
      message: `${config} - Ace Ayodhya Landing Page - Popup Enquiry Modal`,
      website,
      sourceDescription: "Ace Ayodhya Landing Page - Popup Enquiry Modal",
    });
    setSubmitting(false);

    if (!result.ok) {
      setErrors((prev) => ({ ...prev, submit: result.error }));
      return;
    }

    try {
      sessionStorage.setItem(
        "aceAyodhyaEnquiry",
        JSON.stringify({ name: name.trim(), interest: config })
      );
    } catch {}

    setName("");
    setPhone("");
    setEmail("");
    setWebsite("");
    setAuthorized(false);
    setErrors({});
    onClose();
    router.push("/landingpage/ace-ayodhya/thank-you");
  };

  return (
    <div className="enquire-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="enquire-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Left Column: Tower Visual matching SpaceBiz reference */}
        <div className="enquire-modal-media">
          <img
            src="/assets/landingpage/ace-ayodhya/hero.webp"
            alt="Ace Ayodhya Luxury Towers in Thergaon, Pune"
            className="enquire-modal-bg-img"
          />
          <div className="enquire-modal-media-overlay">
            <h3 className="enquire-modal-project-name">Ace Ayodhya</h3>
            <p className="enquire-modal-project-loc">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21c-4.5-5.5-7-8.5-7-12a7 7 0 1 1 14 0c0 3.5-2.5 6.5-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span>Thergaon, Pune</span>
            </p>
          </div>
        </div>

        {/* Right Column: Form matching reference */}
        <div className="enquire-modal-form-col">
          {/* Header with Title & Close button */}
          <div className="enquire-modal-header">
            <h2 className="enquire-modal-title">Get Complete Project Details Now</h2>
            <button
              type="button"
              className="enquire-modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="enquire-modal-divider" aria-hidden="true" />

          <form id="enquiry-form" onSubmit={handleSubmit} className="enquire-modal-form">
              {/* Honeypot: leave hidden and empty. */}
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none" }}
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
              {/* Name Field */}
              <div className="enquire-field-group">
                <label className="enquire-field-label" htmlFor="modal-name">NAME</label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError("name");
                  }}
                  className={`enquire-line-input${errors.name ? " input-error" : ""}`}
                />
                {errors.name && <p className="form-error-msg">{errors.name}</p>}
              </div>

              {/* Mobile Number Field */}
              <div className="enquire-field-group">
                <label className="enquire-field-label" htmlFor="modal-phone">MOBILE NUMBER</label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10-digit Mobile Number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                    clearError("phone");
                  }}
                  className={`enquire-line-input${errors.phone ? " input-error" : ""}`}
                />
                {errors.phone && <p className="form-error-msg">{errors.phone}</p>}
              </div>

              {/* Email Field */}
              <div className="enquire-field-group">
                <label className="enquire-field-label" htmlFor="modal-email">EMAIL</label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError("email");
                  }}
                  className={`enquire-line-input${errors.email ? " input-error" : ""}`}
                />
                {errors.email && <p className="form-error-msg">{errors.email}</p>}
              </div>

              {/* Configuration Dropdown */}
              <div className="enquire-field-group">
                <label className="enquire-field-label" htmlFor="modal-config">PREFERRED SPACE TYPE</label>
                <div className="enquire-select-wrapper">
                  <select
                    id="modal-config"
                    value={config}
                    onChange={(e) => setConfig(e.target.value)}
                    className="enquire-line-select"
                  >
                    {CONFIG_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <svg className="enquire-select-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>

              {/* DND / Consent Checkbox */}
              <div className="enquire-checkbox-row">
                <input
                  id="modal-consent"
                  type="checkbox"
                  checked={authorized}
                  onChange={(e) => {
                    setAuthorized(e.target.checked);
                    clearError("consent");
                  }}
                  required
                  className={`enquire-checkbox${errors.consent ? " input-error" : ""}`}
                />
                <label htmlFor="modal-consent" className="enquire-checkbox-label">
                  I authorize Jhamtani and its representative to contact me with updates and notifications via Email, SMS, WhatsApp, and Call. This will override the registry on DND / NDNC. View our{" "}
                  <Link href="/landingpage/ace-ayodhya/privacy-policy" className="enquire-privacy-link" onClick={onClose}>
                    Privacy Policy
                  </Link>
                  .
                </label>
                {errors.consent && <p className="form-error-msg">{errors.consent}</p>}
              </div>

              {errors.submit && <p className="form-error-msg">{errors.submit}</p>}

              {/* Submit Button */}
              <div className="enquire-submit-wrap">
                <button
                  type="submit"
                  disabled={submitting}
                  className="enquire-modal-submit-btn"
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
        </div>
      </div>
    </div>
  );
}
