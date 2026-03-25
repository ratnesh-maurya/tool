import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ratnesh's Tools — JSON, Markdown, NPM Compare & More";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tools = [
  { emoji: "🔧", name: "JSONic" },
  { emoji: "📊", name: "Tracker" },
  { emoji: "📝", name: "MD Converter" },
  { emoji: "📦", name: "NPM Compare" },
  { emoji: "⚡", name: "Elixir" },
  { emoji: "✍️", name: "Blog" },
];

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#08080f",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle gradient accent */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
          }}
        />

        {/* Byline */}
        <p
          style={{
            color: "#475569",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "3px",
            textTransform: "uppercase",
            margin: "0 0 20px",
          }}
        >
          RATNESH MAURYA
        </p>

        {/* Headline */}
        <h1
          style={{
            color: "#f1f5f9",
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1.1,
            margin: "0 0 48px",
            letterSpacing: "-1px",
          }}
        >
          A collection of tools
          <br />
          <span style={{ color: "#64748b" }}>I actually use.</span>
        </h1>

        {/* Tool pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {tools.map((tool) => (
            <div
              key={tool.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: 10,
                padding: "10px 18px",
                color: "#94a3b8",
                fontSize: 18,
              }}
            >
              <span>{tool.emoji}</span>
              <span>{tool.name}</span>
            </div>
          ))}
        </div>

        {/* Domain watermark */}
        <p
          style={{
            position: "absolute",
            bottom: 40,
            right: 80,
            color: "#1e293b",
            fontSize: 16,
            margin: 0,
          }}
        >
          tools.ratnesh-maurya.com
        </p>
      </div>
    ),
    { ...size }
  );
}
