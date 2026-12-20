// Owner decision (20 Dec 2026, option A): no forms on the site. Each sign-up
// opens the visitor's own email app with a message to hello@vyalo.it already
// started (subject and a short template); the address is also shown as text.
// Nothing is sent or stored by this website.

import { SUPPORT_EMAIL } from "../../lib/site";
import type { HomeCopy, LeadKind } from "../../content/home";
import { Icon } from "./Icon";

export function EmailCta({
  kind,
  copy,
  privacyHref,
}: {
  kind: LeadKind;
  copy: HomeCopy["email"];
  privacyHref: string;
}) {
  const href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(copy.subject[kind])}&body=${encodeURIComponent(copy.body[kind])}`;
  return (
    <div>
      <p className="text-[15px] font-semibold text-ink">{copy.include}</p>
      <ul className="mt-3 space-y-2">
        {copy.details[kind].map((d) => (
          <li key={d} className="flex items-start gap-2.5 text-[15px] leading-snug text-ink-2">
            <span className="mt-[3px] text-green">
              <Icon name="check" className="h-4 w-4" />
            </span>
            {d}
          </li>
        ))}
      </ul>
      <a
        href={href}
        className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15.5px] font-semibold text-white transition-transform hover:-translate-y-px"
      >
        {copy.button[kind]}
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
      </a>
      <p className="mt-4 text-center text-[14px] text-ink-2">
        {copy.or}{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-green-deep underline underline-offset-4 select-all">
          {SUPPORT_EMAIL}
        </a>
      </p>
      <p className="mt-1.5 text-center text-[13.5px] text-muted">{copy.note[kind]}</p>
      <p className="mt-4 text-center text-[12.5px] text-muted">
        {copy.privacy}{" "}
        <a href={privacyHref} className="underline underline-offset-2">
          {copy.privacyLink}
        </a>
        .
      </p>
    </div>
  );
}
