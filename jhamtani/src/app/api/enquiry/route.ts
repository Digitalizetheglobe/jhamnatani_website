import { NextRequest, NextResponse } from "next/server";

const MDOC_API_URL =
  "https://jhamtani.maksoftbox.com//MDocBoxAPI/MdocAddEnquiryORTeleCalling/";
const MDOC_API_KEY = "74259574-87b7-4083-beac-9070d2b2ed06";
const MDOC_PROJECT_NAME = "Ace Abundance";
const RECIPIENT_EMAIL = "enquiry@jhamtani.com";
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const mobile = String(body.mobile || "").replace(/\D/g, "").slice(-10);
    const email = String(body.email || "").trim();
    const config = String(body.config || "").trim();
    const message = String(body.message || "").trim();
    const source = String(body.source || "ACE Abundance Website").trim();

    if (!name || mobile.length < 10 || !email) {
      return NextResponse.json(
        { ok: false, error: "Name, 10-digit mobile number, and email are required." },
        { status: 400 }
      );
    }

    const parts = name.split(/\s+/);
    const firstName = parts[0] || name;
    const lastName = parts.slice(1).join(" ") || "-";
    const today = new Date().toISOString().split("T")[0];

    const crmParams = new URLSearchParams({
      DataFrom: "T", // E = Enquiry, T = TeleCalling
      ApiKey: MDOC_API_KEY,
      EnquiryDate: today,
      FirstName: firstName,
      LastName: lastName,
      MobileNo: mobile,
      Email: email,
      Source: "Digitals",
      SourceDetail: "Google Ad",
      SourceDescription: source || "ACE Abundance Landing Page",
      Remark: `${config ? `Preferences: ${config}. ` : ""}${message}`.trim(),
      Preferences: config,
      ToEmail: RECIPIENT_EMAIL,
    });

    const emailPayload = {
      _subject: `ACE Abundance Enquiry${config ? ` - ${config}` : ""}`,
      _template: "table",
      Name: name,
      Mobile: mobile,
      Email: email,
      Configuration: config || "Not specified",
      Source: source,
      Consent: "Yes (Authorized DND/NDNC override)",
    };

    const [crmResult, emailResult] = await Promise.allSettled([
      fetch(MDOC_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: crmParams.toString(),
      }).then(async (r) => ({ status: r.status, text: await r.text() })),
      fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(emailPayload),
      }).then(async (r) => ({ status: r.status, text: await r.text() })),
    ]);

    return NextResponse.json({
      ok: true,
      crm: crmResult.status === "fulfilled" ? crmResult.value : { error: "CRM request failed" },
      email: emailResult.status === "fulfilled" ? emailResult.value : { error: "Email request failed" },
    });
  } catch (err) {
    console.error("Enquiry API error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to submit enquiry." },
      { status: 500 }
    );
  }
}
