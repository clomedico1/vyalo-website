import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0e1411" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M12 19h9.2l6.6 20.2L34.4 19h9.2L33.2 47h-10.8z" fill="#fff" />
          <circle cx="49.5" cy="42.5" r="5" fill="#2fa35a" />
        </svg>
      </div>
    ),
    size,
  );
}
