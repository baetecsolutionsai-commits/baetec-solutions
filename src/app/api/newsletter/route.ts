import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT = "info@baetecsolutions.com";

function senderAddress() {
  return `"BaeTec Solutions" <${process.env.SMTP_FROM ?? process.env.SMTP_USER}>`;
}

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT ?? "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = process.env.SMTP_SECURE === "true";

  if (!host || !user || !pass) {
    throw new Error("SMTP configuration missing.");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: { rejectUnauthorized: false },
  });
}

export async function POST(req: NextRequest) {
  console.log("[newsletter] POST /api/newsletter received");

  let body: { email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { email } = body;
  console.log("[newsletter] Subscriber email:", email);

  if (!email?.trim()) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  let transporter: ReturnType<typeof nodemailer.createTransport>;
  try {
    transporter = createTransporter();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[newsletter] Transporter creation failed:", msg);
    return NextResponse.json({ error: "Email service not configured." }, { status: 500 });
  }

  try {
    // Notify BaeTec of new subscriber
    const notifResult = await transporter.sendMail({
      from: senderAddress(),
      to: RECIPIENT,
      subject: `[BaeTec Newsletter] New subscriber: ${email}`,
      text: `New newsletter subscriber:\n\nEmail: ${email}\n\nTime: ${new Date().toISOString()}`,
      html: `<p>New newsletter subscriber: <strong>${email}</strong></p><p>Time: ${new Date().toISOString()}</p>`,
    });
    console.log("[newsletter] Notification sent. MessageId:", notifResult.messageId);

    // Confirmation to subscriber
    const confirmResult = await transporter.sendMail({
      from: senderAddress(),
      to: email,
      subject: "You're subscribed – BaeTec Solutions",
      text: `Thanks for subscribing to BaeTec Solutions automation insights!\n\nYou'll receive updates on AI automation, workflow tips, and industry news.\n\nBaeTec Solutions\ninfo@baetecsolutions.com`,
      html: `<div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;padding:32px;background:#0d1117;color:#e6edf3;border-radius:12px;border:1px solid #30363d;">
        <h2 style="color:#b7ff00;margin-top:0;">You're subscribed! ✓</h2>
        <p style="color:#8b949e;">Thanks for joining the BaeTec Solutions mailing list. You'll receive automation insights, workflow tips, and industry news.</p>
        <p style="color:#8b949e;font-size:13px;">– BaeTec Solutions Team<br><a href="mailto:info@baetecsolutions.com" style="color:#b7ff00;">info@baetecsolutions.com</a></p>
      </div>`,
    });
    console.log("[newsletter] Confirmation sent. MessageId:", confirmResult.messageId);

    return NextResponse.json({ success: true, message: "Subscribed successfully." });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[newsletter] Failed to send email:", msg);
    return NextResponse.json({ error: "Failed to subscribe. Please try again." }, { status: 500 });
  }
}
