"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { ENQUIRY_INBOX, sendFormEmail } from "@/services/api";

interface ReferralFormData {
  referrerName: string;
  referrerMobile: string;
  customerName: string;
  customerMobile: string;
  customerEmail: string;
  preferredCity: string;
  preferredLocation: string;
  interestedProject: string;
  preferredConfig: string;
  approximateBudget: string;
  consent: boolean;
}

type ReferralFormErrors = Partial<Record<keyof ReferralFormData, string>>;

const INITIAL_FORM_DATA: ReferralFormData = {
  referrerName: "",
  referrerMobile: "",
  customerName: "",
  customerMobile: "",
  customerEmail: "",
  preferredCity: "Pune",
  preferredLocation: "",
  interestedProject: "",
  preferredConfig: "",
  approximateBudget: "",
  consent: false,
};

const CITY_OPTIONS = ["Pune", "Mumbai", "Thane", "Nashik", "Nagpur", "Other"];

const PROJECT_OPTIONS = [
  "ACE Ayodhya",
  "ACE Abundance",
  "ACE Villas",
  "ACE Atmosphere",
  "ACE Aster",
  "Jhamtani Bizcore",
  "Jhamtani Elevate",
  "Jhamtani SpaceBiz",
  "Jhamtani Biz One",
  "Other / Not Decided Yet",
];

const CONFIG_OPTIONS = [
  "1 BHK",
  "2 BHK",
  "2.5 BHK",
  "3 BHK",
  "3.5 BHK",
  "4 BHK",
  "4.5 BHK",
  "Villa",
  "Studio",
  "Office",
  "Shop / Retail",
];

const BUDGET_OPTIONS = [
  "Below ₹75 Lacs",
  "₹75 Lacs – ₹1 Cr",
  "₹1 Cr – ₹1.5 Cr",
  "₹1.5 Cr – ₹2.5 Cr",
  "₹2.5 Cr – ₹4 Cr",
  "₹4 Cr+",
];

const FIELD_CLASS =
  "w-full bg-white border border-zinc-200/90 px-3.5 py-2.5 text-[13px] sm:text-sm text-[#14171C] placeholder:text-zinc-400 focus:outline-none focus:border-[#1C211D] transition-colors rounded-[3px]";

const LABEL_CLASS =
  "block font-sans text-[11px] font-medium text-[#1C211D] mb-1.5";

function FormSectionTag({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 pt-1">
      <span className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-[#9A7A5A] whitespace-nowrap">
        {number} &middot; {title}
      </span>
      <div className="flex-1 h-px bg-zinc-200/80" />
    </div>
  );
}

export default function ReferenceForm() {
  const [formData, setFormData] = useState<ReferralFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<ReferralFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFieldChange = (
    field: keyof ReferralFormData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handlePhoneChange = (
    field: "referrerMobile" | "customerMobile",
    rawValue: string
  ) => {
    const digits = rawValue.replace(/\D/g, "").slice(0, 10);
    handleFieldChange(field, digits);
  };

  const validate = (): boolean => {
    const nextErrors: ReferralFormErrors = {};

    if (!formData.referrerName.trim()) {
      nextErrors.referrerName = "Your full name is required.";
    } else if (formData.referrerName.trim().length < 2) {
      nextErrors.referrerName = "Please enter at least 2 characters.";
    }

    if (!formData.referrerMobile) {
      nextErrors.referrerMobile = "Your mobile number is required.";
    } else if (formData.referrerMobile.length !== 10) {
      nextErrors.referrerMobile = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.customerName.trim()) {
      nextErrors.customerName = "Customer's full name is required.";
    } else if (formData.customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter at least 2 characters.";
    }

    if (!formData.customerMobile) {
      nextErrors.customerMobile = "Customer's mobile number is required.";
    } else if (formData.customerMobile.length !== 10) {
      nextErrors.customerMobile = "Please enter a valid 10-digit mobile number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.customerEmail.trim()) {
      nextErrors.customerEmail = "Customer's email address is required.";
    } else if (!emailRegex.test(formData.customerEmail.trim())) {
      nextErrors.customerEmail = "Please enter a valid email address.";
    }

    if (!formData.preferredCity.trim()) {
      nextErrors.preferredCity = "Preferred city is required.";
    }

    if (!formData.preferredLocation.trim()) {
      nextErrors.preferredLocation = "Preferred property location is required.";
    }

    if (!formData.interestedProject.trim()) {
      nextErrors.interestedProject = "Please select an interested project.";
    }

    if (!formData.consent) {
      nextErrors.consent =
        "Please confirm you have obtained the referred customer's permission.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const summary = [
        `Referrer: ${formData.referrerName.trim()} (${formData.referrerMobile})`,
        `Preferred City: ${formData.preferredCity}`,
        `Preferred Location: ${formData.preferredLocation.trim()}`,
        formData.preferredConfig ? `Configuration: ${formData.preferredConfig}` : null,
        formData.approximateBudget ? `Budget: ${formData.approximateBudget}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const result = await sendFormEmail({
        to: ENQUIRY_INBOX,
        formName: "Customer Referral Form",
        subject: `Customer Referral: ${formData.customerName.trim()} (Referred by ${formData.referrerName.trim()})`,
        name: formData.customerName.trim(),
        phone: formData.customerMobile,
        email: formData.customerEmail.trim(),
        project: formData.interestedProject,
        message: summary,
        referrerName: formData.referrerName.trim(),
        referrerMobile: formData.referrerMobile,
        referredCustomerName: formData.customerName.trim(),
        referredCustomerMobile: formData.customerMobile,
        referredCustomerEmail: formData.customerEmail.trim(),
        preferredCity: formData.preferredCity,
        preferredPropertyLocation: formData.preferredLocation.trim(),
        interestedProject: formData.interestedProject,
        preferredConfiguration: formData.preferredConfig || "Not specified",
        approximateBudget: formData.approximateBudget || "Not specified",
        permissionConfirmed: "Yes",
      });

      if (!result.success) {
        setSubmitError(
          result.error || "Unable to submit referral right now. Please try again."
        );
        return;
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError("Something went wrong while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  return (
    <section
      id="referral-form"
      className="w-full bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-6xl mx-auto w-full px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-stretch">
          {/* Left Column: Editorial Intro + Visual Feature Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7">
            <div>
              <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.12] font-normal text-[#14171C]">
                Share a Connection.
                <br />
                Help Find Their Space
              </h2>
              <p className="mt-4 font-sans text-[13px] sm:text-[14px] leading-relaxed text-zinc-500">
                Are you an existing Jhamtani customer? Refer a friend, family
                member, or colleague exploring a home or real estate investment
                through the form alongside.
              </p>
            </div>

            {/* Framed Image Card with Overlays */}
            <div className="relative w-full aspect-[4/4.6] min-h-[360px] overflow-hidden bg-zinc-900">
              <Image
                src="/assets/permission/hamesh-aapke-saath-1.webp"
                alt="Jhamtani Customer Referral Programme"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/75" />

              {/* Top Overlay Heading */}
              <div className="relative z-10 p-6 sm:p-7">
                <h2 className="font-serif text-[24px] sm:text-[28px] leading-[1.18] font-normal text-white">
                  Trusted Legacy
                  <br />
                  Crafting Skylines
                </h2>
              </div>

              {/* Bottom Overlay Caption */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-7">
                <p className="font-sans text-[12px] sm:text-[13px] leading-relaxed text-white/90 max-w-xs">
                  Our promise is built on trust, thoughtful architecture, and
                  long-term relationships with every Jhamtani homeowner.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Light Grey Form Panel */}
          <div className="lg:col-span-7 bg-[#F7F7F7] p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            {isSubmitted ? (
              <div className="bg-white border border-zinc-200/80 p-8 sm:p-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#1C211D] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#14171C]">
                  Thank you for your referral
                </h3>
                <p className="font-sans text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
                  We have received your referral details for{" "}
                  <span className="font-semibold text-[#14171C]">
                    {formData.customerName}
                  </span>
                  . Our relationship team will connect with them shortly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center bg-[#1C211D] hover:bg-[#9A7A5A] text-white font-sans text-xs font-medium px-7 py-3 rounded-full transition-colors cursor-pointer"
                  >
                    Submit Another Referral
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* 01 Referrer's Details */}
                <div className="space-y-3.5">
                  <FormSectionTag number="01" title="Referrer's Details" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="referrerName" className={LABEL_CLASS}>
                        Your Full Name *
                      </label>
                      <input
                        id="referrerName"
                        type="text"
                        value={formData.referrerName}
                        onChange={(e) =>
                          handleFieldChange("referrerName", e.target.value)
                        }
                        placeholder="Enter your full name"
                        className={FIELD_CLASS}
                        required
                      />
                      {errors.referrerName && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {errors.referrerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="referrerMobile" className={LABEL_CLASS}>
                        Your Mobile Number *
                      </label>
                      <input
                        id="referrerMobile"
                        type="tel"
                        inputMode="numeric"
                        value={formData.referrerMobile}
                        onChange={(e) =>
                          handlePhoneChange("referrerMobile", e.target.value)
                        }
                        placeholder="10-digit mobile number"
                        className={FIELD_CLASS}
                        required
                      />
                      {errors.referrerMobile && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {errors.referrerMobile}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 02 Referred Customer's Contact Details */}
                <div className="space-y-3.5">
                  <FormSectionTag
                    number="02"
                    title="Referred Customer's Contact Details"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="customerName" className={LABEL_CLASS}>
                        Customer&apos;s Full Name *
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        value={formData.customerName}
                        onChange={(e) =>
                          handleFieldChange("customerName", e.target.value)
                        }
                        placeholder="Enter customer's full name"
                        className={FIELD_CLASS}
                        required
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="customerMobile" className={LABEL_CLASS}>
                        Customer&apos;s Mobile Number *
                      </label>
                      <input
                        id="customerMobile"
                        type="tel"
                        inputMode="numeric"
                        value={formData.customerMobile}
                        onChange={(e) =>
                          handlePhoneChange("customerMobile", e.target.value)
                        }
                        placeholder="10-digit mobile number"
                        className={FIELD_CLASS}
                        required
                      />
                      {errors.customerMobile && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {errors.customerMobile}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="customerEmail" className={LABEL_CLASS}>
                      Customer&apos;s Email Address *
                    </label>
                    <input
                      id="customerEmail"
                      type="email"
                      value={formData.customerEmail}
                      onChange={(e) =>
                        handleFieldChange("customerEmail", e.target.value)
                      }
                      placeholder="customer@example.com"
                      className={FIELD_CLASS}
                      required
                    />
                    {errors.customerEmail && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {errors.customerEmail}
                      </p>
                    )}
                  </div>
                </div>

                {/* 03 Property Requirements */}
                <div className="space-y-3.5">
                  <FormSectionTag number="03" title="Property Requirements" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="preferredCity" className={LABEL_CLASS}>
                        Preferred City *
                      </label>
                      <div className="relative">
                        <select
                          id="preferredCity"
                          value={formData.preferredCity}
                          onChange={(e) =>
                            handleFieldChange("preferredCity", e.target.value)
                          }
                          className={`${FIELD_CLASS} appearance-none pr-9 cursor-pointer`}
                          required
                        >
                          {CITY_OPTIONS.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      {errors.preferredCity && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {errors.preferredCity}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="preferredLocation" className={LABEL_CLASS}>
                        Preferred Property Location *
                      </label>
                      <input
                        id="preferredLocation"
                        type="text"
                        value={formData.preferredLocation}
                        onChange={(e) =>
                          handleFieldChange("preferredLocation", e.target.value)
                        }
                        placeholder="e.g. Thergaon, Ravet, Baner"
                        className={FIELD_CLASS}
                        required
                      />
                      {errors.preferredLocation && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {errors.preferredLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="interestedProject" className={LABEL_CLASS}>
                        Interested Project *
                      </label>
                      <div className="relative">
                        <select
                          id="interestedProject"
                          value={formData.interestedProject}
                          onChange={(e) =>
                            handleFieldChange("interestedProject", e.target.value)
                          }
                          className={`${FIELD_CLASS} appearance-none pr-9 cursor-pointer ${
                            !formData.interestedProject ? "text-zinc-400" : ""
                          }`}
                          required
                        >
                          <option value="">Select a project</option>
                          {PROJECT_OPTIONS.map((project) => (
                            <option
                              key={project}
                              value={project}
                              className="text-[#14171C]"
                            >
                              {project}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      {errors.interestedProject && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {errors.interestedProject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="preferredConfig" className={LABEL_CLASS}>
                        Preferred Configuration
                      </label>
                      <div className="relative">
                        <select
                          id="preferredConfig"
                          value={formData.preferredConfig}
                          onChange={(e) =>
                            handleFieldChange("preferredConfig", e.target.value)
                          }
                          className={`${FIELD_CLASS} appearance-none pr-9 cursor-pointer ${
                            !formData.preferredConfig ? "text-zinc-400" : ""
                          }`}
                        >
                          <option value="">Select configuration</option>
                          {CONFIG_OPTIONS.map((config) => (
                            <option
                              key={config}
                              value={config}
                              className="text-[#14171C]"
                            >
                              {config}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="approximateBudget" className={LABEL_CLASS}>
                      Approximate Budget
                    </label>
                    <div className="relative">
                      <select
                        id="approximateBudget"
                        value={formData.approximateBudget}
                        onChange={(e) =>
                          handleFieldChange("approximateBudget", e.target.value)
                        }
                        className={`${FIELD_CLASS} appearance-none pr-9 cursor-pointer ${
                          !formData.approximateBudget ? "text-zinc-400" : ""
                        }`}
                      >
                        <option value="">Select approximate budget</option>
                        {BUDGET_OPTIONS.map((budget) => (
                          <option
                            key={budget}
                            value={budget}
                            className="text-[#14171C]"
                          >
                            {budget}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Permission Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) =>
                        handleFieldChange("consent", e.target.checked)
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-4 h-4 rounded-[2px] flex items-center justify-center border transition-colors shrink-0 ${
                        formData.consent
                          ? "bg-[#1C211D] border-[#1C211D] text-white"
                          : "bg-white border-zinc-300"
                      }`}
                    >
                      {formData.consent && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className="font-sans text-[11px] sm:text-xs leading-relaxed text-zinc-600">
                      I confirm that I have obtained the referred customer&apos;s
                      permission to share their contact details with Jhamtani
                      for a property-related follow-up. *
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-[11px] text-red-600">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div className="border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 rounded-[3px]">
                    {submitError}
                  </div>
                )}

                {/* Full-Width Rounded Pill Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1C211D] hover:bg-[#9A7A5A] disabled:opacity-60 text-white font-sans text-xs sm:text-[13px] font-medium py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
