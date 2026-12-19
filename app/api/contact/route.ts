import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { FORM_FIELDS, validateLead, type LeadData } from "../../../lib/leads";
import { SUPPORT_EMAIL } from "../../../lib/site";

// Website form submissions are emailed to Vyalo. Nothing is stored here.
//
// Email delivery is configured only through Vercel environment variables
// (never in code). Either:
//   RESEND_API_KEY (+ CONTACT_FROM on a domain verified in Resend), or
//   SMTP_HOST, SMTP_PORT (default 465), SMTP_USER, SMTP_PASS (+ optional CONTACT_FROM).
// CONTACT_TO defaults to hello@vyalo.it.
// Without either, the route answers 503 and the form shows the email address instead.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 12_000;
const MIN_FILL_MS = 2_500;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const KIND_LABEL = { host: "New host", partner: "New partner", launch: "Launch list" } as const;
const FIELD_LABEL: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  property: "Property",
  propertyType: "Property type",
  propertyCount: "Number of properties",
  business: "Business",
  category: "Category",
  website: "Website / Instagram",
  visit: "Visiting",
  message: "Message",
};

function composeEmail({ kind, lang, fields }: LeadData) {
  const headline = fields.property || fields.business || fields.name || fields.email || "";
  const subject = `[vyalo.it] ${KIND_LABEL[kind]}: ${headline}`.replace(/[\r\n]+/g, " ").slice(0, 150);
  const lines = FORM_FIELDS[kind]
    .filter((spec) => fields[spec.name])
    .map((spec) => (spec.name === "message" ? `\n${FIELD_LABEL.message}:\n${fields.message}` : `${FIELD_LABEL[spec.name]}: ${fields[spec.name]}`));
  const text = [
    `${KIND_LABEL[kind]} from the vyalo.it website (${lang === "it" ? "Italian" : "English"} page).`,
    "",
    ...lines,
    "",
    "The sender agreed to be contacted about this request (privacy notice on vyalo.it).",
  ].join("\n");
  return { subject, text, replyTo: fields.email };
}

async function deliver(mail: { subject: string; text: string; replyTo?: string }): Promise<boolean> {
  const to = process.env.CONTACT_TO || SUPPORT_EMAIL;
  if (process.env.RESEND_API_KEY) {
    const from = process.env.CONTACT_FROM;
    if (!from) return false;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: mail.subject, text: mail.text, ...(mail.replyTo ? { reply_to: mail.replyTo } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  }
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      socketTimeout: 10_000,
    });
    await transport.sendMail({ from: process.env.CONTACT_FROM || SMTP_USER, to, subject: mail.subject, text: mail.text, replyTo: mail.replyTo });
    return true;
  }
  return false;
}

export async function POST(request: Request) {
  // Same-origin only.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* "null" or malformed */
    }
    if (!host || originHost !== host) return NextResponse.json({ ok: false, error: "origin" }, { status: 403 });
  }

  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY) return NextResponse.json({ ok: false, error: "invalid" }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return NextResponse.json({ ok: false, error: "invalid" }, { status: 413 });
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("shape");
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Bots: a filled hidden field or an instant submit gets a quiet "ok" and nothing is sent.
  if ((typeof body.fax === "string" && body.fax.trim()) || typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  const result = validateLead(body);
  if ("errors" in result) return NextResponse.json({ ok: false, error: "invalid", fields: result.errors }, { status: 422 });
  const { data } = result;

  try {
    const sent = await deliver(composeEmail(data));
    if (!sent) return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
    console.info(`[contact] delivered kind=${data.kind}`);
    return NextResponse.json({ ok: true });
  } catch {
    console.error(`[contact] delivery failed kind=${data.kind}`);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
}
