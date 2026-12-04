"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IMAGES } from "@/components/landingpage/ace-abundance/data/content";
import { sanitizeMobileInput, submitEnquiry, validateEnquiryForm } from "@/components/landingpage/ace-abundance/lib/submitEnquiry";

interface EnquiryFormProps {
  selectedConfig?: string;
}

export default function EnquiryForm({ selectedConfig = "" }: EnquiryFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    config: "",
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (selectedConfig) {
      setFormData((prev) => ({ ...prev, config: selectedConfig }));
    }
  }, [selectedConfig]);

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

    if (Object.keys(newErrors).length > 0) {
      setStatusMessage("Please correct the highlighted fields.");
      return;
    }

    setSubmitting(true);
    await submitEnquiry({
      name: formData.name,
      mobile: cleanMobile,
      email: formData.email,
      config: formData.config,
      source: "Main Consultation Form",
    });
    setSubmitting(false);

    try {
      sessionStorage.setItem(
        "aceAbundanceEnquiry",
        JSON.stringify({ name: formData.name.trim(), config: formData.config })
      );
    } catch {}
    router.push("/landingpage/ace-abundance/thank-you");
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-[#f3ede1]">
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-stretch">
          {/* Section Left Text */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="block text-xs font-medium uppercase tracking-[0.25em] text-[#A0725B] mb-2.5">
                Private Consultation
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#26231f] mb-4">
                Start Your Journey to Pure Abundance.
              </h2>
              <p className="text-[#6f685c] leading-relaxed max-w-sm text-sm sm:text-base">
                Our dedicated luxury relationship advisors are on hand to arrange your private preview of ACE ABUNDANCE. Location: Pune.
              </p>
            </div>

            {/* Visit XO Ace Abundance Details (Aligned flush with bottom of Form) */}
            <div className="mt-10 lg:mt-auto pt-7 border-t border-[#e2d9c8]">
              

              <div className="space-y-2.5 text-sm text-[#6f685c] leading-relaxed">
                <p className="text-xs sm:text-sm leading-relaxed break-words">
                  <strong className="text-[#26231f] font-semibold">Site Address :</strong>{" "}
                  RH/6, Late Bajirao Gyanba Lonkar Path, Jadhav Nagar, Mundhwa, Pune – 411036
                </p>
              </div>

              {/* MahaRERA QR & Registration */}
              <div className="mt-6 flex items-center gap-4">
                <img
                  src={IMAGES.rera}
                  alt="MahaRERA QR Code - PR1260002500852"
                  className="h-20 w-auto object-contain bg-white p-0.5 border border-[#e2d9c8] rounded-md shrink-0 shadow-xs"
                />
                <div className="space-y-1">
                  <p className="text-lg sm:text-xl font-semibold tracking-wide text-[#26231f] leading-tight">
                    PR1260002500852
                  </p>
                  <a
                    href="https://maharera.mahaonline.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs sm:text-sm text-[#6f685c] hover:text-[#a8884f] transition-colors"
                  >
                    https://maharera.mahaonline.gov.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#e2d9c8] rounded-md p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-5 shadow-sm"
            >
              {/* Full Name */}
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-wider text-[#6f685c] font-medium mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-[#e2d9c8] py-2 text-base text-[#26231f] focus:outline-none focus:border-[#a8884f] transition-colors"
                />
                <div className="text-[#b04a33] text-xs min-h-[1.2rem] mt-1">
                  {errors.name}
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label htmlFor="mobile" className="block text-xs uppercase tracking-wider text-[#6f685c] font-medium mb-1">
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  autoComplete="tel"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-[#e2d9c8] py-2 text-base text-[#26231f] focus:outline-none focus:border-[#a8884f] transition-colors"
                />
                <div className="text-[#b04a33] text-xs min-h-[1.2rem] mt-1">
                  {errors.mobile}
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider text-[#6f685c] font-medium mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-[#e2d9c8] py-2 text-base text-[#26231f] focus:outline-none focus:border-[#a8884f] transition-colors"
                />
                <div className="text-[#b04a33] text-xs min-h-[1.2rem] mt-1">
                  {errors.email}
                </div>
              </div>

              {/* Preferred Configuration */}
              <div>
                <label htmlFor="config" className="block text-xs uppercase tracking-wider text-[#6f685c] font-medium mb-1">
                  Preferred Configuration
                </label>
                <select
                  id="config"
                  name="config"
                  value={formData.config}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-[#e2d9c8] py-2 text-base text-[#26231f] focus:outline-none focus:border-[#a8884f] transition-colors cursor-pointer"
                >
                  <option value="">Select</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="4.5 BHK">4.5 BHK</option>
                </select>
                <div className="text-[#b04a33] text-xs min-h-[1.2rem] mt-1">
                  {errors.config}
                </div>
              </div>

              {/* Consent Checkbox */}
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-[#6f685c]">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 accent-[#a8884f] flex-shrink-0 cursor-pointer"
                  />
                  <span>
                    I authorize Jhamtani and its representative to contact me with updates and notifications via Email, SMS, WhatsApp and Call. This will override the registry on DND / NDNC.
                  </span>
                </label>
                <div className="text-[#b04a33] text-xs min-h-[1.2rem] mt-1">
                  {errors.consent}
                </div>
              </div>

              {/* Submit Button */}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group relative w-full inline-flex items-center justify-center gap-3 bg-[#26231f] text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-medium overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                  <span className="relative z-10">
                    {submitting ? "Submitting..." : "Schedule a Private Visit"}
                  </span>
                  <span className="relative z-10 text-sm transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </button>
              </div>

              {/* Response Status */}
              {statusMessage && (
                <div
                  role="status"
                  className="sm:col-span-2 p-4 border border-[#a8884f] rounded-md text-sm text-[#26231f] bg-[#fbf8f2]/60 animate-fadeIn"
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

