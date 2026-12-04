import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Sends sponsorship inquiries by email through Resend's REST API (no extra package).
 * Required env vars:
 *   RESEND_API_KEY            your Resend key
 *   SPONSORSHIP_TO_EMAIL      where inquiries should land
 *   SPONSORSHIP_FROM_EMAIL    a sender on a domain verified in Resend
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot: pretend success so bots learn nothing.
    if (clean(body.website, 200)) return NextResponse.json({ success: true });

    const name = clean(body.name, 120);
    const company = clean(body.company, 160);
    const email = clean(body.email, 160);
    const phone = clean(body.phone, 40);
    const message = clean(body.message, 4000);

    if (!name || !company || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please complete all required fields with valid details." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.SPONSORSHIP_TO_EMAIL;
    const from = process.env.SPONSORSHIP_FROM_EMAIL;

    if (!apiKey || !to || !from) {
      console.error("Sponsorship form: missing RESEND_API_KEY, SPONSORSHIP_TO_EMAIL or SPONSORSHIP_FROM_EMAIL");
      return NextResponse.json(
        { error: "The inquiry form is not available right now. Please email julie@juliemorganbooks.com." },
        { status: 500 }
      );
    }

    const html = `
      <h2>New sponsorship inquiry: The Forbidden Kiss</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Company / Brand:</strong> ${escapeHtml(company)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone) || "Not provided"}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, "<br/>") || "Not provided"}</p>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Sponsorship inquiry from ${company}`,
        html,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Resend error:", res.status, detail);
      return NextResponse.json(
        { error: "We could not send your inquiry. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Sponsorship inquiry error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
