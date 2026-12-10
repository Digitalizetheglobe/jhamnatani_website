import { NextResponse } from "next/server";

const MDOC_ENDPOINT =
  "https://jhamtani.maksoftbox.com//MDocBoxAPI/MdocAddEnquiryORTeleCalling/";
const ACE_AYODHYA_API_KEY = "b30864d0-35e0-4c9a-8d90-fbaccd098012";

const MDOC_PREFERENCES = new Set([
  "2 BHK Garden",
  "6 BHK",
  "2.5 BHK",
  "3 BHK",
  "Office",
  "2 BHK",
  "3 BHK Garden",
  "Villa",
  "1.5 BHK",
  "Shop",
  "1 BHK",
  "3.5 BHK",
  "8 BHK",
  "5 BHK",
  "Studio",
  "4.5 BHK",
  "4 BHK",
]);

const UTM_FIELDS = [
  "UtmCampaignSource",
  "UtmCampaignName",
  "UtmCampaignId",
  "UtmCampaignAdId",
  "UtmCampaignAdsetId",
  "UtmCampaignMedium",
  "UtmCampaignContent",
  "UtmCampaignTerm",
  "UtmCampaignCountry",
  "UtmCampaignState",
  "UtmCampaignCity",
  "UtmCampaignPincode",
  "UtmAdGroup",
  "UtmProjectId",
  "UtmDevice",
  "UtmDeviceModel",
  "UtmExtensionId",
] as const;

function mapPreference(config: string): string {
  const value = config.trim();
  if (!value) return "";
  if (MDOC_PREFERENCES.has(value)) return value;

  const bhk = value.match(/(\d+(?:\.\d+)?)\s*bhk/i);
  if (bhk) {
    const candidate = `${bhk[1]} BHK`;
    if (MDOC_PREFERENCES.has(candidate)) return candidate;
  }

  return "";
}

function splitName(fullName: string) {
  const cleaned = fullName.replace(/[^A-Za-z\s]/g, " ").replace(/\s+/g, " ").trim();
  const parts = cleaned.split(" ").filter(Boolean);
  return {
    firstName: (parts[0] || "").slice(0, 50),
    middleName: parts.length > 2 ? parts.slice(1, -1).join(" ").slice(0, 50) : "",
    lastName: parts.length > 1 ? parts[parts.length - 1].slice(0, 50) : "",
  };
}

function getEnquiryDate(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

/**
 * Proxies Ace Ayodhya landing page enquiries to the MDOC PUSH API
 * with Source="Digitals" and SourceDetail="Google Ad".
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, middleName, lastName } = splitName(String(body.name || ""));
    let mobile = String(body.phone || body.mobile || "").replace(/\D/g, "");
    if (mobile.length === 12 && mobile.startsWith("91")) {
      mobile = mobile.slice(2);
    }
    const email = String(body.email || "").trim();
    const config = String(body.config || body.interest || "").trim();
    const sourceDescription = String(body.sourceDescription || "Ace Ayodhya Landing Page")
      .trim()
      .slice(0, 255);

    if (!firstName || !/^[A-Za-z]+$/.test(firstName)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid name." },
        { status: 400 }
      );
    }
    if (!/^\d{10}$/.test(mobile)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const preferences = mapPreference(config);
    const remark = config ? `Configuration / Interest: ${config}`.slice(0, 500) : "";

    const fields: Record<string, string> = {
      DataFrom: "T",
      ApiKey: ACE_AYODHYA_API_KEY,
      EnquiryDate: getEnquiryDate(),
      FirstName: firstName,
      MobileNo: mobile,
      Email: email,
      Source: "Digitals",
      SourceDetail: "Google Ad",
    };

    if (middleName) fields.MiddleName = middleName;
    if (lastName) fields.LastName = lastName;
    if (sourceDescription) fields.SourceDescription = sourceDescription;
    if (preferences) fields.Preferences = preferences;
    if (remark) fields.Remark = remark;

    for (const field of UTM_FIELDS) {
      const value = body[field];
      if (typeof value === "string" && value.trim()) {
        fields[field] = value.trim();
      }
    }

    const response = await fetch(MDOC_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(fields).toString(),
      signal: AbortSignal.timeout(10000),
    });

    const text = await response.text();
    let parsed: { code?: number; status?: string; message?: string; id?: string | number } | null = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }

    const code = Number(parsed?.code ?? response.status);
    const statusText = String(parsed?.status || "");
    const messageText = String(parsed?.message || "");
    const isSuccess = code === 200 || statusText.toLowerCase() === "success";
    const isDuplicate = /already exists/i.test(statusText) || /already exists/i.test(messageText);

    if (isSuccess || isDuplicate) {
      return NextResponse.json({
        ok: true,
        duplicate: isDuplicate || undefined,
        data: parsed ?? { message: text },
      });
    }

    console.error("Ace Ayodhya MDOC enquiry rejected:", text);
    return NextResponse.json(
      {
        ok: false,
        error: statusText || messageText || "Unable to submit enquiry right now. Please try again.",
      },
      { status: 502 }
    );
  } catch (err) {
    console.error("Ace Ayodhya enquiry API error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to submit enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
