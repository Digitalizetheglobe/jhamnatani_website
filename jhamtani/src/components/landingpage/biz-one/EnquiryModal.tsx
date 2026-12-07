"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { submitEnquiry } from "@/components/landingpage/biz-one/lib/submitEnquiry";
import { CloseIcon } from "./Icons";

export interface EnquiryContext {
  title?: string;
  preference?: string;
  message?: string;
}

interface EnquiryModalProps {
  open: boolean;
  context: EnquiryContext | null;
  onClose: () => void;
}

export default function EnquiryModal({ context, onClose }: Omit<EnquiryModalProps, "open">) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (formData.phone.length !== 10) {
      setError("Mobile number must be exactly 10 digits.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email ID.");
      return;
    }
    setError(null);
    setSubmitting(true);

    const result = await submitEnquiry({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      formSource: `Enquiry Modal - ${context?.title || "Let's Connect."}`,
      remark: context?.message || context?.title || "Enquiry Modal Submission",
    });

    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || "Unable to submit enquiry. Please try again.");
      return;
    }

    onClose();
    router.push("/landingpage/biz-one/thank-you");
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[120] bg-[#111622]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl bg-[#fff] border border-[#191F26]/15 shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Accent Header */}
        <div className="bg-[#191F26] text-white px-6 sm:px-8 py-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-light leading-tight text-white">
              {context?.title || "Let's Connect."}
            </h3>
            <span className="block font-mono text-[11px] tracking-[0.16em] text-[#C5A880] mt-1.5">
              Jhamtani BIZONE &middot; Kokane Chowk
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="w-9 h-9 rounded-full border border-white/20 hover:border-[#C5A880] text-white/80 hover:text-[#C5A880] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="modal-name"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#4E555E] mb-1"
              >
                Name *
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                placeholder="Enter your name"
                className="w-full rounded-xl bg-white border border-[#191F26]/15 focus:border-[#A0725B] px-3.5 py-3 text-sm text-[#191F26] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#4E555E] mb-1"
              >
                Mobile Number *
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                inputMode="numeric"
                maxLength={10}
                value={formData.phone}
                onChange={(e) => {
                  const d = e.target.value.replace(/\D/g, "");
                  if (d.length <= 10) setFormData((p) => ({ ...p, phone: d }));
                }}
                placeholder="Enter 10-digit mobile number"
                className="w-full rounded-xl bg-white border border-[#191F26]/15 focus:border-[#A0725B] px-3.5 py-3 text-sm text-[#191F26] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-email"
                className="block font-mono text-[10px] uppercase tracking-wider text-[#4E555E] mb-1"
              >
                Email ID *
              </label>
              <input
                id="modal-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                placeholder="Enter your email ID"
                className="w-full rounded-xl bg-white border border-[#191F26]/15 focus:border-[#A0725B] px-3.5 py-3 text-sm text-[#191F26] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 py-3.5 rounded-full bg-[#191F26] hover:bg-[#252D37] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors disabled:opacity-60 cursor-pointer shadow-md"
            >
              {submitting ? "Submitting..." : "Submit Inquiry"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
