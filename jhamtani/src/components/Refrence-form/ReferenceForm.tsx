"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { ENQUIRY_INBOX, sendFormEmail, submitMdocEnquiry } from "@/services/api";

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

const CITY_OPTIONS = ["Pune", "Other"];

const PROJECT_OPTIONS = [
  "ACE Ayodhya",
  "ACE Abundance",
  "ACE Villas",
  "ACE Atmosphere",
  "ACE Aster",
  "Ace Crossroads Thergaon",
  "Jhamtani Bizcore",
  "Jhamtani Elevate",
  "Jhamtani SpaceBiz",
  "Jhamtani Biz One",
  "Gateway To Europe",
  "Vision Ace Commercial Phase I",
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
  "₹4 Cr – ₹6 Cr",
  "₹6 Cr – ₹8 Cr",
  "₹8 Cr – ₹10 Cr",
  "₹10 Cr – ₹12 Cr",
  "₹12 Cr – ₹15 Cr",
];

const FIELD_CLASS =
  "w-full bg-transparent border-0 border-b border-[#CFC0B3] focus:border-[#161514] py-3 text-[15px] sm:text-[16px] text-[#161514] placeholder:text-[#94887E] focus:outline-none transition-colors rounded-none";

const ERROR_BORDER_CLASS = "border-red-600 focus:border-red-600";

const LABEL_CLASS =
  "block font-sans text-[13px] sm:text-[14px] font-medium text-[#2A2623] mb-1";

function validateFieldValue(
  field: keyof ReferralFormData,
  data: ReferralFormData
): string | undefined {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const nameRegex = /^[A-Za-z][A-Za-z\s.'-]{1,59}$/;
  const mobileRegex = /^[6-9]\d{9}$/;

  switch (field) {
    case "referrerName": {
      const val = data.referrerName.trim();
      if (!val) return "Your full name is required.";
      if (!nameRegex.test(val) || val.replace(/[^A-Za-z]/g, "").length < 2) {
        return "Enter a valid full name (letters only, min 2 characters).";
      }
      return undefined;
    }
    case "referrerMobile": {
      if (!data.referrerMobile) return "Your mobile number is required.";
      if (data.referrerMobile.length !== 10) {
        return "Mobile number must be exactly 10 digits.";
      }
      if (!mobileRegex.test(data.referrerMobile)) {
        return "Enter a valid 10-digit Indian mobile number starting with 6-9.";
      }
      return undefined;
    }
    case "customerName": {
      const val = data.customerName.trim();
      if (!val) return "Customer's full name is required.";
      if (!nameRegex.test(val) || val.replace(/[^A-Za-z]/g, "").length < 2) {
        return "Enter a valid customer name (letters only, min 2 characters).";
      }
      return undefined;
    }
    case "customerMobile": {
      if (!data.customerMobile) return "Customer's mobile number is required.";
      if (data.customerMobile.length !== 10) {
        return "Mobile number must be exactly 10 digits.";
      }
      if (!mobileRegex.test(data.customerMobile)) {
        return "Enter a valid 10-digit Indian mobile number starting with 6-9.";
      }
      if (data.referrerMobile && data.customerMobile === data.referrerMobile) {
        return "Customer's mobile number must differ from your mobile number.";
      }
      return undefined;
    }
    case "customerEmail": {
      const val = data.customerEmail.trim();
      if (!val) return "Customer's email address is required.";
      if (val.length > 100 || /\.\./.test(val) || !emailRegex.test(val)) {
        return "Please enter a valid email address (e.g. name@example.com).";
      }
      return undefined;
    }
    case "preferredCity": {
      if (!data.preferredCity.trim()) return "Preferred city is required.";
      return undefined;
    }
    case "preferredLocation": {
      const val = data.preferredLocation.trim();
      if (!val) return "Preferred property location is required.";
      if (val.replace(/[^A-Za-z]/g, "").length < 2) {
        return "Please enter a valid locality or area name.";
      }
      return undefined;
    }
    case "interestedProject": {
      if (!data.interestedProject.trim()) {
        return "Please select an interested project.";
      }
      return undefined;
    }
    case "consent": {
      if (!data.consent) {
        return "Please confirm you have obtained the referred customer's permission.";
      }
      return undefined;
    }
    default:
      return undefined;
  }
}

function SectionTag({ title }: { title: string }) {
  return (
    <div className="pt-1">
      <span className="font-sans text-[11px] sm:text-[12px] font-semibold tracking-[0.2em] uppercase text-[#9A7A5A] whitespace-nowrap">
        {title}
      </span>
    </div>
  );
}

function CustomSelect({
  id,
  value,
  options,
  placeholder,
  hasError,
  onChange,
  onBlur,
}: {
  id: string;
  value: string;
  options: string[];
  placeholder?: string;
  hasError?: boolean;
  onChange: (value: string) => void;
  onBlur?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onBlur]);

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`${FIELD_CLASS} flex items-center justify-between gap-2 text-left cursor-pointer ${!value ? "text-[#94887E]" : "text-[#161514]"
          } ${hasError ? ERROR_BORDER_CLASS : ""}`}
      >
        <span className="truncate">{value || placeholder || "Select"}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#5E544C] shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto bg-white border border-[#DED2C7] shadow-[0_14px_34px_rgba(22,21,20,0.12)] py-1"
        >
          {options.map((option) => {
            const isSelected = option === value;
            return (
              <li key={option}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left font-sans text-[14px] sm:text-[15px] flex items-center justify-between transition-colors cursor-pointer ${isSelected
                    ? "bg-[#FAF5F0] text-[#9A7A5A] font-medium"
                    : "text-[#161514] hover:bg-[#F5EBE1]/60"
                    }`}
                >
                  <span>{option}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#9A7A5A] shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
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
    const nextData = { ...formData, [field]: value };
    setFormData(nextData);

    setErrors((prev) => {
      const next = { ...prev };
      if (next[field]) {
        next[field] = validateFieldValue(field, nextData);
      }
      if (field === "referrerMobile" && next.customerMobile) {
        next.customerMobile = validateFieldValue("customerMobile", nextData);
      }
      return next;
    });

    if (submitError) setSubmitError(null);
  };

  const handleFieldBlur = (field: keyof ReferralFormData) => {
    const err = validateFieldValue(field, formData);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleNameChange = (
    field: "referrerName" | "customerName",
    rawValue: string
  ) => {
    const cleaned = rawValue.replace(/[^A-Za-z\s.'-]/g, "").slice(0, 60);
    handleFieldChange(field, cleaned);
  };

  const handlePhoneChange = (
    field: "referrerMobile" | "customerMobile",
    rawValue: string
  ) => {
    const digits = rawValue.replace(/\D/g, "").slice(0, 10);
    handleFieldChange(field, digits);
  };

  const validate = (): boolean => {
    const fieldsToValidate: (keyof ReferralFormData)[] = [
      "referrerName",
      "referrerMobile",
      "customerName",
      "customerMobile",
      "customerEmail",
      "preferredCity",
      "preferredLocation",
      "interestedProject",
      "consent",
    ];
    const nextErrors: ReferralFormErrors = {};

    for (const field of fieldsToValidate) {
      const err = validateFieldValue(field, formData);
      if (err) nextErrors[field] = err;
    }

    setErrors(nextErrors);

    const firstInvalid = fieldsToValidate.find((f) => nextErrors[f]);
    if (firstInvalid && typeof document !== "undefined") {
      document.getElementById(firstInvalid)?.focus();
    }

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

      const hasMdocProject =
        Boolean(formData.interestedProject) &&
        formData.interestedProject !== "Other / Not Decided Yet";

      const [emailResult, mdocResult] = await Promise.all([
        sendFormEmail({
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
        }),
        hasMdocProject
          ? submitMdocEnquiry({
              project: formData.interestedProject,
              name: formData.customerName.trim(),
              phone: formData.customerMobile,
              email: formData.customerEmail.trim(),
              preferences: formData.preferredConfig || undefined,
              budget: formData.approximateBudget || undefined,
              preferredLocation: formData.preferredLocation.trim(),
              city: formData.preferredCity === "Pune" ? "Pune" : undefined,
              country: "India",
              source: "Referral Program",
              sourceDetail: "Referral",
              sourceDescription: `Referred by ${formData.referrerName.trim()} (${formData.referrerMobile})`,
              message: summary,
            })
          : Promise.resolve<{ success: boolean; error?: string }>({ success: false }),
      ]);

      if (hasMdocProject ? !emailResult.success && !mdocResult.success : !emailResult.success) {
        setSubmitError(
          mdocResult.error ||
            emailResult.error ||
            "Unable to submit referral right now. Please try again."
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
    <section className="w-full py-12 sm:py-16 lg:py-20 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading + Contact */}
          <div className="lg:col-span-5 lg:sticky lg:top-10 lg:self-start flex flex-col gap-8 sm:gap-10 lg:pt-2">
            <div>
              <span className="inline-block font-sans text-xs sm:text-[13px] font-semibold tracking-[0.2em] uppercase text-black">
                Referral Enquiry Form
              </span>

              <h2 className="mt-5 font-serif text-[38px] sm:text-[46px] lg:text-[50px] leading-[1.06] font-normal text-[#161514]">
                Customer referral
                <br />
                form, together.
              </h2>
            </div>
          </div>

          {/* Right Column: Minimal Underline Form Layout */}
          <div className="lg:col-span-7">
            {isSubmitted ? (
              <div className="border border-[#DFCFC1] bg-white/55 p-8 sm:p-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#161514] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#161514]">
                  Thank you for your referral
                </h3>
                <p className="font-sans text-sm text-[#4E4741] max-w-md mx-auto leading-relaxed">
                  We have received your referral details for{" "}
                  <span className="font-semibold text-[#161514]">
                    {formData.customerName}
                  </span>
                  . Our relationship team will connect with them shortly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-7 py-3 bg-[#161514] hover:bg-[#9A7A5A] text-white font-sans text-xs font-medium rounded-full transition-colors cursor-pointer"
                  >
                    Submit Another Referral
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* 01 Referrer's Details */}
                <div className="space-y-4">
                  <SectionTag title="Referrer's Details" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="referrerName" className={LABEL_CLASS}>
                        Your Full Name <span className="text-[#C86E4E]">*</span>
                      </label>
                      <input
                        id="referrerName"
                        type="text"
                        maxLength={60}
                        value={formData.referrerName}
                        onChange={(e) =>
                          handleNameChange("referrerName", e.target.value)
                        }
                        onBlur={() => handleFieldBlur("referrerName")}
                        placeholder="Type your full name"
                        className={`${FIELD_CLASS} ${errors.referrerName ? ERROR_BORDER_CLASS : ""}`}
                        required
                      />
                      {errors.referrerName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.referrerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="referrerMobile" className={LABEL_CLASS}>
                        Your Mobile Number{" "}
                        <span className="text-[#C86E4E]">*</span>
                      </label>
                      <input
                        id="referrerMobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[6-9][0-9]{9}"
                        value={formData.referrerMobile}
                        onChange={(e) =>
                          handlePhoneChange("referrerMobile", e.target.value)
                        }
                        onBlur={() => handleFieldBlur("referrerMobile")}
                        placeholder="Type 10-digit number"
                        className={`${FIELD_CLASS} ${errors.referrerMobile ? ERROR_BORDER_CLASS : ""}`}
                        required
                      />
                      {errors.referrerMobile && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.referrerMobile}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 02 Referred Customer's Contact Details */}
                <div className="space-y-4">
                  <SectionTag title="Referred Customer's Contact Details" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="customerName" className={LABEL_CLASS}>
                        Customer&apos;s Full Name{" "}
                        <span className="text-[#C86E4E]">*</span>
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        maxLength={60}
                        value={formData.customerName}
                        onChange={(e) =>
                          handleNameChange("customerName", e.target.value)
                        }
                        onBlur={() => handleFieldBlur("customerName")}
                        placeholder="Type customer's name"
                        className={`${FIELD_CLASS} ${errors.customerName ? ERROR_BORDER_CLASS : ""}`}
                        required
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="customerMobile" className={LABEL_CLASS}>
                        Customer&apos;s Mobile Number{" "}
                        <span className="text-[#C86E4E]">*</span>
                      </label>
                      <input
                        id="customerMobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[6-9][0-9]{9}"
                        value={formData.customerMobile}
                        onChange={(e) =>
                          handlePhoneChange("customerMobile", e.target.value)
                        }
                        onBlur={() => handleFieldBlur("customerMobile")}
                        placeholder="Type 10-digit number"
                        className={`${FIELD_CLASS} ${errors.customerMobile ? ERROR_BORDER_CLASS : ""}`}
                        required
                      />
                      {errors.customerMobile && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.customerMobile}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="customerEmail" className={LABEL_CLASS}>
                      Customer&apos;s Email Address{" "}
                      <span className="text-[#C86E4E]">*</span>
                    </label>
                    <input
                      id="customerEmail"
                      type="email"
                      maxLength={100}
                      value={formData.customerEmail}
                      onChange={(e) =>
                        handleFieldChange("customerEmail", e.target.value)
                      }
                      onBlur={() => handleFieldBlur("customerEmail")}
                      placeholder="Type customer's email address"
                      className={`${FIELD_CLASS} ${errors.customerEmail ? ERROR_BORDER_CLASS : ""}`}
                      required
                    />
                    {errors.customerEmail && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.customerEmail}
                      </p>
                    )}
                  </div>
                </div>

                {/* 03 Property Requirements */}
                <div className="space-y-4">
                  <SectionTag title="Property Requirements" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="preferredCity" className={LABEL_CLASS}>
                        Preferred City <span className="text-[#C86E4E]">*</span>
                      </label>
                      <CustomSelect
                        id="preferredCity"
                        value={formData.preferredCity}
                        options={CITY_OPTIONS}
                        placeholder="Select city"
                        hasError={Boolean(errors.preferredCity)}
                        onChange={(val) => handleFieldChange("preferredCity", val)}
                        onBlur={() => handleFieldBlur("preferredCity")}
                      />
                      {errors.preferredCity && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.preferredCity}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredLocation"
                        className={LABEL_CLASS}
                      >
                        Preferred Property Location{" "}
                        <span className="text-[#C86E4E]">*</span>
                      </label>
                      <input
                        id="preferredLocation"
                        type="text"
                        maxLength={100}
                        value={formData.preferredLocation}
                        onChange={(e) =>
                          handleFieldChange("preferredLocation", e.target.value)
                        }
                        onBlur={() => handleFieldBlur("preferredLocation")}
                        placeholder="e.g. Thergaon, Ravet, Baner"
                        className={`${FIELD_CLASS} ${errors.preferredLocation ? ERROR_BORDER_CLASS : ""}`}
                        required
                      />
                      {errors.preferredLocation && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.preferredLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="interestedProject" className={LABEL_CLASS}>
                        Interested Project{" "}
                        <span className="text-[#C86E4E]">*</span>
                      </label>
                      <CustomSelect
                        id="interestedProject"
                        value={formData.interestedProject}
                        options={PROJECT_OPTIONS}
                        placeholder="Select a project"
                        hasError={Boolean(errors.interestedProject)}
                        onChange={(val) =>
                          handleFieldChange("interestedProject", val)
                        }
                        onBlur={() => handleFieldBlur("interestedProject")}
                      />
                      {errors.interestedProject && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.interestedProject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="preferredConfig" className={LABEL_CLASS}>
                        Preferred Configuration
                      </label>
                      <CustomSelect
                        id="preferredConfig"
                        value={formData.preferredConfig}
                        options={CONFIG_OPTIONS}
                        placeholder="Select configuration"
                        onChange={(val) => handleFieldChange("preferredConfig", val)}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="approximateBudget" className={LABEL_CLASS}>
                      Approximate Budget
                    </label>
                    <CustomSelect
                      id="approximateBudget"
                      value={formData.approximateBudget}
                      options={BUDGET_OPTIONS}
                      placeholder="Select approximate budget"
                      onChange={(val) =>
                        handleFieldChange("approximateBudget", val)
                      }
                    />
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
                      className={`mt-0.5 w-3.5 h-3.5 rounded-[2px] flex items-center justify-center border transition-colors shrink-0 ${formData.consent
                        ? "bg-[#161514] border-[#161514] text-white"
                        : errors.consent
                          ? "bg-transparent border-red-600"
                          : "bg-transparent border-[#9E9389]"
                        }`}
                    >
                      {formData.consent && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <span className="font-sans text-[13px] sm:text-sm leading-relaxed text-[#4E4741]">
                      I confirm that I have obtained the referred customer&apos;s
                      permission to share their contact details with Jhamtani
                      for a property-related follow-up.{" "}
                      <span className="text-[#C86E4E]">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-xs text-red-600">{errors.consent}</p>
                  )}
                </div>

                {submitError && (
                  <div className="border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                    {submitError}
                  </div>
                )}

                {/* Compact Dark Pill Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 bg-[#161514] hover:bg-[#9A7A5A] disabled:opacity-60 text-white font-sans text-[13px] font-medium px-8 py-3.5 rounded-full transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Customer Referral</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
