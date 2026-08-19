import { ImageResponse } from "next/og";

export const alt = "Docs - AI Document Generator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "76px 84px",
        background:
          "linear-gradient(135deg, #020617 0%, #0f172a 58%, #1c1917 100%)",
        color: "#f8fafc",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          color: "#fcd34d",
          fontSize: "34px",
          letterSpacing: "0.16em",
        }}
      >
        <div
          style={{
            width: "76px",
            height: "76px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #f59e0b",
            borderRadius: "14px",
            fontSize: "42px",
            fontWeight: 700,
          }}
        >
          D
        </div>
        DOCS
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ fontSize: "76px", fontWeight: 700, lineHeight: 1.05 }}>
          AI Document Generator
        </div>
        <div style={{ fontSize: "34px", color: "#cbd5e1" }}>
          Requirements, Design &amp; Test Specifications
        </div>
      </div>
      <div style={{ display: "flex", fontSize: "25px", color: "#94a3b8" }}>
        docs.meritledger.org
      </div>
    </div>,
    size,
  );
}
