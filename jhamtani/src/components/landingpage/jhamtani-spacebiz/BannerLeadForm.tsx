"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { submitToMdocCrm } from "@/components/landingpage/jhamtani-spacebiz/lib/mdoc";

export default function BannerLeadForm() {
  const [isOpen, setIsOpen] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
    authorized: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Strictly restrict to letters, spaces, hyphens and apostrophes only
    const val = e.target.value.replace(/[^a-zA-Z\s.'-]/g, "");
    setFormData((prev) => ({ ...prev, name: val }));
    if (errorMsg) setErrorMsg("");
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, mobile: val }));
    if (errorMsg) setErrorMsg("");
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, email: e.target.value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    const trimmedName = formData.name.trim();
    if (!trimmedName || !/^[A-Za-z\s.'-]+$/.test(trimmedName) || trimmedName.length < 2) {
      setErrorMsg("Please enter a valid name (letters only, at least 2 characters).");
      return;
    }
    if (!/^\d{10}$/.test(formData.mobile)) {
      setErrorMsg("Please enter a valid 10-digit mobile number (numbers only).");
      return;
    }
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address (e.g. name@example.com).");
      return;
    }
    if (!formData.authorized) {
      setErrorMsg("Please authorize company representatives to contact you to proceed.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const crmResult = await submitToMdocCrm({
        name: trimmedName,
        mobile: formData.mobile,
        email: trimmedEmail,
        message: "Lead from Hero Banner Sales Form",
        spaceType: "Commercial Office",
        utmSource: params?.get("utm_source") || "Website",
        utmMedium: params?.get("utm_medium") || "",
        utmCampaign: params?.get("utm_campaign") || "Hero Banner Docked Form",
        utmTerm: params?.get("utm_term") || "",
        utmContent: params?.get("utm_content") || "",
      });

      if (crmResult.ok) {
        setFormData({
          name: "",
          email: "",
          mobile: "",
          message: "",
          authorized: false,
        });
        window.location.href = "/landingpage/jhamtani-spacebiz/thank-you";
      } else {
        setErrorMsg(crmResult.message || "Submission failed. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="banner-lead-form-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="banner-lead-card">
              <div className="banner-lead-topbar">
                <h3 className="banner-lead-title">Talk to Our Property Sales Team</h3>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="banner-lead-close-btn"
                  aria-label="Close form"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="banner-lead-fields">
                  <div className="banner-lead-input-row">
                    <input
                      type="text"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleNameChange}
                      className="banner-lead-input"
                      required
                    />
                  </div>

                  <div className="banner-lead-input-row">
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleEmailChange}
                      className="banner-lead-input"
                      required
                    />
                  </div>

                  <div className="banner-lead-input-row">
                    <div className="banner-lead-phone-wrap">
                      <span className="banner-lead-prefix">+91</span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Mobile Number"
                        value={formData.mobile}
                        onChange={handleMobileChange}
                        className="banner-lead-input banner-lead-phone-input"
                        required
                      />
                    </div>
                  </div>

                  {errorMsg && <p className="banner-lead-err">{errorMsg}</p>}

                  <label className="banner-lead-consent-label">
                    <input
                      type="checkbox"
                      checked={formData.authorized}
                      onChange={(e) => setFormData((p) => ({ ...p, authorized: e.target.checked }))}
                      className="banner-lead-checkbox"
                    />
                    <span>
                      I authorize company representatives to Call, SMS, Email or WhatsApp me about its products and offers. This consent overrides any registration for DNC/NDNC. Read our <a href="/landingpage/jhamtani-spacebiz/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--copper)", textDecoration: "underline" }}>Privacy Policy</a>.
                    </span>
                  </label>

                  <div className="banner-lead-btn-wrap">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="banner-lead-submit-btn"
                    >
                      {status === "loading" ? "Submitting..." : "Submit"}
                    </button>
                  </div>
                </form>
            </div>
          </motion.div>
        ) : (
          <motion.button
            type="button"
            className="banner-lead-docked-tab"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            aria-label="Enquire Now"
          >
            <span>Book a Private Tour</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
