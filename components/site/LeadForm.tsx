"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { FORM_FIELDS, validateLead, type ErrorCode, type LeadKind } from "../../lib/leads";
import { SUPPORT_EMAIL, type Lang } from "../../lib/site";
import type { HomeCopy } from "../../content/home";
import { Icon } from "./Icon";

type Status = "idle" | "sending" | "done" | "rate" | "network" | "unavailable";

export function LeadForm({
  kind,
  lang,
  copy,
  privacyHref,
  tone = "light",
}: {
  kind: LeadKind;
  lang: Lang;
  copy: HomeCopy["form"];
  privacyHref: string;
  tone?: "light" | "card";
}) {
  const uid = useId();
  const started = useRef<number>(0);
  const formRef = useRef<HTMLFormElement | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<string, ErrorCode>>>({});

  useEffect(() => {
    started.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "done") statusRef.current?.focus();
  }, [status]);

  const fields = FORM_FIELDS[kind];
  const id = (name: string) => `${uid}-${kind}-${name}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: Record<string, unknown> = { kind, lang, consent: fd.get("consent") === "on", fax: fd.get("fax") ?? "", elapsed: Date.now() - started.current };
    for (const f of fields) payload[f.name] = String(fd.get(f.name) ?? "");

    const check = validateLead(payload);
    if ("errors" in check) {
      setErrors(check.errors);
      const first = [...fields.map((f) => f.name), "consent"].find((n) => (check.errors as Record<string, unknown>)[n]);
      if (first) (form.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, ErrorCode> };
      if (res.ok && body.ok) {
        setStatus("done");
        form.reset();
        return;
      }
      if (body.fields) setErrors(body.fields);
      setStatus(body.error === "rate" ? "rate" : body.error === "unavailable" ? "unavailable" : body.fields ? "idle" : "network");
    } catch {
      setStatus("network");
    }
  }

  if (status === "done") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-4 rounded-2xl bg-green-soft p-6 outline-none">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green text-white">
          <Icon name="tick" className="h-5 w-5" strokeWidth={2.4} />
        </span>
        <p className="text-[17px] font-semibold leading-snug text-ink">{copy.success[kind]}</p>
        <button
          type="button"
          onClick={() => {
            started.current = Date.now();
            setStatus("idle");
          }}
          className="text-[14px] font-semibold text-green-deep underline underline-offset-4"
        >
          {copy.again}
        </button>
      </div>
    );
  }

  const inputBase =
    "block w-full rounded-xl border bg-white px-3.5 text-[16px] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] focus:border-green focus:outline-none focus:ring-4 focus:ring-green/15";
  const consentText = copy.consent[kind];
  const joins = consentText.endsWith("'");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2" aria-busy={status === "sending"}>
      {fields.map((f) => {
        const err = errors[f.name];
        const label = f.name === "name" && !f.required ? copy.optionalName : copy.labels[f.name];
        const wide = kind === "launch" || !["phone", "property", "business", "propertyType", "propertyCount"].includes(f.name);
        const common = {
          id: id(f.name),
          name: f.name,
          required: f.required,
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${id(f.name)}-err` : undefined,
        } as const;
        const border = err ? "border-red-500" : "border-line";
        return (
          <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
            <label htmlFor={id(f.name)} className="mb-1.5 block text-[14px] font-semibold text-ink-2">
              {label}
            </label>
            {f.type === "select" ? (
              <div className="relative">
                <select {...common} defaultValue="" className={`${inputBase} ${border} h-12 appearance-none pr-10`}>
                  <option value="" disabled={f.required}>
                    {copy.choose}
                  </option>
                  {f.options!.map((o) => (
                    <option key={o} value={o}>
                      {copy.options[f.name]?.[o] ?? o}
                    </option>
                  ))}
                </select>
                <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m5 7.5 5 5 5-5" />
                </svg>
              </div>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={3} maxLength={f.max} className={`${inputBase} ${border} min-h-[96px] py-3`} />
            ) : (
              <input
                {...common}
                type={f.type}
                maxLength={f.max}
                autoComplete={f.autoComplete}
                inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
                autoCapitalize={f.type === "email" || f.name === "website" ? "off" : undefined}
                spellCheck={f.type === "email" || f.name === "website" ? false : undefined}
                className={`${inputBase} ${border} h-12`}
              />
            )}
            {err && (
              <p id={`${id(f.name)}-err`} className="mt-1.5 text-[13px] font-medium text-red-600">
                {copy.errors[err]}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("fax")}>Fax</label>
        <input id={id("fax")} name="fax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id("consent")}-err` : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-green"
          />
          <label htmlFor={id("consent")} className="text-[14px] leading-relaxed text-ink-2">
            {consentText}
            {joins ? "" : " "}
            <a href={privacyHref} className="font-semibold text-green-deep underline underline-offset-2">
              {copy.privacyLink}
            </a>
            .
          </label>
        </div>
        {errors.consent && (
          <p id={`${id("consent")}-err`} className="mt-1.5 pl-8 text-[13px] font-medium text-red-600">
            {copy.errors.consent}
          </p>
        )}
      </div>

      <div className="sm:col-span-2" aria-live="polite">
        {Object.keys(errors).length > 0 && <p className="mb-3 text-[14px] font-medium text-red-600">{copy.errors.summary}</p>}
        {status === "rate" && <p className="mb-3 text-[14px] font-medium text-red-600">{copy.errors.rate}</p>}
        {status === "network" && <p className="mb-3 text-[14px] font-medium text-red-600">{copy.errors.network}</p>}
        {status === "unavailable" && (
          <p className="mb-3 text-[14px] font-medium text-ink-2">
            {copy.errors.unavailable}{" "}
            <a className="font-semibold text-green-deep underline underline-offset-2" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className={`group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15.5px] font-semibold transition-[transform,background-color,opacity] hover:-translate-y-px disabled:opacity-70 sm:w-auto ${
            tone === "card" ? "bg-green-deep text-white hover:bg-green" : "bg-ink text-white"
          }`}
        >
          {status === "sending" ? copy.sending : copy.submit[kind]}
          {status !== "sending" && <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />}
        </button>
      </div>
    </form>
  );
}
