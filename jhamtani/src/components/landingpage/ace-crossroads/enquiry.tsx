"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";
import { enquiryOptions, site } from "@/components/landingpage/ace-crossroads/lib/data";
import { RollText } from "./ui";
import Select from "./Select";

type Ctx = { open: (interest?: string) => void };
const EnquiryContext = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; interest?: string }>({ open: false });
  const autoShownRef = useRef(false);

  const open = useCallback((interest?: string) => {
    autoShownRef.current = true;
    setState({ open: true, interest });
  }, []);
  const close = () => setState({ open: false });

  useEffect(() => {
    const onScroll = () => {
      if (autoShownRef.current) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable >= 0.9) {
        autoShownRef.current = true;
        setState((prev) => (prev.open ? prev : { open: true }));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!state.open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [state.open]);

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      {state.open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-fade-in"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Enquiry form"
        >
          <div
            data-lenis-prevent
            className="no-scrollbar relative max-h-[94vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-none border border-white/10 bg-white shadow-2xl animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dark Header Bar matching reference modal */}
            <div className="flex items-start justify-between gap-4 bg-ink px-6 py-5 text-white sm:px-8">
              <div>
                <h3 className="font-serif text-[28px] leading-tight text-white">Let&apos;s Connect.</h3>
                <p className="mt-1 text-[11px] font-medium tracking-[0.16em] text-gold">
                  {site.short} · {site.location}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-none border border-white/25 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>

            {/* White Body with identical website fields & validation */}
            <div className="px-6 py-6 sm:px-8 sm:py-7">
              <EnquiryForm defaultInterest={state.interest} compact onSuccess={close} />
            </div>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}

export function EnquiryForm({
  defaultInterest,
  compact = false,
  onSuccess,
}: {
  defaultInterest?: string;
  compact?: boolean;
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const uid = useId();

  const clearError = (key: string) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const field =
    "w-full rounded-none border border-zinc-200 bg-[#faf9f7] px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-zinc-400 focus:border-copper";
  const labelCls = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted";

  const interestOptions =
    defaultInterest && !enquiryOptions.interestedIn.includes(defaultInterest)
      ? [defaultInterest, ...enquiryOptions.interestedIn]
      : enquiryOptions.interestedIn;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanName = (data.name || "").trim();
    const cleanEmail = (data.email || "").trim();

    const errs: Record<string, string> = {};
    if (!cleanName || cleanName.replace(/[^a-zA-Z]/g, "").length < 2 || !/^[a-zA-Z\s.'-]{2,}$/.test(cleanName)) {
      errs.name = "Please enter a valid full name";
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      errs.phone = "Enter a valid 10 digit Indian mobile number";
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errs.email = "Enter a valid email address";
    }
    if (!data.interest) {
      errs.interest = "Please select an option";
    }
    if (!data.consent) {
      errs.consent = "Please accept to continue";
    }

    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    setServerError("");
    try {
      const sp = new URLSearchParams(window.location.search);
      const utmKeys = [
        "utm_source",
        "utm_campaign",
        "utm_id",
        "utm_ad_id",
        "utm_adset_id",
        "utm_medium",
        "utm_content",
        "utm_term",
        "utm_country",
        "utm_state",
        "utm_city",
        "utm_pincode",
        "utm_adgroup",
        "utm_project_id",
        "utm_device",
        "utm_device_model",
        "utm_extension_id",
      ];
      const utm: Record<string, string> = {};
      utmKeys.forEach((k) => {
        const val = sp.get(k);
        if (val) utm[k] = val;
      });

      const res = await fetch("/api/ace-crossroads-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          pageUrl: window.location.href,
          utm,
        }),
      });
      if (res.ok) {
        onSuccess?.();
        router.push("/landingpage/ace-crossroads/thank-you");
        return;
      }
      const payload = (await res.json().catch(() => null)) as { error?: string } | null;
      setServerError(payload?.error || "");
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center rounded-none border border-copper/20 bg-[#faf9f7] p-8 text-center animate-pop-in">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-copper text-white shadow-[0_0_20px_rgba(160,114,91,0.45)]">
          <Check size={26} strokeWidth={2.5} />
        </span>
        <h4 className="mt-4 font-serif text-3xl text-copper">Thank you.</h4>
        <p className="mt-2 text-sm font-light text-muted">
          Your enquiry has been received. Our team will share the cost sheet and project details shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-5 md:grid-cols-2"}>
        <Field error={errors.name}>
          <label htmlFor={`${uid}-name`} className={labelCls}>
            Full Name <span className="text-copper">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            placeholder="Enter your name"
            className={field}
            autoComplete="name"
            onChange={() => clearError("name")}
          />
        </Field>

        <Field error={errors.phone}>
          <label htmlFor={`${uid}-phone`} className={labelCls}>
            Mobile Number <span className="text-copper">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength={10}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
              clearError("phone");
            }}
            placeholder="10 digit mobile number"
            className={field}
            autoComplete="tel"
          />
        </Field>

        <Field error={errors.email}>
          <label htmlFor={`${uid}-email`} className={labelCls}>
            Email Address <span className="text-copper">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            placeholder="Enter your email address"
            className={field}
            autoComplete="email"
            onChange={() => clearError("email")}
          />
        </Field>

        <Field error={errors.interest}>
          <span className={labelCls}>
            Interested In <span className="text-copper">*</span>
          </span>
          <Select
            name="interest"
            variant="box"
            placeholder="Select space type"
            defaultValue={defaultInterest ?? ""}
            options={interestOptions}
            onValueChange={() => clearError("interest")}
          />
        </Field>

      </div>

      <Field error={errors.consent}>
        <label className="flex cursor-pointer items-start justify-center gap-2.5 pt-1 text-xs font-light text-muted">
          <input
            type="checkbox"
            name="consent"
            onChange={() => clearError("consent")}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#a0725b]"
          />
          <span>
            I authorize company representatives to Call, SMS, Email or WhatsApp me about its products and offers. This
            consent overrides any registration for DNC/NDNC. Read our{" "}
            <Link
              href="/landingpage/ace-crossroads/privacy-policy"
              onClick={(e) => e.stopPropagation()}
              className="text-copper underline underline-offset-2 transition-colors hover:text-ink"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
      </Field>

      <div className="pt-1 text-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-none border border-copper bg-copper px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-copper hover:shadow-[0_14px_30px_-10px_rgba(160,114,91,0.4)] disabled:opacity-60 ${
            compact ? "w-full" : "min-w-[220px]"
          }`}
        >
          {status === "sending" ? <Loader2 className="animate-spin" size={18} /> : <RollText text="Submit" />}
        </button>
      </div>

      {status === "error" && (
        <p className="text-center text-sm text-[#b30e14]">
          {serverError || "Something went wrong. Please try again or email us directly."}
        </p>
      )}
    </form>
  );
}

function Field({ children, error }: { children: ReactNode; error?: string }) {
  return (
    <div>
      {children}
      {error && <p className="mt-1 pl-1 text-xs text-[#d4554f]">{error}</p>}
    </div>
  );
}
