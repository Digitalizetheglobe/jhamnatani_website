import { NextResponse } from "next/server";
// @ts-ignore
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const DEFAULT_CRM_ENDPOINT =
  "https://jhamtani.maksoftbox.com//MDocBoxAPI/MdocAddEnquiryORTeleCalling/";
const DEFAULT_CRM_API_KEY = "b8da4b1f-f077-4450-a171-5ff45434c18a";
const DEFAULT_TO_EMAIL = "enquiry@jhamtani.com";

interface EnquiryPayload {
  name?: string;
  mobile?: string;
  email?: string;
  spaceType?: string;
  message?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getMdocSource(utmSource: string): { source: string; sourceDetail: string } {
  const s = (utmSource || "").toLowerCase().trim();
  if (!s) {
    return { source: "Digitals", sourceDetail: "Google Ad" };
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
    return { source: "Digitals", sourceDetail: "Google Ad" };
  }

  // Default to valid CRM category
  return { source: "Digitals", sourceDetail: "Google Ad" };
}

async function sendToCrm(data: {
  name: string;
  mobile: string;
  email: string;
  spaceType: string;
  message: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm?: string;
  utmContent?: string;
}) {
  const endpoint = (process.env.CRM_ENDPOINT || DEFAULT_CRM_ENDPOINT).trim();
  const apiKey = (process.env.CRM_API_KEY || DEFAULT_CRM_API_KEY).trim();

  // MDOC requires EnquiryDate as YYYY-MM-DD
  const enquiryDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  // Clean and split name into First, Middle, and Last name (only alphabets allowed, max 50 chars each)
  const cleanedName = data.name.trim().replace(/[^a-zA-Z\s]/g, "");
  const parts = cleanedName.split(/\s+/).filter(Boolean);
  const firstName = (parts[0] || data.name.trim().replace(/[^a-zA-Z]/g, "") || "Lead").slice(0, 50);
  const middleName = parts.length > 2 ? parts.slice(1, -1).join(" ").slice(0, 50) : "";
  const lastName = (parts.length >= 2 ? parts[parts.length - 1] : "").slice(0, 50);

  // MDOC Source & SourceDetail strictly from section 5
  const { source, sourceDetail } = getMdocSource(data.utmSource);

  // MDOC Preferences from section 5.1 (allowed: Office, Shop, etc.)
  const isRetail = /retail|showroom|shop/i.test(data.spaceType);
  const preferences = isRetail ? "Shop" : "Office";

  const remarkParts = [
    `Selected Space: ${data.spaceType}`,
    data.message ? `Message: ${data.message}` : "",
    data.utmCampaign ? `Campaign: ${data.utmCampaign}` : "",
    data.utmSource ? `Original Source: ${data.utmSource}` : "",
  ].filter(Boolean);
  const remark = remarkParts.join(" | ").slice(0, 500);

  const payload: Record<string, string> = {
    DataFrom: "T", // TeleCalling
    ApiKey: apiKey,
    EnquiryDate: enquiryDate,
    Salutation: "",
    FirstName: firstName,
    MiddleName: middleName,
    LastName: lastName,
    DOB: "",
    AgeRange: "",
    PanNo: "",
    MobileNo: data.mobile,
    WhatsAppNo: "",
    AlternativeMobileNo: "",
    Email: data.email,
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

  const params = new URLSearchParams(payload);

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const responseText = await res.text();
  let json: { code?: number; status?: string; message?: string } | null = null;
  try {
    json = JSON.parse(responseText);
  } catch {
    // Non-JSON response
  }

  if (!res.ok || (json && (json.status === "failed" || (typeof json.code === "number" && json.code >= 400)))) {
    throw new Error(`MDOC CRM rejected (${res.status}): ${responseText}`);
  }

  return responseText;
}

async function sendEmailNotification(data: {
  name: string;
  mobile: string;
  email: string;
  spaceType: string;
  message: string;
}) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.SMTP_FROM || user || toEmail;

  if (!host || !user || !pass) {
    throw new Error("SMTP credentials not configured in .env.local");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465 || process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });

  const submittedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5ddd3; border-radius: 12px; overflow: hidden;">
      <div style="background: #141312; color: #ffffff; padding: 20px 24px; border-bottom: 3px solid #a76a4c;">
        <h2 style="margin: 0; font-size: 20px; font-weight: 600; letter-spacing: 0.5px;">New Enquiry — Jhamtani Spacebiz</h2>
        <p style="margin: 6px 0 0; font-size: 12px; color: #d99879; letter-spacing: 1px;">BANER ROAD, PUNE • ${escapeHtml(submittedAt)}</p>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #1e1614;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4; color: #72625d; width: 40%; font-weight: 600;">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4; font-weight: 600;">${escapeHtml(data.name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4; color: #72625d; font-weight: 600;">Mobile Number</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4; font-weight: 600;">+91 ${escapeHtml(data.mobile)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4; color: #72625d; font-weight: 600;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4;">${escapeHtml(data.email)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4; color: #72625d; font-weight: 600;">Preferred Space Type</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe4; color: #a76a4c; font-weight: 600;">${escapeHtml(data.spaceType)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #72625d; font-weight: 600; vertical-align: top;">Message</td>
            <td style="padding: 10px 0;">${data.message ? escapeHtml(data.message) : "—"}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const text = [
    "New Enquiry — Jhamtani Spacebiz (Baner Road, Pune)",
    `Submitted: ${submittedAt}`,
    `Name: ${data.name}`,
    `Mobile: +91 ${data.mobile}`,
    `Email: ${data.email}`,
    `Preferred Space Type: ${data.spaceType}`,
    `Message: ${data.message || "-"}`,
  ].join("\n");

  await transporter.sendMail({
    from: `"Jhamtani Spacebiz Website" <${fromEmail}>`,
    to: toEmail,
    replyTo: data.email,
    subject: `New Spacebiz Enquiry: ${data.name} (${data.spaceType})`,
    text,
    html,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const name = (body.name || "").trim();
    const mobile = (body.mobile || "").replace(/\D/g, "");
    const email = (body.email || "").trim();
    const spaceType = (body.spaceType || "").trim();
    const message = (body.message || "").trim();
    const utmSource = (body.utmSource || "").trim();
    const utmMedium = (body.utmMedium || "").trim();
    const utmCampaign = (body.utmCampaign || "").trim();
    const utmTerm = (body.utmTerm || "").trim();
    const utmContent = (body.utmContent || "").trim();

    if (!name || !/^[A-Za-z\s.'-]+$/.test(name) || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid name (letters only, at least 2 characters)." },
        { status: 400 }
      );
    }
    if (!/^\d{10}$/.test(mobile)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit mobile number (numbers only)." },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address (e.g. name@example.com)." },
        { status: 400 }
      );
    }
    if (!spaceType) {
      return NextResponse.json(
        { ok: false, error: "Please select your preferred space type." },
        { status: 400 }
      );
    }

    const [crmResult, emailResult] = await Promise.allSettled([
      sendToCrm({
        name,
        mobile,
        email,
        spaceType,
        message,
        utmSource,
        utmMedium,
        utmCampaign,
        utmTerm,
        utmContent,
      }),
      sendEmailNotification({ name, mobile, email, spaceType, message }),
    ]);

    const crmSent = crmResult.status === "fulfilled";
    const emailSent = emailResult.status === "fulfilled";

    if (!crmSent) {
      console.error("[Enquiry API] CRM Error:", crmResult.reason);
    }
    if (!emailSent) {
      console.error("[Enquiry API] Nodemailer Error:", emailResult.reason);
    }

    if (!crmSent && !emailSent) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to submit your enquiry right now. Please try again or call us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      crmSent,
      emailSent,
      message: "Enquiry submitted successfully.",
    });
  } catch (err) {
    console.error("[Enquiry API] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}
