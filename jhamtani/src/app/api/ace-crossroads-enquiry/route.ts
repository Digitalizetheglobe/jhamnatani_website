import { NextResponse } from "next/server";

const MDOC_ENDPOINT =
  process.env.MDOC_API_URL || "https://jhamtani.maksoftbox.com/MDocBoxAPI/MdocAddEnquiryORTeleCalling/";
const MDOC_DOC_ENDPOINT = "https://jhamtani.maksoftbox.com//MDocBoxAPI/MdocAddEnquiryORTeleCalling/";
const MDOC_API_KEY = process.env.MDOC_API_KEY || "8873cea4-1c98-4947-8a19-67e596abe081";

const PREFERENCE_MAP: Record<string, string> = {
  "Retail Shop": "Shop",
  "Premium Showroom": "Shop",
  "Office Space": "Office",
};

const BUDGET_MAP: Record<string, string> = {
  "₹1 to 1.5 Cr": "1.40 Cr - 1.50 Cr",
  "₹1.5 to 2 Cr": "1.50 Cr - 2 Cr",
  "₹2 to 3 Cr": "2.50 Cr - 3 Cr",
  "Above ₹3 Cr": "3 Cr - 4 Cr",
};

function splitName(fullName: string) {
  const words = fullName
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z]/g, ""))
    .filter(Boolean);
  const firstName = (words[0] ?? "").slice(0, 50);
  const middleName = words.length > 2 ? words[1].slice(0, 50) : "";
  const lastName =
    words.length === 2
      ? words[1].slice(0, 50)
      : words.length > 2
        ? words.slice(2).join("").slice(0, 50)
        : "";
  return { firstName, middleName, lastName };
}

function getIstDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

type MdocParsed = Record<string, unknown> | null;

function pickField(obj: MdocParsed, ...keys: string[]) {
  if (!obj) return undefined;
  for (const [k, v] of Object.entries(obj)) {
    if (keys.includes(k.toLowerCase())) return v;
  }
  return undefined;
}

/**
 * POST form-urlencoded payload to MDOC while preserving the POST method and body
 * across any HTTP 301/302/303/307/308 redirects.
 */
async function postToMdoc(payload: Record<string, string>, initialUrl = MDOC_ENDPOINT) {
  const formBody = new URLSearchParams(payload).toString();
  let url = initialUrl;
  let res: Response | null = null;

  for (let hop = 0; hop < 3; hop++) {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json, text/plain, */*",
        "User-Agent": "Mozilla/5.0 (compatible; ACECrossroadsWeb/1.0)",
      },
      body: formBody,
      redirect: "manual",
      cache: "no-store",
    });

    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      if (!loc) break;
      url = new URL(loc, url).toString();
      continue;
    }
    break;
  }

  if (!res) {
    throw new Error("No response from MDOC endpoint");
  }

  const rawText = await res.text();
  let mdocRes: MdocParsed = null;
  try {
    const parsed = JSON.parse(rawText);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      mdocRes = parsed as Record<string, unknown>;
    }
  } catch {
    mdocRes = null;
  }

  const rawCode = pickField(mdocRes, "code", "statuscode");
  const codeNum = rawCode !== undefined ? Number(rawCode) : NaN;
  const statusStr = String(pickField(mdocRes, "status") ?? "").toLowerCase();
  const messageStr = String(pickField(mdocRes, "message", "msg", "error") ?? "");
  const idVal = pickField(mdocRes, "id", "enquiryid");

  const isSuccess =
    res.ok &&
    (mdocRes === null
      ? rawText.toLowerCase().includes("success")
      : codeNum === 200 || statusStr === "success" || statusStr === "true");

  return { res, rawText, mdocRes, codeNum, messageStr, idVal, isSuccess };
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const rawName = String(body.name ?? "").trim();
  const { firstName, middleName, lastName } = splitName(rawName);
  const phone = String(body.phone ?? "").replace(/\D/g, "").slice(-10);
  const email = String(body.email ?? "").trim();
  const interest = String(body.interest ?? "").trim();
  const carpetArea = String(body.carpetArea ?? "").trim();
  const budget = String(body.budget ?? "").trim();
  const utm = (typeof body.utm === "object" && body.utm !== null ? body.utm : {}) as Record<string, unknown>;

  if (firstName.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter a valid full name" }, { status: 422 });
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: "Enter a valid 10 digit Indian mobile number" }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Enter a valid email address" }, { status: 422 });
  }

  const remarkParts = [
    interest ? `Interested In - ${interest}` : "",
    carpetArea ? `Carpet Area - ${carpetArea}` : "",
    budget ? `Budget - ${budget}` : "",
  ].filter(Boolean);

  const fullPayload: Record<string, string> = {
    DataFrom: "T",
    ApiKey: MDOC_API_KEY,
    EnquiryDate: getIstDate(),
    Salutation: "",
    FirstName: firstName,
    MiddleName: middleName,
    LastName: lastName,
    DOB: "",
    AgeRange: "",
    PanNo: "",
    MobileNo: phone,
    WhatsAppNo: "",
    AlternativeMobileNo: "",
    Email: email,
    Source: "Digitals",
    SourceDetail: "Google Ad",
    SourceDescription: "ACE Crossroads Thergaon Landing Page",
    Remark: remarkParts.join(", ").slice(0, 500),
    Preferences: PREFERENCE_MAP[interest] ?? "",
    Budget: BUDGET_MAP[budget] ?? "",
    PossessionReq: "",
    BuyingPurpose: "",
    BookingPlanWithin: "",
    PreferredBankForLoan: "",
    PreferredLocation: "Thergaon, Pune",
    CurrentLivingPlace: "",
    NativePlace: "",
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
    UtmCampaignSource: String(utm.utm_source ?? ""),
    UtmCampaignName: String(utm.utm_campaign ?? ""),
    UtmCampaignId: String(utm.utm_id ?? ""),
    UtmCampaignAdId: String(utm.utm_ad_id ?? ""),
    UtmCampaignAdsetId: String(utm.utm_adset_id ?? ""),
    UtmCampaignMedium: String(utm.utm_medium ?? ""),
    UtmCampaignContent: String(utm.utm_content ?? ""),
    UtmCampaignTerm: String(utm.utm_term ?? ""),
    UtmCampaignCountry: String(utm.utm_country ?? ""),
    UtmCampaignState: String(utm.utm_state ?? ""),
    UtmCampaignCity: String(utm.utm_city ?? ""),
    UtmCampaignPincode: String(utm.utm_pincode ?? ""),
    UtmAdGroup: String(utm.utm_adgroup ?? ""),
    UtmProjectId: String(utm.utm_project_id ?? ""),
    UtmDevice: String(utm.utm_device ?? ""),
    UtmDeviceModel: String(utm.utm_device_model ?? ""),
    UtmExtensionId: String(utm.utm_extension_id ?? ""),
  };

  try {
    let result = await postToMdoc(fullPayload);

    // If single-slash endpoint returns 404, try the exact double-slash URL from the MDOC document
    if (result.res.status === 404 && MDOC_ENDPOINT !== MDOC_DOC_ENDPOINT) {
      result = await postToMdoc(fullPayload, MDOC_DOC_ENDPOINT);
    }

    // If MDOC rejects optional lookup parameters (non-401), retry with minimal fields + Remark, then strictly required fields
    if (!result.isSuccess && result.codeNum !== 401) {
      console.warn("[mdoc-retry-minimal]", {
        status: result.res.status,
        response: result.mdocRes ?? result.rawText,
      });

      const minimalPayload: Record<string, string> = {
        DataFrom: "T",
        ApiKey: MDOC_API_KEY,
        EnquiryDate: getIstDate(),
        FirstName: firstName,
        LastName: lastName,
        MobileNo: phone,
        Email: email,
        Source: "Digitals",
        SourceDetail: "Google Ad",
        Remark: remarkParts.join(", ").slice(0, 500),
      };
      result = await postToMdoc(minimalPayload);

      if (!result.isSuccess && result.codeNum !== 401) {
        result = await postToMdoc({
          DataFrom: "T",
          ApiKey: MDOC_API_KEY,
          FirstName: firstName,
          MobileNo: phone,
          Email: email,
          Source: "Digitals",
          SourceDetail: "Google Ad",
        });
      }

      if (!result.isSuccess && result.codeNum !== 401) {
        result = await postToMdoc({ ...minimalPayload, DataFrom: "E" });
      }
    }

    if (!result.isSuccess) {
      console.error("[mdoc-error]", {
        status: result.res.status,
        response: result.mdocRes ?? result.rawText.slice(0, 500),
      });
      return NextResponse.json(
        {
          ok: false,
          error:
            result.messageStr ||
            `CRM error (${result.res.status}): Unable to submit enquiry right now. Please try again.`,
        },
        { status: 502 },
      );
    }

    console.log("[mdoc-success]", {
      id: result.idVal ?? null,
      status: result.res.status,
      response: result.mdocRes ?? result.rawText.slice(0, 200),
    });

    return NextResponse.json({ ok: true, id: result.idVal ?? null });
  } catch (err) {
    console.error("[mdoc-fetch-error]", err);
    return NextResponse.json(
      { ok: false, error: "Unable to connect to CRM service. Please try again." },
      { status: 502 },
    );
  }
}
