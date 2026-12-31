import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: 90,
          color: "white",
          backgroundImage: "linear-gradient(180deg, #002ee9, #007ff6 60%, #5eb7fb)",
        }}
      >
        <div style={{ fontSize: 72, lineHeight: 1.1, letterSpacing: -2 }}>{site.hero.title}</div>
        <div style={{ fontSize: 30, marginTop: 36 }}>{site.brand.name}</div>
      </div>
    ),
    size,
  );
}
