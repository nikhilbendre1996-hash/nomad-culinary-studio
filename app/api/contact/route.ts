import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  email?: string;
  name?: string;
  subject?: string;
  message?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_TO_EMAIL = "contact@nomadculinarystudio.com";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const email = body.email?.trim();
    const name = body.name?.trim() ?? "Anonymous";
    const subject = body.subject?.trim() || "New contact form submission";
    const message = body.message?.trim() || "";

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "A valid email is required." },
        { status: 400 },
      );
    }

    if (!message) {
      return NextResponse.json(
        { ok: false, error: "Message is required." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { ok: false, error: "Email service is not configured." },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: "Nomad Culinary Studio <onboarding@resend.dev>",
      to: [CONTACT_TO_EMAIL],
      replyTo: email,
      subject,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request." },
      { status: 500 },
    );
  }
}
