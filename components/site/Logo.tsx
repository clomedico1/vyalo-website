// The Vyalo logo (owner, 19 Dec 2026): lowercase "vyalo" in a heavy grotesk
// with a green dot, "CEFALÙ" in spaced capitals beneath. Set in type so it is
// sharp at every size.

export function Logo({
  className = "",
  tone = "dark",
  place = true,
  size = 30,
}: {
  className?: string;
  tone?: "dark" | "light";
  place?: boolean;
  size?: number;
}) {
  return (
    <span
      className={`inline-flex flex-col items-start leading-none select-none ${className}`}
      style={{ fontSize: size }}
      aria-label="Vyalo Cefalù"
      role="img"
    >
      <span
        aria-hidden
        className={`font-display font-extrabold ${tone === "dark" ? "text-ink" : "text-white"}`}
        style={{ letterSpacing: "-0.055em", lineHeight: 0.9 }}
      >
        vyalo
        <span
          className="inline-block rounded-full bg-green align-baseline"
          style={{ width: "0.2em", height: "0.2em", marginLeft: "0.05em" }}
        />
      </span>
      {place && (
        <span
          aria-hidden
          className={`font-sans font-semibold ${tone === "dark" ? "text-muted" : "text-white/60"}`}
          style={{ fontSize: "0.27em", letterSpacing: "0.5em", marginTop: "0.42em", paddingLeft: "0.08em" }}
        >
          CEFALÙ
        </span>
      )}
    </span>
  );
}
