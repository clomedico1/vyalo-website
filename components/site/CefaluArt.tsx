// Stylised Cefalù waterfront: La Rocca, the old town, the twin Norman towers
// of the Duomo and the sea. Pure SVG, scales to any width without overflow.

const HOUSES: [number, number, number, string][] = (() => {
  // x, width, height, tone (deterministic)
  const tones = ["#efe5d1", "#e8dcc4", "#f3ead9", "#e2d4b8", "#ecdfc8"];
  const out: [number, number, number, string][] = [];
  let x = 250;
  let i = 0;
  while (x < 1290) {
    const w = 26 + ((i * 37) % 30);
    const nearDuomo = x > 560 && x < 780;
    const h = (nearDuomo ? 44 : 22) + ((i * 53) % 26) - Math.max(0, (x - 1050) / 14);
    out.push([x, w, Math.max(14, h), tones[i % tones.length]]);
    x += w - 3;
    i += 1;
  }
  return out;
})();

export function CefaluArt({ className = "" }: { className?: string }) {
  const base = 196;
  return (
    <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" className={`block h-full w-full ${className}`} aria-hidden focusable="false">
      <defs>
        <linearGradient id="vy-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9dccd" />
          <stop offset="1" stopColor="#a9c4b0" />
        </linearGradient>
        <linearGradient id="vy-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc3c2" />
          <stop offset="1" stopColor="#3f9aa0" />
        </linearGradient>
        <linearGradient id="vy-tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#eadcbf" />
          <stop offset="1" stopColor="#d9c7a3" />
        </linearGradient>
      </defs>

      {/* Distant coast */}
      <path d="M0 176 C 160 164 260 170 360 160 L 1440 168 L 1440 200 L 0 200 Z" fill="#dfe9df" />

      {/* La Rocca */}
      <path
        d="M120 200 C 170 168 205 120 250 92 C 290 66 330 46 390 40 C 450 34 520 30 580 38 C 640 46 690 70 730 102 C 760 126 790 150 830 170 L 860 200 Z"
        fill="url(#vy-rock)"
      />
      <path d="M390 40 C 430 52 470 50 520 44 C 470 62 430 70 392 66 Z" fill="#b9d0bd" opacity="0.7" />
      <path d="M250 92 C 300 100 340 96 380 84 C 340 112 300 120 262 116 Z" fill="#b4cdb9" opacity="0.6" />

      {/* Old town */}
      {HOUSES.map(([x, w, h, tone], i) => (
        <g key={i}>
          <rect x={x} y={base - h} width={w} height={h} fill={tone} />
          <rect x={x} y={base - h} width={w} height="3" fill="#d8c8a8" opacity="0.65" />
          {h > 26 && <rect x={x + w / 2 - 3} y={base - h + 9} width="6" height="8" rx="1" fill="#b89f78" opacity="0.55" />}
        </g>
      ))}

      {/* Duomo: nave and twin towers */}
      <g>
        <rect x="604" y="118" width="40" height="78" fill="url(#vy-tower)" />
        <path d="M600 118 L 624 92 L 648 118 Z" fill="#c9b48b" />
        <rect x="720" y="118" width="40" height="78" fill="url(#vy-tower)" />
        <path d="M716 118 L 740 88 L 764 118 Z" fill="#c9b48b" />
        <rect x="644" y="140" width="76" height="56" fill="#e6d7b8" />
        <path d="M644 140 L 682 124 L 720 140 Z" fill="#d6c39c" />
        {[0, 1].map((t) => (
          <g key={t} fill="#a88d63" opacity="0.7">
            <rect x={616 + t * 116} y="132" width="5" height="11" rx="2.5" />
            <rect x={627 + t * 116} y="132" width="5" height="11" rx="2.5" />
            <rect x={621 + t * 116} y="156" width="6" height="12" rx="3" />
          </g>
        ))}
        <path d="M672 196 v-18 a10 10 0 0 1 20 0 v18 Z" fill="#a88d63" opacity="0.55" />
      </g>

      {/* Seafront wall */}
      <rect x="0" y="194" width="1440" height="8" fill="#d9cbb0" />

      {/* Sea */}
      <rect x="0" y="200" width="1440" height="60" fill="url(#vy-sea)" />
      <path d="M0 214 C 60 208 120 220 180 214 S 300 208 360 214 S 480 220 540 214 S 660 208 720 214 S 840 220 900 214 S 1020 208 1080 214 S 1200 220 1260 214 S 1380 208 1440 214" stroke="#d7f0ee" strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M0 236 C 80 230 160 242 240 236 S 400 230 480 236 S 640 242 720 236 S 880 230 960 236 S 1120 242 1200 236 S 1360 230 1440 236" stroke="#c4e8e5" strokeWidth="2" fill="none" opacity="0.45" />

      {/* A small boat */}
      <g transform="translate(1080 214)">
        <path d="M-22 0 H 22 L 15 9 H -15 Z" fill="#ffffff" />
        <path d="M0 -26 V 0 M0 -24 L 14 -3 H 0" stroke="#ffffff" strokeWidth="2" fill="#ffffff" />
      </g>
    </svg>
  );
}
