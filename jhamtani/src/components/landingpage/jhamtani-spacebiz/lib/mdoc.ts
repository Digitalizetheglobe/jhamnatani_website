import { submitCmsLandingForm } from "@/services/api";

export const MDOC_ENDPOINT =
  "https://jhamtani.maksoftbox.com//MDocBoxAPI/MdocAddEnquiryORTeleCalling/";
export const MDOC_API_KEY = "b8da4b1f-f077-4450-a171-5ff45434c18a";
const SPACEBIZ_FORM_ID = "2b662a69-d8a8-4814-a85e-ff44cbc70758";

export interface MdocSubmitData {
  name: string;
  mobile: string;
  email: string;
  spaceType: string;
  message?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}

export function getMdocSource(utmSource?: string): { source: string; sourceDetail: string } {
  const s = (utmSource || "").toLowerCase().trim();
  if (!s) {
    return { source: "Website", sourceDetail: "Website" };
  }

  if (s.includes("google") || s.includes("gads") || s.includes("adwords")) {
    return { source: "Digitals", sourceDetail: "Google Ad" };
  }
  if (s.includes("facebook") || s.includes("fb")) {
    return { source: "Digitals", sourceDetail: "Facebook" };
  }
  if (s.includes("instagram") || s.includes("ig")) {
    return { source: "Digitals", sourceDetail: "Instagram" };
  }
  if (s.includes("linkedin")) {
    return { source: "Digitals", sourceDetail: "Linkedin" };
  }
  if (s.includes("youtube")) {
    return { source: "Digitals", sourceDetail: "Youtube" };
  }
  if (s.includes("whatsapp")) {
    return { source: "Digitals", sourceDetail: "WhatsApp" };
  }
  if (s === "digitals" || s.includes("digital")) {
    return { source: "Digitals", sourceDetail: "Website" };
  }

  return { source: "Website", sourceDetail: "Website" };
}

async function pushLeadToMdoc(data: MdocSubmitData): Promise<{ ok: boolean; message: string; id?: string }> {
  // EnquiryDate format YYYY-MM-DD in IST
  const enquiryDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  // Split and sanitize name
  const cleanedName = data.name.trim().replace(/[^a-zA-Z\s]/g, "");
  const parts = cleanedName.split(/\s+/).filter(Boolean);
  const firstName = (parts[0] || data.name.trim().replace(/[^a-zA-Z]/g, "") || "Lead").slice(0, 50);
  const middleName = parts.length > 2 ? parts.slice(1, -1).join(" ").slice(0, 50) : "";
  const lastName = (parts.length >= 2 ? parts[parts.length - 1] : "").slice(0, 50);

  const { source, sourceDetail } = getMdocSource(data.utmSource);

  // Preference matching MDOC table (Office, Shop, etc.)
  const isRetail = /retail|showroom|shop/i.test(data.spaceType);
  const preferences = isRetail ? "Shop" : "Office";

  const remarkParts = [
    `Selected Space: ${data.spaceType}`,
    data.message ? `Message: ${data.message}` : "",
    data.utmCampaign ? `Campaign: ${data.utmCampaign}` : "",
    data.utmSource ? `Source: ${data.utmSource}` : "",
  ].filter(Boolean);
  const remark = remarkParts.join(" | ").slice(0, 500);

  const payload: Record<string, string> = {
    DataFrom: "T",
    ApiKey: MDOC_API_KEY,
    EnquiryDate: enquiryDate,
    Salutation: "",
    FirstName: firstName,
    MiddleName: middleName,
    LastName: lastName,
    DOB: "",
    AgeRange: "",
    PanNo: "",
    MobileNo: data.mobile.replace(/\D/g, "").slice(0, 10),
    WhatsAppNo: "",
    AlternativeMobileNo: "",
    Email: data.email.trim(),
    Source: "Digitals",
    SourceDetail: "Google Ad",
    SourceDescription: "",
    Remark: remark,
    Preferences: preferences,
    Budget: "",
    PossessionReq: "",
    BuyingPurpose: "Investor",
    BookingPlanWithin: "7 Days",
    PreferredBankForLoan: "",
    PreferredLocation: "Baner",
    CurrentLivingPlace: "Pune",
    NativePlace: "Pune",
    Industry: "",
    CompanyName: "",
    Country: "India",
    State: "Maharashtra",
    City: "Pune",
    PinCode: "",
    DigitalAgencyName: "",
    Udf1: "",
    Udf2: "",
    Udf3: "",
    Udf4: "",
    Udf5: "",
    Udf6: "",
    Udf7: "",
    Udf8: "",
    Udf9: "",
    Udf10: "",
    UtmCampaignSource: data.utmSource || "",
    UtmCampaignName: data.utmCampaign || "",
    UtmCampaignId: "",
    UtmCampaignAdId: "",
    UtmCampaignAdsetId: "",
    UtmCampaignMedium: data.utmMedium || "",
    UtmCampaignContent: data.utmContent || "",
    UtmCampaignTerm: data.utmTerm || "",
    UtmCampaignCountry: "",
    UtmCampaignState: "",
    UtmCampaignCity: "",
    UtmCampaignPincode: "",
    UtmAdGroup: "",
    UtmProjectId: "",
    UtmDevice: "",
    UtmDeviceModel: "",
    UtmExtensionId: "",
  };

  const bodyParams = new URLSearchParams(payload);

  const res = await fetch(MDOC_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: bodyParams.toString(),
  });

  const responseText = await res.text();
  let json: { code?: number; status?: string; message?: string; id?: string | number } | null = null;
  try {
    json = JSON.parse(responseText);
  } catch {
    // Non-JSON response
  }

  // If mobile number already exists, CRM returns code: 400 with failure
  if (json && typeof json.status === "string" && json.status.toLowerCase().includes("already exists")) {
    return {
      ok: false,
      message: "This mobile number already exists in CRM. Please test with a fresh/new mobile number.",
    };
  }

  // Check strict success: code === 200 or status === "success"
  if (json && (json.code === 200 || json.status === "success")) {
    return {
      ok: true,
      message: json.message || "Successfully Added.",
      id: json.id ? String(json.id) : undefined,
    };
  }

  if (!res.ok) {
    throw new Error(`CRM responded with HTTP ${res.status}: ${responseText}`);
  }

  const errMessage = json?.status || json?.message || "CRM submission failed";
  return {
    ok: false,
    message: errMessage,
  };
}

export async function submitToMdocCrm(
  data: MdocSubmitData
): Promise<{ ok: boolean; message: string; id?: string }> {
  const [cmsResult, mdocResult] = await Promise.all([
    submitCmsLandingForm({
      formId: SPACEBIZ_FORM_ID,
      name: data.name,
      email: data.email,
      phone: data.mobile,
      project: "Jhamtani Spacebiz",
      config: data.spaceType,
      message: data.message || `Selected Space: ${data.spaceType}`,
      formSource: data.utmCampaign || "Jhamtani Spacebiz Landing Page",
    }),
    pushLeadToMdoc(data).catch((err) => ({
      ok: false,
      message: err instanceof Error ? err.message : "CRM submission failed",
      id: undefined,
    })),
  ]);

  if (cmsResult.ok || mdocResult.ok) {
    return {
      ok: true,
      message: mdocResult.ok ? mdocResult.message : "Successfully Added.",
      id: mdocResult.id ?? cmsResult.id ?? undefined,
    };
  }

  return {
    ok: false,
    message: cmsResult.error || mdocResult.message || "Submission failed. Please try again.",
  };
}
