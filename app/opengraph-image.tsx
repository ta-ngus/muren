import { ImageResponse } from "next/og";

export const alt = "Metric Forge Technologies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #2563EB, #7C3AED 55%, #06B6D4)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700 }}>Metric Forge</div>
        <div style={{ display: "flex", fontSize: 34, letterSpacing: 10, textTransform: "uppercase", marginTop: 8, opacity: 0.85 }}>
          Technologies
        </div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 48, opacity: 0.95 }}>
          Intelligent Solutions. Real Impact.
        </div>
      </div>
    ),
    size
  );
}