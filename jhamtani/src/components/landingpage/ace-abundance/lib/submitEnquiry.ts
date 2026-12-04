export interface EnquiryPayload {
  name: string;
  mobile: string;
  email: string;
  config: string;
  source: string;
}

export interface EnquiryFormFields {
  name: string;
  mobile: string;
  email: string;
  config: string;
  consent: boolean;
}

/**
 * Restricts mobile input to digits only and at most 10 characters.
 */
export function sanitizeMobileInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, 10);
}

/**
 * Normalizes a mobile number (strips non-digits and optional leading 91)
 * and returns per-field validation errors across all enquiry forms.
 */
export function validateEnquiryForm(fields: EnquiryFormFields): {
  errors: Record<string, string>;
  cleanMobile: string;
} {
  const errors: Record<string, string> = {};

  if (!fields.name.trim() || fields.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  let cleanMobile = fields.mobile.replace(/\D/g, "");
  if (cleanMobile.length === 12 && cleanMobile.startsWith("91")) {
    cleanMobile = cleanMobile.slice(2);
  }
  if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number.";
  }

  const emailTrimmed = fields.email.trim();
  if (!emailTrimmed) {
    errors.email = "Please enter your email address.";
  } else if (!emailTrimmed.includes("@")) {
    errors.email = "Email address must include '@'.";
  } else if (
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailTrimmed) ||
    /\.\./.test(emailTrimmed)
  ) {
    errors.email = "Please enter a valid email address (e.g. name@example.com).";
  }

  if (!fields.config) {
    errors.config = "Please choose a configuration.";
  }

  if (!fields.consent) {
    errors.consent = "Please check the consent box so we can contact you.";
  }

  return { errors, cleanMobile };
}

/**
 * Submits a lead enquiry silently in the background to `/api/enquiry`,
 * which forwards the lead to both the MaksoftBox MDocBoxAPI and `enquiry@jhamtani.com`
 * without opening any external mail application.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<boolean> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (err) {
    console.error("Enquiry submission failed:", err);
    return false;
  }
}
