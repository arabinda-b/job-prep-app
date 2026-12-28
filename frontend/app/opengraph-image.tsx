import { ImageResponse } from "next/og";
import { siteDescription, siteName } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteName;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "linear-gradient(135deg, #1e1b4b, #4f46e5)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 700 }}>{siteName}</div>
        <div style={{ fontSize: 36, marginTop: 24 }}>{siteDescription}</div>
      </div>
    ),
    size,
  );
}
