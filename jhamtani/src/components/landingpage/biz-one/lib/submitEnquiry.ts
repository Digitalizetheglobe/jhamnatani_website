const MDOC_ENDPOINT =
  "https://jhamtani.maksoftbox.com/MDocBoxAPI/MdocAddEnquiryORTeleCalling/";

const MDOC_API_KEY = "0f696337-895d-4ab1-aef9-0400191a7b2d";

export interface SubmitEnquiryParams {
  name: string;
  phone: string;
  email: string;
  formSource: string;
  remark?: string;
}

export interface SubmitEnquiryResult {
  ok: boolean;
  error?: string;
  id?: string | null;
}

const UTM_STORAGE_KEY = "bizone_utm_params";

const UTM_KEYS = [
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
  "gclid",
  "fbclid",
] as const;

function splitAlphaName(fullName: string) {
  const tokens = fullName
    .trim()
    .split(/\s+/)
    .map((part) => part.replace(/[^A-Za-z]/g, "").slice(0, 50))
    .filter(Boolean);

  if (tokens.length === 0) {
    return { firstName: "", middleName: "", lastName: "" };
  }
  if (tokens.length === 1) {
    return { firstName: tokens[0], middleName: "", lastName: "" };
  }
  if (tokens.length === 2) {
    return { firstName: tokens[0], middleName: "", lastName: tokens[1] };
  }
  return {
    firstName: tokens[0],
    middleName: tokens[1],
    lastName: tokens.slice(2).join("").slice(0, 50),
  };
}

function getTodayIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function collectUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};

  let stored: Record<string, string> = {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) as Record<string, string>;
  } catch {
    stored = {};
  }

  const search = new URLSearchParams(window.location.search);
  const merged: Record<string, string> = { ...stored };
  let hasNew = false;

  for (const key of UTM_KEYS) {
    const val = search.get(key);
    if (val) {
      merged[key] = val;
      hasNew = true;
    }
  }

  if (!merged.utm_id && search.get("utm_campaign_id")) {
    merged.utm_id = search.get("utm_campaign_id") || "";
    hasNew = true;
  }
  if (!merged.utm_device && search.get("device")) {
    merged.utm_device = search.get("device") || "";
    hasNew = true;
  }
  if (!merged.utm_device_model && search.get("devicemodel")) {
    merged.utm_device_model = search.get("devicemodel") || "";
    hasNew = true;
  }

  if (hasNew) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  return merged;
}

export async function submitEnquiry(
  params: SubmitEnquiryParams
): Promise<SubmitEnquiryResult> {
  try {
    const { firstName, middleName, lastName } = splitAlphaName(params.name);
    if (!firstName) {
      return {
        ok: false,
        error: "Please enter a valid name using alphabets.",
      };
    }

    const mobileNo = params.phone.replace(/\D/g, "");
    const email = params.email.trim();
    const utm = collectUtmParams();
    const cleanRemark = (params.remark || params.formSource || "Website Enquiry")
      .replace(/[^A-Za-z0-9\s.,()-]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 500);

    const formParams = new URLSearchParams();
    formParams.append("DataFrom", "T");
    formParams.append("ApiKey", MDOC_API_KEY);
    formParams.append("EnquiryDate", getTodayIST());
    formParams.append("FirstName", firstName);
    if (middleName) formParams.append("MiddleName", middleName);
    if (lastName) formParams.append("LastName", lastName);
    formParams.append("MobileNo", mobileNo);
    formParams.append("Email", email);
    formParams.append("Source", "Digitals");
    formParams.append("SourceDetail", "Google Ad");
    if (cleanRemark) formParams.append("Remark", cleanRemark);

    // Append UTM tracking fields only when present
    const utmMapping: Array<[string, string | undefined]> = [
      ["UtmCampaignSource", utm.utm_source],
      ["UtmCampaignName", utm.utm_campaign],
      ["UtmCampaignId", utm.utm_id],
      ["UtmCampaignAdId", utm.utm_ad_id],
      ["UtmCampaignAdsetId", utm.utm_adset_id],
      ["UtmCampaignMedium", utm.utm_medium],
      ["UtmCampaignContent", utm.utm_content],
      ["UtmCampaignTerm", utm.utm_term],
      ["UtmCampaignCountry", utm.utm_country],
      ["UtmCampaignState", utm.utm_state],
      ["UtmCampaignCity", utm.utm_city],
      ["UtmCampaignPincode", utm.utm_pincode],
      ["UtmAdGroup", utm.utm_adgroup],
      ["UtmProjectId", utm.utm_project_id],
      ["UtmDevice", utm.utm_device],
      ["UtmDeviceModel", utm.utm_device_model],
      ["UtmExtensionId", utm.utm_extension_id],
    ];

    for (const [key, val] of utmMapping) {
      if (val) formParams.append(key, val);
    }

    const response = await fetch(MDOC_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formParams.toString(),
    });

    const rawText = await response.text();
    let parsed: {
      code?: number | string;
      status?: string;
      message?: string;
      id?: string;
    } | null = null;

    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    const statusText = parsed?.status?.toLowerCase();
    const numericCode =
      parsed?.code !== undefined ? Number(parsed.code) : undefined;

    const isSuccess =
      response.ok &&
      (statusText === "success" ||
        (statusText !== "failed" &&
          (numericCode === undefined ||
            (numericCode >= 200 && numericCode < 300))));

    if (!isSuccess) {
      console.warn(
        `[MDOC API] Failed response (HTTP ${response.status}): ${rawText}`
      );
      return {
        ok: false,
        error:
          parsed?.message ||
          "Unable to submit your enquiry right now. Please try again.",
      };
    }

    return { ok: true, id: parsed?.id ?? null };
  } catch (err) {
    console.warn("[MDOC API] Request error:", err);
    return {
      ok: false,
      error: "Unable to connect to the server. Please try again shortly.",
    };
  }
}
