"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { sanitizeMobileInput, submitEnquiry, validateEnquiryForm } from "@/components/landingpage/ace-abundance/lib/submitEnquiry";

export default function WhatsAppButton() {
  const router = useRouter();
  const [showFloating, setShowFloating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const hasAutoOpenedRef = useRef(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    config: "",
    consent: false,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("top");
      const pastBanner = hero
        ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.65
        : window.scrollY > 350;
      setShowFloating(pastBanner);

      // Auto-open popup once after scrolling 90% of the landing page
      if (!hasAutoOpenedRef.current) {
        const docHeight = document.documentElement.scrollHeight;
        const scrolledRatio =
          docHeight > 0 ? (window.scrollY + window.innerHeight) / docHeight : 0;
        if (scrolledRatio >= 0.9) {
          hasAutoOpenedRef.current = true;
          setFormData((prev) => ({ ...prev, config: "", consent: false }));
          setSubmitted(false);
          setErrors({});
          setModalOpen(true);
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModalOpen(false);
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [modalOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openModal = () => {
    setFormData((prev) => ({ ...prev, config: "", consent: false }));
    setSubmitted(false);
    setErrors({});
    setModalOpen(true);
  };

  // Allow Header / Navbar buttons to open this same Enquiry Modal
  useEffect(() => {
    const handleOpenEvent = () => openModal();
    window.addEventListener("open-enquiry-modal", handleOpenEvent);
    return () => window.removeEventListener("open-enquiry-modal", handleOpenEvent);
  }, []);

  const closeModal = () => {
    setModalOpen(false);
    setSubmitted(false);
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const nextValue =
      type === "checkbox"
        ? checked
        : name === "mobile"
        ? sanitizeMobileInput(value)
        : value;
    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { errors: newErrors, cleanMobile } = validateEnquiryForm(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    await submitEnquiry({
      name: formData.name,
      mobile: cleanMobile,
      email: formData.email,
      config: formData.config,
      source: "Floating Side Enquire Button",
    });
    setSubmitting(false);
    setModalOpen(false);
    document.body.style.overflow = "";

    try {
      sessionStorage.setItem(
        "aceAbundanceEnquiry",
        JSON.stringify({ name: formData.name.trim(), config: formData.config })
      );
    } catch {}
    router.push("/landingpage/ace-abundance/thank-you");
  };

  return (
    <>
      {/* Right Side Edge: Vertical "ENQUIRE NOW" Tab (Matching Reference Screenshot) */}
      <button
        type="button"
        onClick={openModal}
        aria-label="Enquire Now"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-white hover:bg-[#26231f] text-[#26231f] hover:text-white border border-r-0 border-[#e2d9c8] hover:border-[#a8884f] rounded-l-md px-2.5 py-4 shadow-[-4px_4px_24px_rgba(0,0,0,0.16)] transition-all duration-300 cursor-pointer flex items-center justify-center group"
      >
        <span className="[writing-mode:vertical-rl] rotate-180 inline-flex items-center gap-2 text-[0.68rem] sm:text-xs font-semibold tracking-[0.22em] uppercase">
          <svg
            className="w-3.5 h-3.5 rotate-90 text-[#a8884f] group-hover:text-[#ecd9ae] transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
          </svg>
          <span>Enquire Now</span>
        </span>
      </button>

      {/* Right Side Bottom: Floating Scroll-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed right-4 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#26231f] text-white border border-[#a8884f]/60 hover:bg-[#a8884f] hover:border-[#a8884f] flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
          showFloating
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        style={{
          bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
        }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Enquiry Modal */}
      {mounted &&
        modalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto"
            onClick={closeModal}
          >
            <div
              className="relative w-full max-w-2xl bg-gradient-to-b from-[#181d27] via-[#12161f] to-[#0c0f16] text-white rounded-md border border-white/20 p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(197,168,128,0.15)] my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:rotate-90 duration-300"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="mb-7 pr-10">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c5a880] mb-1.5">
                  EXCLUSIVE ENQUIRY
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                  Schedule Your Private Visit
                </h3>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#c5a880]/20 border-2 border-[#c5a880] text-[#c5a880] flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-white mb-2">
                    Enquiry Received
                  </h4>
                  <p className="text-white/80 max-w-md mx-auto text-sm sm:text-base leading-relaxed mb-6">
                    Thank you, <strong>{formData.name}</strong>. Our luxury property advisor will contact you shortly regarding <strong>{formData.config}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-10 py-3.5 rounded-full bg-[#c5a880] hover:bg-[#d6ba94] text-[#12161f] text-xs font-semibold tracking-[0.2em] uppercase transition-all cursor-pointer"
                  >
                    DONE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        NAME
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white placeholder-white/40 text-sm sm:text-base transition-all outline-none"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        MOBILE NUMBER
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        placeholder="10-Digit Mobile Number"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white placeholder-white/40 text-sm sm:text-base transition-all outline-none"
                      />
                      {errors.mobile && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.mobile}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        EMAIL
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white placeholder-white/40 text-sm sm:text-base transition-all outline-none"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#c5a880] mb-2 font-semibold">
                        PREFERRED CONFIGURATION
                      </label>
                      <div className="relative">
                        <select
                          name="config"
                          value={formData.config}
                          onChange={handleChange}
                          className="w-full bg-[#1b202c] border border-white/20 hover:border-white/35 focus:border-[#c5a880] focus:ring-2 focus:ring-[#c5a880]/25 rounded-md px-4 py-3.5 text-white text-sm sm:text-base transition-all outline-none appearance-none cursor-pointer"
                        >
                          <option value="">Select Configuration</option>
                          <option value="3 BHK">3 BHK</option>
                          <option value="4 BHK">4 BHK</option>
                          <option value="4.5 BHK">4.5 BHK</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#c5a880]">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      {errors.config && (
                        <p className="text-red-400 text-xs mt-1.5">{errors.config}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-1">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 rounded border-white/30 bg-[#1b202c] text-[#c5a880] focus:ring-0 cursor-pointer accent-[#c5a880]"
                      />
                      <span className="text-[0.78rem] text-white/70 group-hover:text-white/90 leading-relaxed select-none transition-colors">
                        I authorize Jhamtani and its representative to contact me with updates and notifications via Email, SMS, WhatsApp, and Call. This will override the registry on DND / NDNC.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-red-400 text-xs mt-1.5">{errors.consent}</p>
                    )}
                  </div>

                  <div className="pt-4 flex justify-center">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-16 py-4 rounded-full bg-gradient-to-r from-[#1c2230] via-[#242c3d] to-[#1c2230] border-2 border-[#c5a880] hover:border-white text-[#f6f2e8] hover:text-white text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(197,168,128,0.25)] hover:shadow-[0_0_35px_rgba(197,168,128,0.55)] active:scale-[0.98] cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? "SUBMITTING..." : "SUBMIT"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
