import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Software Developer & AI Product Builder`;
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
          justifyContent: "space-between",
          background: "#e8e4e0",
          color: "#1a1818",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#615c57" }}>
          <div style={{ width: 10, height: 10, borderRadius: 99, background: "#615c57" }} />
          Software Developer &amp; Product Builder
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1 }}>
          <span>Hi, I&apos;m Kunal.</span>
          <span style={{ color: "#8f8984" }}>I build products that</span>
          <span style={{ color: "#8f8984" }}>solve real problems.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26 }}>
          <span>{site.name}</span>
          <span
            style={{
              display: "flex",
              background: "#1a1818",
              color: "#ece8e3",
              padding: "14px 28px",
              borderRadius: 99,
            }}
          >
            The Doc Mirror · AEOMirror · GMBMirror
          </span>
        </div>
      </div>
    ),
    size,
  );
}
