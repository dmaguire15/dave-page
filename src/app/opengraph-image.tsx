import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/** The preview card shown when a link to the site is shared. */
export const alt = "David Maguire, full-stack software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #020617 0%, #1e1b4b 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
          {site.name}
        </div>
        <div style={{ marginTop: 16, fontSize: 40, color: "#a5b4fc" }}>
          Full-stack software engineer
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 30,
            lineHeight: 1.4,
            color: "#cbd5e1",
            maxWidth: 940,
          }}
        >
          C#/.NET, Azure and SQL Server at work. Builder of Atlas Openings, a
          live product on Python and PostgreSQL.
        </div>
        <div style={{ marginTop: 48, fontSize: 28, color: "#94a3b8" }}>
          david-maguire.com
        </div>
      </div>
    ),
    size
  );
}
