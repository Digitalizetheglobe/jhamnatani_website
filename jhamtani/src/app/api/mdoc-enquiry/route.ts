import { NextResponse } from "next/server";

const MDOC_ENDPOINT =
  "https://jhamtani.maksoftbox.com//MDocBoxAPI/MdocAddEnquiryORTeleCalling/";

/** Project pages that exist on the site, keyed to the MDOC PUSH API keys. */
const PROJECT_API_KEYS: Record<string, string> = {
  // Ace Abundance
  "ace abundance": "74259574-87b7-4083-beac-9070d2b2ed06",
  "jhamtani abundance": "74259574-87b7-4083-beac-9070d2b2ed06",
  "abundance": "74259574-87b7-4083-beac-9070d2b2ed06",

  // Ace Aster
  "ace aster": "04544383-474f-4502-8fd4-94662a95b7df",

  // Ace Atmosphere
  "ace atmosphere": "a175b455-bbcb-4a78-a5af-322312435f33",
  "atmosphere": "a175b455-bbcb-4a78-a5af-322312435f33",

  // Ace Ayodhya
  "ace ayodhya": "b30864d0-35e0-4c9a-8d90-fbaccd098012",
  "ayodhya": "b30864d0-35e0-4c9a-8d90-fbaccd098012",

  // Ace Crossroads Thergaon
  "ace crossroads": "8873cea4-1c98-4947-8a19-67e596abe081",
  "ace crossroads thergaon": "8873cea4-1c98-4947-8a19-67e596abe081",

  // Ace Villas
  "ace villas": "b45c2c35-ef90-43a8-940f-e0f6ac0b4232",
  "villas": "b45c2c35-ef90-43a8-940f-e0f6ac0b4232",

  // Gateway To Europe
  "gateway to europe": "4e3f11ee-5c0e-4ffc-a62d-a3ed84300a6e",

  // Jhamtani BizCore
  "jhamtani bizcore": "f9746457-0201-4c9b-8acb-5bec834ed844",
  "bizcore": "f9746457-0201-4c9b-8acb-5bec834ed844",

  // Jhamtani BizOne
  "jhamtani biz one": "0f696337-895d-4ab1-aef9-0400191a7b2d",
  "jhamtani bizone": "0f696337-895d-4ab1-aef9-0400191a7b2d",
  "bizone": "0f696337-895d-4ab1-aef9-0400191a7b2d",

  // Jhamtani Elevate
  "jhamtani elevate": "88fade9d-9e3b-4532-8639-e7136d650fd5",
  "elevate": "88fade9d-9e3b-4532-8639-e7136d650fd5",

  // Jhamtani SpaceBiz
  "jhamtani spacebiz": "b8da4b1f-f077-4450-a171-5ff45434c18a",
  "spacebiz": "b8da4b1f-f077-4450-a171-5ff45434c18a",

  // Vision Ace Commercial Phase I
  "vision ace commercial phase i": "c7389832-e17b-4788-8f14-75deff1cf781",
  "vision ace commercial": "c7389832-e17b-4788-8f14-75deff1cf781",
};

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

function normalizeProject(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function mapPreference(config: string): string {
  const value = config.trim();
  if (!value) return "";
  if (MDOC_PREFERENCES.has(value)) return value;

  const bhk = value.match(/(\d+(?:\.\d+)?)\s*bhk/i);
  if (bhk) {
    const candidate = `${bhk[1]} BHK`;
    if (MDOC_PREFERENCES.has(candidate)) return candidate;
  }

  const lower = value.toLowerCase();
  if (lower.includes("villa")) return "Villa";
  if (lower.includes("studio")) return "Studio";
  if (lower.includes("retail") || lower.includes("shop") || lower.includes("showroom")) {
    return "Shop";
  }
  if (lower.includes("office") || lower.includes("commercial")) return "Office";
  return "";
}

const MDOC_ALLOWED_SOURCES: Record<string, string[]> = {
  Digitals: [
    "Magic Bricks",
    "Website",
    "Youtube",
    "Google",
    "FB Audience Network",
    "Google Ad",
    "Revigrom Digital",
    "Bizcore UAE campaign",
    "Linkedin",
    "Pinaka",
    "WhatsApp",
    "Instagram",
    "Facebook",
    "NRI Leads",
    "FB Messenger",
  ],
  "Referral Program": [
    "Mhada",
    "Jhamtani Management",
    "DIrector",
    "Nandan Management",
    "Vendor",
    "Branding",
    "Existing Customer",
    "Staff",
    "Referral",
    "REFERRAL",
  ],
  Website: ["Website"],
};

const MDOC_BUDGETS = new Set([
  "90 Lakh - 1 Cr",
  "1 Cr - 1.10 Cr",
  "3 Cr - 4 Cr",
  "91 Lakh - 95 Lakh",
  "1.40 Cr - 1.50 Cr",
  "1.91 Cr - 2.20 Cr",
  "1.10 Cr - 1.30 Cr",
  "8 Cr - 9 Cr",
  "6 Cr - 7 Cr",
  "56 Lakh - 60 Lakh",
  "10 Cr",
  "81 Lakh - 85 Lakh",
  "1.05 Cr - 1.10 Cr",
  "2.50 Cr - 3 Cr",
  "41 Lakh - 45 Lakh",
  "71 Lakh - 75 Lakh",
  "1.31 Cr - 1.60 Cr",
  "31 Lakh - 35 Lakh",
  "7 Cr - 8 Cr",
  "95 Lakh - 1.04 Cr",
  "86 Lakh- 90 Lakh",
  "2.20 Cr - 2.50 Cr",
  "1.05 Cr - 1.15 Cr",
  "36 Lakh - 40 Lakh",
  "76 Lakh - 80 Lakh",
  "40 Lakh - 55 Lakh",
  "1.30 Cr - 1.40 Cr",
  "1.50 Cr - 1.60 Cr",
  "35 Lakh - 40 Lakh",
  "61 Lakh - 65 Lakh",
  "1.20 Cr - 1.30 Cr",
  "5 Cr - 6 Cr",
  "1.50 Cr - 2 Cr",
  "1.10 Cr - 1.20 Cr",
  "9 Cr - 10 Cr",
  "4 Cr - 5 Cr",
  "2.90 Cr - 3.30 Cr",
  "1.61 Cr - 1.75 Cr",
  "66 Lakh - 70 Lakh",
  "26 Lakh - 30 Lakh",
  "46 Lakh -50 Lakh",
]);

function resolveSourcePair(
  rawSource: unknown,
  rawDetail: unknown
): { source: string; sourceDetail: string } {
  const sourceInput = String(rawSource || "").trim();
  const detailInput = String(rawDetail || "").trim();

  if (sourceInput && MDOC_ALLOWED_SOURCES[sourceInput]) {
    const allowedDetails = MDOC_ALLOWED_SOURCES[sourceInput];
    const matchedDetail = allowedDetails.find(
      (d) => d.toLowerCase() === detailInput.toLowerCase()
    );
    return {
      source: sourceInput,
      sourceDetail: matchedDetail || allowedDetails[0],
    };
  }

  return { source: "Digitals", sourceDetail: "Website" };
}

function mapBudget(budgetInput: string): string {
  const value = budgetInput.trim();
  if (!value) return "";
  if (MDOC_BUDGETS.has(value)) return value;

  const map: Record<string, string> = {
    "Below ₹75 Lacs": "71 Lakh - 75 Lakh",
    "₹75 Lacs – ₹1 Cr": "90 Lakh - 1 Cr",
    "₹1 Cr – ₹1.5 Cr": "1.10 Cr - 1.30 Cr",
    "₹1.5 Cr – ₹2.5 Cr": "1.50 Cr - 2 Cr",
    "₹2.5 Cr – ₹4 Cr": "2.50 Cr - 3 Cr",
    "₹4 Cr – ₹6 Cr": "4 Cr - 5 Cr",
    "₹6 Cr – ₹8 Cr": "6 Cr - 7 Cr",
    "₹8 Cr – ₹10 Cr": "8 Cr - 9 Cr",
    "₹10 Cr – ₹12 Cr": "10 Cr",
    "₹12 Cr – ₹15 Cr": "10 Cr",
    "₹20 Cr": "10 Cr",
    "₹30 Cr": "10 Cr",
  };
  return map[value] || "";
}

function splitName(fullName: string) {
  const cleaned = fullName.replace(/[^A-Za-z\s]/g, " ").replace(/\s+/g, " ").trim();
  const parts = cleaned.split(" ").filter(Boolean);
  return {
    firstName: (parts[0] || "").slice(0, 50),
    middleName:
      parts.length > 2 ? parts.slice(1, -1).join(" ").slice(0, 50) : "",
    lastName: parts.length > 1 ? parts[parts.length - 1].slice(0, 50) : "",
  };
}

function enquiryDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

async function sendToMdoc(fields: Record<string, string>) {
  const response = await fetch(MDOC_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields).toString(),
  });

  const text = await response.text();
  let parsed: { code?: number; status?: string; message?: string; id?: string | number } | null =
    null;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = null;
  }

  const code = Number(parsed?.code ?? response.status);
  const statusText = String(parsed?.status || "");
  const ok = code === 200 || statusText.toLowerCase() === "success";
  const duplicate = /already exists/i.test(statusText);

  return { response, text, parsed, code, statusText, ok, duplicate };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const project = String(body.project || "");
    const apiKey = PROJECT_API_KEYS[normalizeProject(project)];

    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "This project is not configured for MDOC." },
        { status: 400 }
      );
    }

    const { firstName, middleName, lastName } = splitName(String(body.name || ""));
    const mobile = String(body.phone || "").replace(/\D/g, "").slice(-10);
    const email = String(body.email || "").trim();
    const preferencesInput = String(body.preferences || "").trim();
    const preferences = mapPreference(preferencesInput);
    const budgetInput = String(body.budget || "").trim();
    const budget = mapBudget(budgetInput);
    const preferredLocation = String(body.preferredLocation || "").trim().slice(0, 100);
    const city = String(body.city || "").trim().slice(0, 50);
    const country = String(body.country || "").trim().slice(0, 50);
    const sourceDescription = String(body.sourceDescription || "").trim().slice(0, 255);
    const message = String(body.message || "").trim();
    const { source, sourceDetail } = resolveSourcePair(body.source, body.sourceDetail);

    if (!firstName || !/^[A-Za-z]+$/.test(firstName)) {
      return NextResponse.json(
        { success: false, error: "A valid first name is required." },
        { status: 400 }
      );
    }
    if (!/^\d{10}$/.test(mobile)) {
      return NextResponse.json(
        { success: false, error: "A valid 10-digit mobile number is required." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "A valid email is required." },
        { status: 400 }
      );
    }

    const remarkParts: string[] = [];
    if (preferencesInput && preferencesInput !== preferences) {
      remarkParts.push(`Configuration: ${preferencesInput}`);
    }
    if (budgetInput && !budget) {
      remarkParts.push(`Budget: ${budgetInput}`);
    }
    if (message) remarkParts.push(message);
    const remark = remarkParts.join(" | ").slice(0, 500);

    const fields: Record<string, string> = {
      DataFrom: "T",
      ApiKey: apiKey,
      EnquiryDate: enquiryDate(),
      FirstName: firstName,
      MobileNo: mobile,
      Email: email,
      Source: source,
      SourceDetail: sourceDetail,
    };

    if (middleName) fields.MiddleName = middleName;
    if (lastName) fields.LastName = lastName;
    if (sourceDescription) fields.SourceDescription = sourceDescription;
    if (preferences) fields.Preferences = preferences;
    if (budget) fields.Budget = budget;
    if (preferredLocation) fields.PreferredLocation = preferredLocation;
    if (city) fields.City = city;
    if (country) fields.Country = country;
    if (remark) fields.Remark = remark;

    for (const field of UTM_FIELDS) {
      const value = body[field];
      if (typeof value === "string" && value.trim()) {
        fields[field] = value.trim();
      }
    }

    let result = await sendToMdoc(fields);

    // Retry with minimal required + remark fields if MDOC rejects optional lookup fields (non-401)
    if (!result.ok && !result.duplicate && result.code !== 401) {
      const minimalFields: Record<string, string> = {
        DataFrom: "T",
        ApiKey: apiKey,
        EnquiryDate: enquiryDate(),
        FirstName: firstName,
        MobileNo: mobile,
        Email: email,
        Source: source,
        SourceDetail: sourceDetail,
      };
      if (lastName) minimalFields.LastName = lastName;
      if (sourceDescription) minimalFields.SourceDescription = sourceDescription;
      if (remark) minimalFields.Remark = remark;

      result = await sendToMdoc(minimalFields);
    }

    if (result.ok) {
      return NextResponse.json({
        success: true,
        data: result.parsed ?? { message: result.text },
      });
    }

    // MDOC puts the real reason in `status`. `message` is only the generic "failed...".
    if (result.duplicate) {
      const existingId = result.statusText.match(/\b(?:Enquiry|Lead) ID is:\s*(\d+)/i)?.[1];
      return NextResponse.json({
        success: true,
        duplicate: true,
        id: existingId,
        message: result.statusText,
      });
    }

    console.error("MDOC enquiry rejected:", result.text);
    return NextResponse.json(
      {
        success: false,
        error:
          result.statusText || result.parsed?.message || result.text || "MDOC request failed",
      },
      { status: 502 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "MDOC request failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
