import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") === "az" ? "az" : "en";

  const subtitle =
    locale === "az"
      ? "3D və Game Artist · Personaj Dizaynı və Mühit Sənəti"
      : "3D & Game Artist · Character Design & Environment Art";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#ffffff",
          color: "#1a221e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 22, color: "#1f8a5b", fontWeight: 600 }}>
          Nurten Osmanova
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            {locale === "az"
              ? "Dəqiqliklə qurulan 3D personajlar."
              : "3D characters, shaped with precision."}
          </div>
          <div style={{ fontSize: 28, color: "#5c6862" }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 20, color: "#1f8a5b" }}>
          Blender · Environment Art · Hard Surface
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
