import type React from "react";
export function Eyebrow({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "light" }) {
  return (
    <p className={`mb-3 text-[13px] font-bold uppercase tracking-[0.16em] ${tone === "green" ? "text-green-deep" : "text-green"}`}>{children}</p>
  );
}

/** Headline with the brand's green full stop, echoing the logo dot. */
export function Title({ children, as: Tag = "h2", className = "", tone = "dark" }: { children: string; as?: "h1" | "h2"; className?: string; tone?: "dark" | "light" }) {
  return (
    <Tag className={`font-display font-extrabold tracking-[-0.035em] ${tone === "dark" ? "text-ink" : "text-white"} ${className}`} style={{ textWrap: "balance" } as React.CSSProperties}>
      {children}
      <span className="text-green">.</span>
    </Tag>
  );
}
