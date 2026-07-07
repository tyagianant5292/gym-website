import { site } from "./site";
import type { Inquiry } from "./db";

/**
 * Brevo (Sendinblue) transactional email notification.
 * BREVO_API_KEY na ho to yeh silently skip karega (console pe log karke),
 * taaki form fir bhi kaam kare.
 *
 * NOTE: Brevo me sender email VERIFIED hona chahiye (Brevo dashboard →
 * Senders). NOTIFY_FROM_EMAIL usi verified sender pe set karo.
 */

const apiKey = process.env.BREVO_API_KEY;

const FROM_EMAIL = process.env.NOTIFY_FROM_EMAIL ?? site.notifyEmail;
const FROM_NAME = process.env.NOTIFY_FROM_NAME ?? site.name;
const TO_EMAIL = process.env.NOTIFY_TO ?? site.notifyEmail;

export const emailEnabled = Boolean(apiKey);

export async function sendInquiryEmail(data: Inquiry): Promise<void> {
  if (!apiKey) {
    console.log("[email] BREVO_API_KEY missing — new inquiry:", data);
    return;
  }

  const subject = `💪 New lead: ${data.name}${data.plan ? ` (${data.plan})` : ""}`;

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: FROM_NAME, email: FROM_EMAIL },
      to: [{ email: TO_EMAIL }],
      replyTo: data.email ? { email: data.email, name: data.name } : undefined,
      subject,
      htmlContent: renderHtml(data),
      textContent: renderText(data),
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Brevo send failed (${res.status}): ${detail.slice(0, 300)}`);
  }
}

function row(label: string, value?: string) {
  if (!value) return "";
  return `<tr>
    <td style="padding:6px 16px 6px 0;color:#71717a;font-size:13px;white-space:nowrap;vertical-align:top">${label}</td>
    <td style="padding:6px 0;color:#111;font-size:14px;font-weight:600">${escapeHtml(value)}</td>
  </tr>`;
}

function renderHtml(d: Inquiry) {
  return `<!doctype html>
<html><body style="margin:0;background:#f4f4f5;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;padding:24px">
  <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7">
    <div style="background:#0a0a0b;padding:20px 28px">
      <span style="color:#f97316;font-size:20px;font-weight:800;letter-spacing:.5px">${escapeHtml(site.name).toUpperCase()}</span>
      <div style="color:#a1a1aa;font-size:12px;margin-top:2px">New website inquiry</div>
    </div>
    <div style="padding:24px 28px">
      <p style="margin:0 0 16px;color:#111;font-size:15px">You&apos;ve got a new lead from the website 👇</p>
      <table style="width:100%;border-collapse:collapse">
        ${row("Name", d.name)}
        ${row("Phone", d.phone)}
        ${row("Email", d.email)}
        ${row("Interested in", d.plan)}
        ${row("Message", d.message)}
      </table>
      <a href="tel:${escapeHtml(d.phone)}" style="display:inline-block;margin-top:20px;background:#f97316;color:#000;text-decoration:none;font-weight:700;padding:11px 22px;border-radius:999px;font-size:14px">Call ${escapeHtml(d.name)}</a>
    </div>
  </div>
</body></html>`;
}

function renderText(d: Inquiry) {
  return [
    `New ${site.name} inquiry`,
    "----------------------",
    `Name:    ${d.name}`,
    `Phone:   ${d.phone}`,
    d.email ? `Email:   ${d.email}` : "",
    d.plan ? `Plan:    ${d.plan}` : "",
    d.message ? `Message: ${d.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
