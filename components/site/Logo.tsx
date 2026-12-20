// The Vyalo logo (owner, 19 Dec 2026): lowercase "vyalo" in a heavy grotesk
// with a green dot, the tagline "Trusted Local Intelligence" on one line beneath
// in a smaller, thinner font (owner, 20 Dec 2026, replacing "CEFALÙ"); one
// step bolder, same colour (owner, 20 Dec 2026, later). Set in
// type so it is sharp at every size.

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
      className={`inline-flex flex-col items-center leading-none select-none ${className}`}
      style={{ fontSize: size }}
      aria-label="Vyalo, Trusted Local Intelligence"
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
          className={`font-sans font-normal whitespace-nowrap ${tone === "dark" ? "text-muted" : "text-white/60"}`}
          style={{ fontSize: "0.17em", letterSpacing: "0.02em", lineHeight: 1, marginTop: "0.85em" }}
        >
          Trusted Local Intelligence
        </span>
      )}
    </span>
  );
}
