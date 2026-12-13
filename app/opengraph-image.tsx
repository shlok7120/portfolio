import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = profile.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#06080b",
        color: "#e9eff6",
        borderTop: "12px solid #4fd8ff",
      }}
    >
      <div style={{ fontSize: 130, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>{profile.name}</div>
      <div style={{ fontSize: 38, color: "#8d9bad", marginTop: 28 }}>
        Full-stack systems and applied machine learning
      </div>
    </div>,
    size,
  );
}
