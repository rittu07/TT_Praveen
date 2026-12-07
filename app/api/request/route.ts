import { NextResponse } from "next/server";
import { requestCategories } from "@/content/site";
import { escapeHtml, mailConfig, sendMail } from "@/lib/mail";

/**
 * Receives a constituent request and emails it to the MLA's office.
 * If email is not set up: development logs the request; production refuses it (503)
 * so no resident is shown a reference number for a request nobody received.
 */

// Light flood protection: at most 5 requests per IP in 10 minutes (per server instance).
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  // Honeypot: a hidden field people never see. Bots that fill it get a quiet success.
  if (str(body.website, 200)) {
    return NextResponse.json({ reference: "VLV-000000" });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const name = str(body.name, 120);
  const phone = str(body.phone, 20).replace(/[\s-]/g, "");
  const area = str(body.area, 120);
  const category = str(body.category, 40);
  const message = str(body.message, 3000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "required";
  if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) errors.phone = "invalid";
  if (area.length < 2) errors.area = "required";
  if (!requestCategories.some((c) => c.value === category)) errors.category = "required";
  if (message.length < 10) errors.message = "too_short";

  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "validation", fields: errors }, { status: 422 });
  }

  const reference = `VLV-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const received = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const cat = requestCategories.find((c) => c.value === category)!.label;
  const phone10 = phone.slice(-10);

  const config = mailConfig();
  if (!config) {
    if (process.env.NODE_ENV === "production") {
      console.error("[request] Email is not configured; request refused.", reference);
      return NextResponse.json({ error: "not_configured" }, { status: 503 });
    }
    console.log("[request] (email not configured, dev only)", JSON.stringify({ reference, name, phone, area, category, message }));
    return NextResponse.json({ reference });
  }

  const rows: [string, string][] = [
    ["Reference", reference],
    ["Received", `${received} IST`],
    ["Name", name],
    ["Mobile", `+91 ${phone10}`],
    ["Area / village", area],
    ["Category", `${cat.en} / ${cat.ta}`],
  ];

  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nRequest:\n${message}\n\nReply by calling the resident on +91 ${phone10}. Quote ${reference} when following up.`;

  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#111a14;max-width:600px">
  <div style="height:5px;background:linear-gradient(to right,#f7931e 0 33%,#ffffff 33% 66%,#138808 66%)"></div>
  <h2 style="margin:16px 0 4px">New request ${escapeHtml(reference)}</h2>
  <p style="margin:0 0 16px;color:#5b665f">From the Vilavancode MLA website</p>
  <table cellpadding="6" style="border-collapse:collapse">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="color:#5b665f;vertical-align:top">${k}</td><td><strong>${
            k === "Mobile" ? `<a href="tel:+91${phone10}">${escapeHtml(v)}</a>` : escapeHtml(v)
          }</strong></td></tr>`,
      )
      .join("")}
  </table>
  <h3 style="margin:20px 0 6px">Request</h3>
  <p style="white-space:pre-wrap;margin:0;padding:12px;background:#fff1df;border-radius:8px">${escapeHtml(message)}</p>
</div>`;

  try {
    await sendMail(config, {
      subject: `[${reference}] ${cat.en}: ${area}`,
      text,
      html,
    });
  } catch (err) {
    console.error("[request] Email delivery failed", reference, err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ reference });
}
