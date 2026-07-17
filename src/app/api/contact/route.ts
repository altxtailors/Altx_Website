import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
};

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "altxtailors@gmail.com";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Sends an email to the admin using Resend if a RESEND_API_KEY is configured.
 * If no key is present the message is still safely stored in the database and
 * the request succeeds, so the contact form never breaks.
 */
async function sendAdminEmail(entry: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { emailed: false, reason: "no_email_provider" };
  }

  const from = process.env.RESEND_FROM || "ALTX Tailors <onboarding@resend.dev>";

  const html = `
    <div style="font-family: Georgia, serif; color:#1b2440;">
      <h2 style="color:#1b2440;">New enquiry — ALTX Tailors</h2>
      <p><strong>Name:</strong> ${entry.name}</p>
      <p><strong>Email:</strong> ${entry.email}</p>
      <p><strong>Phone:</strong> ${entry.phone || "—"}</p>
      <p><strong>Service:</strong> ${entry.service || "—"}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap;">${entry.message}</p>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [ADMIN_EMAIL],
        reply_to: entry.email,
        subject: `New enquiry from ${entry.name} — ALTX Tailors`,
        html,
      }),
    });

    if (!res.ok) {
      return { emailed: false, reason: "provider_error" };
    }
    return { emailed: true };
  } catch {
    return { emailed: false, reason: "provider_exception" };
  }
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const service = (body.service || "").trim();
  const message = (body.message || "").trim();

  if (!name || !email || !message) {
    return Response.json(
      { ok: false, error: "Please provide your name, email and a message." },
      { status: 400 }
    );
  }

  if (!isEmail(email)) {
    return Response.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  try {
    await db.insert(contactMessages).values({
      name,
      email,
      phone: phone || null,
      service: service || null,
      message,
    });
  } catch {
    return Response.json(
      { ok: false, error: "Could not save your message. Please try again." },
      { status: 500 }
    );
  }

  const emailResult = await sendAdminEmail({ name, email, phone, service, message });

  return Response.json({
    ok: true,
    emailed: emailResult.emailed,
    message: "Thank you! Your enquiry has been received. We'll be in touch shortly.",
  });
}
