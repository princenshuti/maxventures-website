import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Maxventures — IT, Security & Infrastructure, Kigali, Rwanda";

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const fr = locale === "fr";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070b18",
          padding: 72,
          color: "#eef3ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="88" height="54" viewBox="0 0 104 64">
            <rect x="2" y="14" width="5" height="5" fill="#2f6bf0" />
            <rect x="10" y="6" width="4" height="4" fill="#f97316" />
            <rect x="12" y="24" width="6" height="6" fill="#2f6bf0" opacity="0.6" />
            <rect x="5" y="36" width="4" height="4" fill="#2f6bf0" opacity="0.7" />
            <rect x="14" y="44" width="5" height="5" fill="#f97316" opacity="0.8" />
            <path
              d="M33 32 C33 17 59 17 65 32 C71 47 97 47 97 32 C97 17 71 17 65 32 C59 47 33 47 33 32 Z"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: -1 }}>MAXVENTURES</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.15, maxWidth: 980 }}>
            {fr
              ? "Conçu pour les institutions qui ne peuvent pas se permettre d'interruption."
              : "Built for institutions that cannot afford downtime."}
          </div>
          <div style={{ fontSize: 27, color: "#9fadd0" }}>
            {fr
              ? "IT · Cybersécurité · CCTV · Audiovisuel · Climatisation · MEP — Kigali, Rwanda"
              : "IT · Cybersecurity · CCTV · Audio-Visual · HVAC · MEP — Kigali, Rwanda"}
          </div>
          <div
            style={{
              display: "flex",
              width: 280,
              height: 8,
              borderRadius: 4,
              background: "linear-gradient(90deg, #2f6bf0, #8b5cf6, #f97316)",
            }}
          />
        </div>
      </div>
    ),
    size
  );
}
