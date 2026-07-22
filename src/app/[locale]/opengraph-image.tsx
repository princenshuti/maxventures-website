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
          background: "#0f1b33",
          padding: 72,
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="12" fill="rgba(248,250,252,0.08)" />
            <path
              d="M14 46V20l10 14 8-14 8 14 10-14v26"
              fill="none"
              stroke="#f8fafc"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="46" r="4" fill="#d97706" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700 }}>Maxventures</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.15, maxWidth: 980 }}>
            {fr
              ? "Conçu pour les institutions qui ne peuvent pas se permettre d'interruption."
              : "Built for institutions that cannot afford downtime."}
          </div>
          <div style={{ fontSize: 28, color: "rgba(248,250,252,0.72)" }}>
            {fr
              ? "IT · Cybersécurité · CCTV · Audiovisuel · Climatisation · MEP — Kigali, Rwanda"
              : "IT · Cybersecurity · CCTV · Audio-Visual · HVAC · MEP — Kigali, Rwanda"}
          </div>
          <div style={{ display: "flex", width: 220, height: 8, background: "#d97706", borderRadius: 4 }} />
        </div>
      </div>
    ),
    size
  );
}
