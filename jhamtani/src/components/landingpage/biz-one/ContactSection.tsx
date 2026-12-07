"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import { submitEnquiry } from "@/components/landingpage/biz-one/lib/submitEnquiry";

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export default function ContactSection() {
  const router = useRouter();
  const contact = BIZONE_DATA.contactSection;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    let valid = true;

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
      valid = false;
    }
    if (formData.phone.length !== 10) {
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email ID.";
      valid = false;
    }

    setErrors(nextErrors);
    if (!valid) return;

    setSubmitError(null);
    setSubmitting(true);

    const result = await submitEnquiry({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      formSource: "Contact Section - Book a Site Visit",
      remark: "Contact Section Enquiry - Book a Site Visit",
    });

    setSubmitting(false);
    if (!result.ok) {
      setSubmitError(result.error || "Unable to submit enquiry. Please try again.");
      return;
    }

    setFormData({
      name: "",
      phone: "",
      email: "",
    });
    setErrors({});
    router.push("/landingpage/biz-one/thank-you");
  };

  return (
    <section
      id="contact"
      className="bg-white text-[#191F26] py-16 lg:py-20 border-t border-[#191F26]/12"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Simple Header */}
        <div className="text-center mb-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A0725B] mb-2">
            Enquire Now
          </p>
          <h2 className="font-serif font-light text-3xl sm:text-5xl text-[#191F26]">
            Book a Site visit
          </h2>
          <p className="mt-3 text-sm text-[#4E555E] leading-relaxed max-w-xl mx-auto">
            {contact.description}
          </p>
        </div>

        {/* Clean Minimal 3-Field Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-[#191F26]/12 p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#4E555E] mb-1.5"
              >
                Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                name="name"
                value={formData.name}
                onChange={handleFieldChange}
                placeholder="Enter your name"
                className={`w-full border px-3.5 py-2.5 text-sm text-[#191F26] bg-[#FAF8F5] focus:bg-white focus:outline-none transition-colors ${
                  errors.name
                    ? "border-red-500"
                    : "border-[#191F26]/15 focus:border-[#A0725B]"
                }`}
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#4E555E] mb-1.5"
              >
                Mobile Number *
              </label>
              <input
                id="contact-phone"
                type="tel"
                required
                inputMode="numeric"
                maxLength={10}
                name="phone"
                value={formData.phone}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "");
                  if (digits.length <= 10) {
                    setFormData((prev) => ({ ...prev, phone: digits }));
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }
                }}
                placeholder="10-digit mobile number"
                className={`w-full border px-3.5 py-2.5 text-sm text-[#191F26] bg-[#FAF8F5] focus:bg-white focus:outline-none transition-colors ${
                  errors.phone
                    ? "border-red-500"
                    : "border-[#191F26]/15 focus:border-[#A0725B]"
                }`}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#4E555E] mb-1.5"
              >
                Email ID *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleFieldChange}
                placeholder="Enter your email ID"
                className={`w-full border px-3.5 py-2.5 text-sm text-[#191F26] bg-[#FAF8F5] focus:bg-white focus:outline-none transition-colors ${
                  errors.email
                    ? "border-red-500"
                    : "border-[#191F26]/15 focus:border-[#A0725B]"
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>
          </div>

          {submitError && (
            <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 text-center font-medium">
              {submitError}
            </div>
          )}

          <div className="pt-1 text-center">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-10 py-3.5 bg-[#191F26] hover:bg-[#A0725B] text-white font-mono text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Submitting..." : "Submit Inquiry"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
