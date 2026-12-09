import { submitCmsLandingForm } from "@/services/api";

const ACE_AYODHYA_FORM_ID = "2b662a69-d8a8-4814-a85e-ff44cbc70758";

const UTM_QUERY_TO_FIELD = {
  utm_source: "UtmCampaignSource",
  utm_campaign: "UtmCampaignName",
  utm_id: "UtmCampaignId",
  utm_ad_id: "UtmCampaignAdId",
  utm_adset_id: "UtmCampaignAdsetId",
  utm_medium: "UtmCampaignMedium",
  utm_content: "UtmCampaignContent",
  utm_term: "UtmCampaignTerm",
  utm_country: "UtmCampaignCountry",
  utm_state: "UtmCampaignState",
  utm_city: "UtmCampaignCity",
  utm_pincode: "UtmCampaignPincode",
  utm_adgroup: "UtmAdGroup",
  utm_project_id: "UtmProjectId",
  utm_device: "UtmDevice",
  utm_device_model: "UtmDeviceModel",
  utm_extension_id: "UtmExtensionId",
};

function readUtmParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const utm = {};
  for (const [queryKey, mdocField] of Object.entries(UTM_QUERY_TO_FIELD)) {
    const value = params.get(queryKey);
    if (value) utm[mdocField] = value;
  }
  return utm;
}

async function submitToMdocProxy(payload) {
  try {
    const res = await fetch("/api/ace-ayodhya-enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, ...readUtmParams() }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.ok) {
      return { ok: true };
    }
    return { ok: false, error: json.error || "Unable to submit enquiry. Please try again." };
  } catch (err) {
    console.error("Ace Ayodhya enquiry submission error:", err);
    return { ok: false, error: "Network error. Please try again." };
  }
}

/**
 * Submits an Ace Ayodhya landing page enquiry to both the CMS Form API
 * (`/api/forms/forms/2b662a69-d8a8-4814-a85e-ff44cbc70758/submit`)
 * and `/api/ace-ayodhya-enquiry` (MDOC PUSH API).
 */
export async function submitAceAyodhyaEnquiry(payload) {
  const [cmsResult, mdocResult] = await Promise.all([
    submitCmsLandingForm({
      formId: ACE_AYODHYA_FORM_ID,
      name: String(payload.name || ""),
      email: String(payload.email || ""),
      phone: String(payload.phone || ""),
      project: "Ace Ayodhya",
      config: String(payload.config || ""),
      message: String(payload.config || payload.sourceDescription || ""),
      formSource: String(payload.sourceDescription || "Ace Ayodhya Landing Page"),
    }),
    submitToMdocProxy(payload),
  ]);

  if (cmsResult.ok || mdocResult.ok) {
    return { ok: true };
  }

  return {
    ok: false,
    error: cmsResult.error || mdocResult.error || "Unable to submit enquiry. Please try again.",
  };
}
