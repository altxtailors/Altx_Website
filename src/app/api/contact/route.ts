import nodemailer from "nodemailer";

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

async function sendAdminEmail(entry: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return { emailed: false, reason: "no_email_credentials" };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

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
    await transporter.sendMail({
      from: `"ALTX Tailors" <${user}>`,
      to: ADMIN_EMAIL,
      replyTo: entry.email,
      subject: `New enquiry from ${entry.name} — ALTX Tailors`,
      html,
    });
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

  const emailResult = await sendAdminEmail({ name, email, phone, service, message });

  if (!emailResult.emailed) {
    return Response.json(
      { ok: false, error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }

  return Response.json({
    ok: true,
    emailed: true,
    message: "Thank you! Your enquiry has been received. We'll be in touch shortly.",
  });
}