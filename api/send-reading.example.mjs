/**
 * Server-Side / Edge Worker Email Delivery Example (Resend / Postmark / Webhook)
 * SECURITY: Never hardcode API keys in frontend HTML/JS. Store them in server env vars.
 */

import { buildReadingEmail } from "../scripts/build_reading_email.mjs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_MS = 60_000; // 1 request per 60s per email
const recentRequests = new Map();

export async function handleSendReading(reqBody) {
  const { email, mode, primaryCard, comparisonCard, solarTerm, contextQuestion } = reqBody || {};

  if (!email || !EMAIL_RE.test(email)) {
    return { status: 400, body: { ok: false, error: "Invalid email address format." } };
  }

  const now = Date.now();
  const lastSent = recentRequests.get(email) || 0;
  if (now - lastSent < RATE_LIMIT_MS) {
    return { status: 429, body: { ok: false, error: "Cooldown active. Please wait 60 seconds before resending." } };
  }

  const { subject, html, text } = buildReadingEmail({
    mode,
    primaryCard,
    comparisonCard,
    solarTerm,
    email,
    contextQuestion
  });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Safe degradation when running in local/test environment without an API key
    return {
      status: 200,
      body: {
        ok: true,
        mode: "offline-preview",
        message: "RESEND_API_KEY not configured. Returning generated HTML/text for local preview.",
        subject,
        html,
        text
      }
    };
  }

  // Example Resend API call
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "Stillness & Arcana <readings@yourdomain.com>",
      to: [email],
      subject,
      html,
      text
    })
  });

  if (!res.ok) {
    return { status: 502, body: { ok: false, error: `Upstream provider error (${res.status}).` } };
  }

  recentRequests.set(email, now);
  return { status: 200, body: { ok: true, mode: "queued", message: "Detailed reading queued for delivery." } };
}
