"use client";

import { useState, useEffect, useRef } from "react";
import { submitToMdocCrm } from "@/components/landingpage/jhamtani-spacebiz/lib/mdoc";

const SPACE_TYPES = [
  "Commercial Office",
  "Premium Retail Frontage",
  "Ground-Level Showroom",
  "Bare Shell Floor Plate",
  "Corporate HQ Floor",
];

export default function EnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    mobile?: string;
    email?: string;
    spaceType?: string;
    submit?: string;
  }>({});
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    spaceType: "",
    message: "",
    authorize: false,
  });

  useEffect(() => {
    // Global event listener: opens modal on any "Enquire now", "Book a private tour" click or custom event
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const btn = target.closest(
        'a[href="#contact"], a[href="#enquire"], .btn-enquire, button.btn-enquire'
      );
      if (btn) {
        const text = btn.textContent?.toLowerCase() || "";
        if (text.includes("enquire") || text.includes("tour") || btn.getAttribute("href") === "#contact") {
          e.preventDefault();
          setIsOpen(true);
        }
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener("click", handleGlobalClick);
    window.addEventListener("open-enquire-modal", handleCustomOpen);

    // Auto popup modal after scrolling 90% of Landing Page
    let triggered90 = false;

    const checkScroll90 = () => {
      if (triggered90 || window.location.pathname !== "/") return;
      const docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.offsetHeight
      );
      const winHeight = window.innerHeight;
      const totalScrollable = docHeight - winHeight;

      if (totalScrollable > 80) {
        const currentScroll = window.scrollY || document.documentElement.scrollTop || window.pageYOffset || 0;
        const ratio = currentScroll / totalScrollable;

        // Check if user has scrolled past 88% or reached near footer
        if (ratio >= 0.88) {
          triggered90 = true;
          setIsOpen(true);
          return;
        }

        const footer = document.querySelector("footer");
        if (footer) {
          const rect = footer.getBoundingClientRect();
          if (rect.top <= winHeight * 1.05) {
            triggered90 = true;
            setIsOpen(true);
          }
        }
      }
    };

    window.addEventListener("scroll", checkScroll90, { passive: true });
    document.addEventListener("scroll", checkScroll90, { passive: true });
    const scrollTimer = setInterval(checkScroll90, 400);

    // Escape key closes dropdown or modal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (dropdownOpen) {
          setDropdownOpen(false);
        } else {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("open-enquire-modal", handleCustomOpen);
      window.removeEventListener("scroll", checkScroll90);
      document.removeEventListener("scroll", checkScroll90);
      clearInterval(scrollTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  // Close custom dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [dropdownOpen]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setDropdownOpen(false);
      setErrors({});
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Strictly restrict to letters, spaces, hyphens and apostrophes only
    const val = e.target.value.replace(/[^a-zA-Z\s.'-]/g, "");
    setFormData((prev) => ({ ...prev, name: val }));
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow strictly numeric digits only, max 10 digits
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, mobile: digitsOnly }));
    if (digitsOnly.length === 10 && errors.mobile) {
      setErrors((prev) => ({ ...prev, mobile: undefined }));
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, email: e.target.value }));
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: {
      name?: string;
      mobile?: string;
      email?: string;
      spaceType?: string;
      submit?: string;
    } = {};

    const trimmedName = formData.name.trim();
    if (!trimmedName || !/^[A-Za-z\s.'-]+$/.test(trimmedName) || trimmedName.length < 2) {
      nextErrors.name = "Please enter a valid name (letters only, at least 2 characters).";
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      nextErrors.mobile = "Please enter a valid 10-digit mobile number (numbers only).";
    }

    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address (e.g. name@example.com).";
    }

    if (!formData.spaceType) {
      nextErrors.spaceType = "Please select your preferred space type.";
    }
    if (!formData.authorize) {
      nextErrors.submit = "Please authorize company representatives to contact you to proceed.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const crmResult = await submitToMdocCrm({
        name: formData.name.trim(),
        mobile: formData.mobile,
        email: formData.email.trim(),
        spaceType: formData.spaceType,
        message: formData.message.trim(),
        utmSource: params?.get("utm_source") || "Website",
        utmMedium: params?.get("utm_medium") || "",
        utmCampaign: params?.get("utm_campaign") || "Enquiry Modal Form",
        utmTerm: params?.get("utm_term") || "",
        utmContent: params?.get("utm_content") || "",
      });

      if (!crmResult.ok) {
        setErrors({
          submit: crmResult.message || "Something went wrong. Please try again.",
        });
        setIsSubmitting(false);
        return;
      }

      setFormData({
        name: "",
        mobile: "",
        email: "",
        spaceType: "",
        message: "",
        authorize: false,
      });
      setIsSubmitting(false);
      setIsOpen(false);
      window.location.href = "/landingpage/jhamtani-spacebiz/thank-you";
    } catch {
      setErrors({
        submit: "Network error. Please check your connection and try again.",
      });
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="enquire-modal-overlay"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquire-modal-title"
    >
      <div className="enquire-split-modal">
        {/* =========================================
            LEFT COLUMN: HD Hero Banner Image with Top-Left Building Name & Location
            ========================================= */}
        <div className="enquire-banner-col">
          <img
            src="/assets/landingpage/jhamtani-spacebiz/hero-banner-new.jpg"
            alt="Jhamtani Spacebiz"
            className="enquire-banner-full-img"
          />

          {/* Top-Left Building Name and Location Overlay */}
          <div className="enquire-banner-top-overlay" />
          <div className="enquire-banner-top-badge">
            <span className="enquire-banner-proj-name">Jhamtani Spacebiz</span>
            <div className="enquire-banner-proj-loc">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Baner Road, Pune</span>
            </div>
          </div>
        </div>

        {/* =========================================
            RIGHT COLUMN: Form with Strict Validation & Custom Dropdown
            ========================================= */}
        <div className="enquire-form-col" data-lenis-prevent>
          {/* Header Row: Title & Close Button */}
          <div className="enquire-form-header">
            <h3 id="enquire-modal-title" className="enquire-form-heading">
              Get Complete Project Details Now
            </h3>
            <button
              type="button"
              className="enquire-form-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Divider line across header */}
          <div className="enquire-header-divider" />

          <form onSubmit={handleSubmit} className="enquire-split-form">
              {/* Field 1: Name */}
              <div className="enquire-line-field">
                <label className="enquire-field-label" htmlFor="prev-name">NAME</label>
                <input
                  id="prev-name"
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleNameChange}
                />
                {errors.name && <span className="enquire-field-error">{errors.name}</span>}
              </div>

              {/* Field 2: Mobile Number (Strictly 10 numeric digits only) */}
              <div className="enquire-line-field">
                <label className="enquire-field-label" htmlFor="prev-mobile">MOBILE NUMBER</label>
                <input
                  id="prev-mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                  title="Enter exactly 10 numeric digits"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleMobileChange}
                />
                {errors.mobile && <span className="enquire-field-error">{errors.mobile}</span>}
              </div>

              {/* Field 3: Email */}
              <div className="enquire-line-field">
                <label className="enquire-field-label" htmlFor="prev-email">EMAIL</label>
                <input
                  id="prev-email"
                  type="email"
                  required
                  placeholder="Your Email Address"
                  value={formData.email}
                  onChange={handleEmailChange}
                />
                {errors.email && <span className="enquire-field-error">{errors.email}</span>}
              </div>

              {/* Field 4: Preferred Space Type (Custom Styled Dropdown) */}
              <div className="enquire-line-field" ref={dropdownRef}>
                <label className="enquire-field-label" id="prev-spacetype-label">PREFERRED SPACE TYPE</label>
                <div className={`enquire-custom-select ${dropdownOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className={`enquire-select-trigger ${!formData.spaceType ? "is-placeholder" : ""}`}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    aria-labelledby="prev-spacetype-label"
                    onClick={() => setDropdownOpen((o) => !o)}
                  >
                    <span>{formData.spaceType || "Select Space Type"}</span>
                    <span className="enquire-select-chevron" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </span>
                  </button>

                  {dropdownOpen && (
                    <ul className="enquire-select-menu" role="listbox">
                      {SPACE_TYPES.map((option) => {
                        const isSelected = formData.spaceType === option;
                        return (
                          <li
                            key={option}
                            role="option"
                            aria-selected={isSelected}
                            className={`enquire-select-option ${isSelected ? "is-selected" : ""}`}
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, spaceType: option }));
                              setErrors((prev) => ({ ...prev, spaceType: undefined }));
                              setDropdownOpen(false);
                            }}
                          >
                            <span>{option}</span>
                            {isSelected && (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
                {errors.spaceType && <span className="enquire-field-error">{errors.spaceType}</span>}
              </div>

              {/* Checkbox Consent */}
              <div className="enquire-auth-row">
                <label className="enquire-auth-label">
                  <input
                    type="checkbox"
                    required
                    checked={formData.authorize}
                    onChange={(e) => setFormData({ ...formData, authorize: e.target.checked })}
                  />
                  <span>
                    I authorize Jhamtani and its representative to contact me with updates and notifications via Email, SMS, WhatsApp, and Call. This will override the registry on DND / NDNC. View our <a href="/landingpage/jhamtani-spacebiz/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--copper)", textDecoration: "underline" }}>Privacy Policy</a>.
                  </span>
                </label>
              </div>

              {errors.submit && (
                <span className="enquire-field-error" role="alert">
                  {errors.submit}
                </span>
              )}

              {/* Submit Button */}
              <div className="enquire-submit-row">
                <button
                  type="submit"
                  className="enquire-split-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
        </div>
      </div>
    </div>
  );
}
