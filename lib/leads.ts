// Shared rules for the three website forms (used by the browser and by the
// /api/contact route, so both check exactly the same things).

export const LEAD_KINDS = ["host", "partner", "launch"] as const;
export type LeadKind = (typeof LEAD_KINDS)[number];

export const OPTIONS = {
  propertyType: ["bnb", "holiday_home", "apartment", "villa", "hotel", "other"],
  propertyCount: ["1", "2-5", "6+"],
  category: ["restaurant", "boat", "experience", "transfer", "beach", "shop", "other"],
  visit: ["spring_2027", "summer_2027", "autumn_2027", "not_sure"],
} as const;

export type FieldName =
  | "name"
  | "email"
  | "phone"
  | "property"
  | "propertyType"
  | "propertyCount"
  | "business"
  | "category"
  | "website"
  | "visit"
  | "message";

export type FieldSpec = {
  name: FieldName;
  type: "text" | "email" | "tel" | "url" | "select" | "textarea";
  required: boolean;
  max: number;
  options?: readonly string[];
  autoComplete?: string;
};

const F = {
  name: (required: boolean): FieldSpec => ({ name: "name", type: "text", required, max: 100, autoComplete: "name" }),
  email: { name: "email", type: "email", required: true, max: 160, autoComplete: "email" } as FieldSpec,
  phone: { name: "phone", type: "tel", required: false, max: 30, autoComplete: "tel" } as FieldSpec,
  message: { name: "message", type: "textarea", required: false, max: 1500 } as FieldSpec,
};

export const FORM_FIELDS: Record<LeadKind, FieldSpec[]> = {
  host: [
    F.name(true),
    F.email,
    F.phone,
    { name: "property", type: "text", required: true, max: 120, autoComplete: "organization" },
    { name: "propertyType", type: "select", required: true, max: 40, options: OPTIONS.propertyType },
    { name: "propertyCount", type: "select", required: true, max: 10, options: OPTIONS.propertyCount },
    F.message,
  ],
  partner: [
    F.name(true),
    F.email,
    F.phone,
    { name: "business", type: "text", required: true, max: 120, autoComplete: "organization" },
    { name: "category", type: "select", required: true, max: 40, options: OPTIONS.category },
    { name: "website", type: "text", required: false, max: 200, autoComplete: "url" },
    F.message,
  ],
  launch: [
    F.email,
    F.name(false),
    { name: "visit", type: "select", required: false, max: 40, options: OPTIONS.visit },
  ],
};

export type ErrorCode = "required" | "email" | "phone" | "too_long" | "option" | "consent";

const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const PHONE_RE = /^\+?[\d\s().-]{6,30}$/;

export type LeadInput = Record<string, unknown>;
export type LeadData = { kind: LeadKind; lang: "en" | "it"; fields: Partial<Record<FieldName, string>> };

/** Checks a submission. Unknown keys are ignored; strings are trimmed and control characters removed. */
export function validateLead(input: LeadInput):
  | { ok: true; data: LeadData }
  | { ok: false; errors: Partial<Record<FieldName | "consent" | "kind", ErrorCode>> } {
  const errors: Partial<Record<FieldName | "consent" | "kind", ErrorCode>> = {};
  const kind = input.kind as LeadKind;
  if (!LEAD_KINDS.includes(kind)) return { ok: false, errors: { kind: "option" } };
  const lang = input.lang === "it" ? "it" : "en";
  const fields: Partial<Record<FieldName, string>> = {};
  for (const spec of FORM_FIELDS[kind]) {
    const raw = typeof input[spec.name] === "string" ? (input[spec.name] as string) : "";
    // Keep newlines only in the free-text message.
    const cleaned = (spec.type === "textarea" ? raw.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "") : raw.replace(/[\u0000-\u001F\u007F]/g, " ")).trim();
    if (!cleaned) {
      if (spec.required) errors[spec.name] = "required";
      continue;
    }
    if (cleaned.length > spec.max) errors[spec.name] = "too_long";
    else if (spec.type === "email" && !EMAIL_RE.test(cleaned)) errors[spec.name] = "email";
    else if (spec.type === "tel" && !PHONE_RE.test(cleaned)) errors[spec.name] = "phone";
    else if (spec.options && !spec.options.includes(cleaned)) errors[spec.name] = "option";
    else fields[spec.name] = cleaned;
  }
  if (input.consent !== true) errors.consent = "consent";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { kind, lang, fields } };
}
