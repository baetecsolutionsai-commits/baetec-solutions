import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT = "info@baetecsolutions.com";

function senderAddress() {
  // SMTP_FROM is the public-facing business address (info@baetecsolutions.com).
  // SMTP_USER is the Gmail account used only for authentication.
  return `"BaeTec Solutions" <${process.env.SMTP_FROM ?? process.env.SMTP_USER}>`;
}

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT ?? "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = process.env.SMTP_SECURE === "true";

  if (!host || !user || !pass) {
    throw new Error(
      "SMTP configuration missing. Set SMTP_HOST, SMTP_USER, SMTP_PASS in .env.local"
    );
  }

  console.log(
    `[contact] SMTP transporter — host=${host} port=${port} ` +
    `auth=${user} from=${process.env.SMTP_FROM ?? user}`
  );

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: { rejectUnauthorized: false },
  });
}

export async function POST(req: NextRequest) {
  console.log("[contact] ── POST /api/contact ──────────────────────────");

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    console.error("[contact] Failed to parse request body");
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, company, service, message } = body;
  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "full",
    timeStyle: "short",
  }) + " ET";

  console.log("[contact] Submission:", { name, email, company, service, submittedAt });

  // ── Validation ────────────────────────────────────────────────────────────
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    console.warn("[contact] Validation failed — missing required fields");
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    console.warn("[contact] Validation failed — invalid email:", email);
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  // ── SMTP setup ────────────────────────────────────────────────────────────
  let transporter: ReturnType<typeof nodemailer.createTransport>;
  try {
    transporter = createTransporter();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[contact] Transporter creation failed:", msg);
    return NextResponse.json(
      { error: "Email service not configured. " + msg },
      { status: 500 }
    );
  }

  // ── Email 1: Internal notification to BaeTec ──────────────────────────────
  const notificationHtml = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>New BaeTec Project Inquiry</title></head>
<body style="margin:0;padding:0;background:#0a0f1a;font-family:Arial,Helvetica,sans-serif;">
<div style="max-width:620px;margin:32px auto;border:1px solid #1e2d40;border-radius:14px;overflow:hidden;">

  <!-- Header -->
  <div style="background:#111827;padding:28px 36px;border-bottom:2px solid #b7ff00;">
    <p style="margin:0 0 6px;font-size:11px;color:#6b7280;letter-spacing:.12em;text-transform:uppercase;">BaeTec Solutions — New Inquiry</p>
    <h1 style="margin:0;font-size:22px;color:#b7ff00;font-weight:700;">New BaeTec Project Inquiry</h1>
    <p style="margin:6px 0 0;font-size:12px;color:#6b7280;">Submitted: ${escHtml(submittedAt)}</p>
  </div>

  <!-- Client details -->
  <div style="background:#0d1421;padding:28px 36px;">
    <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
      <tr style="border-bottom:1px solid #1e2d40;">
        <td style="padding:11px 0;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;width:130px;">Client Name</td>
        <td style="padding:11px 0;font-size:15px;color:#f0f6ff;font-weight:700;">${escHtml(name)}</td>
      </tr>
      <tr style="border-bottom:1px solid #1e2d40;">
        <td style="padding:11px 0;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;">Client Email</td>
        <td style="padding:11px 0;font-size:15px;">
          <a href="mailto:${escHtml(email)}" style="color:#b7ff00;text-decoration:none;">${escHtml(email)}</a>
        </td>
      </tr>
      <tr style="border-bottom:1px solid #1e2d40;">
        <td style="padding:11px 0;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;">Company</td>
        <td style="padding:11px 0;font-size:15px;color:#f0f6ff;">${escHtml(company || "—")}</td>
      </tr>
      <tr style="border-bottom:1px solid #1e2d40;">
        <td style="padding:11px 0;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;">Service Needed</td>
        <td style="padding:11px 0;font-size:15px;color:#f0f6ff;">${escHtml(service || "Not specified")}</td>
      </tr>
      <tr>
        <td style="padding:11px 0;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;">Submitted</td>
        <td style="padding:11px 0;font-size:14px;color:#9ca3af;">${escHtml(submittedAt)}</td>
      </tr>
    </table>

    <!-- Project details -->
    <p style="margin:0 0 10px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;">Project Details</p>
    <div style="background:#0a0f1a;border:1px solid #1e2d40;border-left:3px solid #b7ff00;border-radius:8px;padding:18px 20px;font-size:14px;color:#d1d9e6;line-height:1.8;white-space:pre-wrap;">${escHtml(message)}</div>
  </div>

  <!-- Reply CTA -->
  <div style="background:#111827;padding:20px 36px;border-top:1px solid #1e2d40;text-align:center;">
    <a href="mailto:${escHtml(email)}?subject=Re: Your BaeTec Project Inquiry" style="display:inline-block;background:#b7ff00;color:#030712;font-weight:700;font-size:13px;padding:10px 28px;border-radius:8px;text-decoration:none;">Reply to Client</a>
    <p style="margin:12px 0 0;font-size:11px;color:#4b5563;">Submitted via baetecsolutions.com contact form</p>
  </div>

</div>
</body>
</html>`;

  // Plain-text fallback for Email 1
  const notificationText =
    `NEW BAETEC PROJECT INQUIRY\n` +
    `==========================\n\n` +
    `Submitted:      ${submittedAt}\n\n` +
    `Client Name:    ${name}\n` +
    `Client Email:   ${email}\n` +
    `Company:        ${company || "—"}\n` +
    `Service Needed: ${service || "Not specified"}\n\n` +
    `PROJECT DETAILS\n` +
    `---------------\n` +
    `${message}\n\n` +
    `--\nSent via baetecsolutions.com`;

  // ── Email 2: Confirmation auto-reply to the client ────────────────────────
  const autoReplyHtml = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>We received your request — BaeTec Solutions</title></head>
<body style="margin:0;padding:0;background:#0a0f1a;font-family:Arial,Helvetica,sans-serif;">
<div style="max-width:620px;margin:32px auto;border:1px solid #1e2d40;border-radius:14px;overflow:hidden;">

  <!-- Header -->
  <div style="background:#111827;padding:28px 36px;border-bottom:2px solid #b7ff00;">
    <p style="margin:0 0 6px;font-size:11px;color:#6b7280;letter-spacing:.12em;text-transform:uppercase;">BaeTec Solutions</p>
    <h1 style="margin:0;font-size:22px;color:#b7ff00;font-weight:700;">We received your request ✓</h1>
  </div>

  <!-- Body -->
  <div style="background:#0d1421;padding:32px 36px;">
    <p style="margin:0 0 18px;font-size:16px;color:#f0f6ff;">Hi ${escHtml(name)},</p>

    <p style="margin:0 0 16px;font-size:15px;color:#9ca3af;line-height:1.8;">
      Thank you for reaching out to <strong style="color:#f0f6ff;">BaeTec Solutions</strong>.
      We have received your project request${service ? ` regarding <strong style="color:#f0f6ff;">${escHtml(service)}</strong>` : ""} and our team will review your needs carefully.
    </p>

    <p style="margin:0 0 24px;font-size:15px;color:#9ca3af;line-height:1.8;">
      We will contact you at <strong style="color:#b7ff00;">${escHtml(email)}</strong> to discuss the next steps and build a solution tailored to your business.
    </p>

    <!-- What to expect box -->
    <div style="background:#0a0f1a;border:1px solid #1e2d40;border-radius:10px;padding:22px 24px;margin-bottom:24px;">
      <p style="margin:0 0 14px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.1em;">What happens next</p>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:7px 0;vertical-align:top;width:28px;font-size:18px;">📋</td>
          <td style="padding:7px 0;font-size:14px;color:#d1d9e6;line-height:1.6;">We review your project requirements and goals</td>
        </tr>
        <tr>
          <td style="padding:7px 0;vertical-align:top;font-size:18px;">🤝</td>
          <td style="padding:7px 0;font-size:14px;color:#d1d9e6;line-height:1.6;">We reach out to schedule a strategy call</td>
        </tr>
        <tr>
          <td style="padding:7px 0;vertical-align:top;font-size:18px;">🚀</td>
          <td style="padding:7px 0;font-size:14px;color:#d1d9e6;line-height:1.6;">We deliver a clear plan and honest assessment</td>
        </tr>
      </table>
    </div>

    <!-- Submitted summary -->
    <div style="background:#0a0f1a;border:1px solid #1e2d40;border-radius:8px;padding:16px 20px;margin-bottom:28px;">
      <p style="margin:0 0 10px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;">Your submission</p>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:5px 0;font-size:12px;color:#6b7280;width:110px;">Service</td>
          <td style="padding:5px 0;font-size:13px;color:#d1d9e6;">${escHtml(service || "Not specified")}</td>
        </tr>
        <tr>
          <td style="padding:5px 0;font-size:12px;color:#6b7280;">Received</td>
          <td style="padding:5px 0;font-size:13px;color:#d1d9e6;">${escHtml(submittedAt)}</td>
        </tr>
      </table>
    </div>

    <p style="margin:0;font-size:14px;color:#6b7280;line-height:1.7;">
      Best regards,<br>
      <strong style="color:#f0f6ff;font-size:15px;">The BaeTec Solutions Team</strong><br>
      <a href="mailto:info@baetecsolutions.com" style="color:#b7ff00;font-size:13px;text-decoration:none;">info@baetecsolutions.com</a>
    </p>
  </div>

  <!-- Footer -->
  <div style="background:#111827;padding:16px 36px;border-top:1px solid #1e2d40;text-align:center;">
    <p style="margin:0;font-size:11px;color:#4b5563;">
      © ${new Date().getFullYear()} BaeTec Solutions · 
      <a href="https://baetecsolutions.com" style="color:#6b7280;text-decoration:none;">baetecsolutions.com</a>
    </p>
  </div>

</div>
</body>
</html>`;

  // Plain-text fallback for Email 2
  const autoReplyText =
    `Hi ${name},\n\n` +
    `Thank you for reaching out to BaeTec Solutions.\n\n` +
    `We have received your project request${service ? ` regarding ${service}` : ""} and our team will review your needs carefully.\n\n` +
    `We will contact you at ${email} to discuss the next steps and build a solution tailored to your business.\n\n` +
    `WHAT HAPPENS NEXT\n` +
    `- We review your project requirements and goals\n` +
    `- We reach out to schedule a strategy call\n` +
    `- We deliver a clear plan and honest assessment\n\n` +
    `Submission received: ${submittedAt}\n\n` +
    `Best regards,\n` +
    `The BaeTec Solutions Team\n` +
    `info@baetecsolutions.com\n` +
    `https://baetecsolutions.com`;

  // ── Send both emails — success only if BOTH succeed ───────────────────────
  try {
    console.log(`[contact] Sending notification → ${RECIPIENT}`);
    const notifResult = await transporter.sendMail({
      from: senderAddress(),
      to: RECIPIENT,
      replyTo: email,
      subject: "New BaeTec Project Inquiry",
      html: notificationHtml,
      text: notificationText,
    });
    console.log("[contact] Notification sent. MessageId:", notifResult.messageId);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[contact] Notification email FAILED:", msg);
    return NextResponse.json(
      { error: "We could not deliver your message. Please email us directly at info@baetecsolutions.com" },
      { status: 500 }
    );
  }

  try {
    console.log(`[contact] Sending auto-reply → ${email}`);
    const replyResult = await transporter.sendMail({
      from: senderAddress(),
      to: email,
      subject: "We received your request — BaeTec Solutions",
      html: autoReplyHtml,
      text: autoReplyText,
    });
    console.log("[contact] Auto-reply sent.    MessageId:", replyResult.messageId);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[contact] Auto-reply email FAILED:", msg);
    // Notification already delivered — still return success, but log the failure
    console.warn("[contact] Notification was delivered but auto-reply failed for:", email);
  }

  console.log("[contact] ── Flow complete — returning 200 ─────────────");
  return NextResponse.json({ success: true, message: "Message sent successfully." });
}

function escHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
