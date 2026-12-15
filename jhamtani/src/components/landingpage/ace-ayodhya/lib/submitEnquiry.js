import { submitCmsLandingForm } from "@/services/api";

const ACE_AYODHYA_FORM_ID = "2b662a69-d8a8-4814-a85e-ff44cbc70758";
const ACE_AYODHYA_ACX_ENDPOINT = "https://liteapi.absolutecx.com/api/v1/public/leads";
const ACE_AYODHYA_ACX_CAPTURE_KEY =
  "acx_lc_091fe863_JglHk0gefepSDppIW9pjThU7ySjmjrS3TUw0RCBGgf0";

function readCookie(name) {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match("(?:^|; )" + name + "=([^;]*)");
  return match ? decodeURIComponent(match[1]) : "";
}

async function submitToAbsoluteCx(payload) {
  try {
    const query =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search)
        : new URLSearchParams();

    const body = {
      name: String(payload.name || "").trim(),
      phone: String(payload.phone || "").trim(),
      email: String(payload.email || "").trim(),
      message: String(payload.message || payload.config || payload.sourceDescription || "").trim(),
      website: String(payload.website || ""),
      policyCode: "",
      atk: query.get("atk"),
      utm_source: query.get("utm_source"),
      utm_medium: query.get("utm_medium"),
      utm_campaign: query.get("utm_campaign"),
      utm_content: query.get("utm_content"),
      gclid: query.get("gclid"),
      fbclid: query.get("fbclid"),
      fbp: readCookie("_fbp"),
      fbc: readCookie("_fbc"),
      landingUrl: typeof window !== "undefined" ? window.location.href : "",
      referrer: typeof document !== "undefined" ? document.referrer : "",
    };

    Object.keys(body).forEach((key) => {
      if (!body[key]) delete body[key];
    });

    const res = await fetch(ACE_AYODHYA_ACX_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Capture-Key": ACE_AYODHYA_ACX_CAPTURE_KEY,
      },
      body: JSON.stringify(body),
    });

    const answer = await res.json().catch(() => null);

    if (typeof window !== "undefined" && window.fbq && answer?.data?.eventId) {
      window.fbq("track", "Lead", {}, { eventID: answer.data.eventId });
    }

    if (res.ok) {
      return { ok: true };
    }

    return {
      ok: false,
      error: answer?.message || answer?.error || "Unable to submit enquiry. Please try again.",
    };
  } catch (err) {
    console.error("Ace Ayodhya AbsoluteCX enquiry submission error:", err);
    return { ok: false, error: "Network error. Please try again." };
  }
}

/**
 * Submits an Ace Ayodhya landing page enquiry to both the CMS Form API
 * (`/api/forms/forms/2b662a69-d8a8-4814-a85e-ff44cbc70758/submit`)
 * and AbsoluteCX Lead Capture API (`https://liteapi.absolutecx.com/api/v1/public/leads`).
 */
export async function submitAceAyodhyaEnquiry(payload) {
  const [cmsResult, acxResult] = await Promise.all([
    submitCmsLandingForm({
      formId: ACE_AYODHYA_FORM_ID,
      name: String(payload.name || ""),
      email: String(payload.email || ""),
      phone: String(payload.phone || ""),
      project: "Ace Ayodhya",
      config: String(payload.config || ""),
      message: String(payload.message || payload.config || payload.sourceDescription || ""),
      formSource: String(payload.sourceDescription || "Ace Ayodhya Landing Page"),
    }),
    submitToAbsoluteCx(payload),
  ]);

  if (acxResult.ok) {
    return { ok: true };
  }

  return {
    ok: false,
    error: acxResult.error || cmsResult.error || "Unable to submit enquiry. Please try again.",
  };
}
