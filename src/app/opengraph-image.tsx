import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = `${profile.name} — ${profile.role}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#ff005c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {profile.initial}
          </div>
          {profile.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#ff005c" }}>
            {profile.role.toUpperCase()}
          </div>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>
            {profile.tagline}
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#9ca3af" }}>
          {profile.portfolioLabel}
        </div>
      </div>
    ),
    size
  );
}
