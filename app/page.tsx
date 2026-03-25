import { tools } from "@/data/tools";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://tools.ratnesh-maurya.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Ratnesh's Tools",
      description:
        "Free developer tools by Ratnesh Maurya — JSON formatter & validator, habit tracker, Markdown converter, npm package comparison, Elixir↔JSON converter, and a backend engineering blog.",
      author: {
        "@type": "Person",
        name: "Ratnesh Maurya",
        url: "https://blog.ratnesh-maurya.com",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ItemList",
      "@id": `${BASE_URL}/#tools`,
      name: "Developer Tools by Ratnesh Maurya",
      description: "A curated collection of free developer utilities.",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareApplication",
          name: tool.name,
          url: tool.url,
          description: tool.longDescription,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          keywords: tool.keywords.join(", "),
        },
      })),
    },
  ],
};

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "80px 24px 100px",
        }}
      >
      {/* Hero */}
      <header style={{ marginBottom: "72px" }}>
        <p
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            color: "#475569",
            marginBottom: "16px",
          }}
        >
          Built by Ratnesh Maurya
        </p>
        <h1
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-1.5px",
            background: "linear-gradient(135deg, #f1f5f9 0%, #64748b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "20px",
          }}
        >
          A collection of tools
          <br />I actually use.
        </h1>
        <p
          style={{
            fontSize: "1.05rem",
            color: "#64748b",
            maxWidth: "480px",
            lineHeight: 1.7,
          }}
        >
          Small, focused utilities built to solve real problems. Click any card
          to open the tool.
        </p>
      </header>

      {/* Grid */}
      <section aria-label="Tools">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {tools.map((tool, i) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tool-card fade-up"
            style={
              {
                animationDelay: `${i * 70}ms`,
                padding: 0,
                gap: 0,
                "--card-color": tool.color,
                borderColor: `${tool.color}22`,
              } as React.CSSProperties
            }
          >
            {/* Glow */}
            <div className="glow-dot" style={{ background: tool.color }} />

            {/* Browser screenshot preview */}
            <div
              style={{
                borderRadius: "14px 14px 0 0",
                overflow: "hidden",
                borderBottom: `1px solid rgba(255,255,255,0.06)`,
              }}
            >
              {/* Browser chrome bar */}
              <div
                style={{
                  background: "#111118",
                  padding: "8px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div style={{ display: "flex", gap: "5px" }}>
                  {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                    <div
                      key={c}
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: c,
                        opacity: 0.7,
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    flex: 1,
                    background: "#1e1e2e",
                    borderRadius: "4px",
                    padding: "3px 10px",
                    fontSize: "9px",
                    color: "#475569",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                  }}
                >
                  {tool.url.replace("https://", "")}
                </div>
              </div>

              {/* Screenshot via WordPress mshots — free, no API key */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://api.microlink.io/?url=${encodeURIComponent(tool.url)}&screenshot=true&meta=false&embed=screenshot.url`}
                alt={`${tool.name} screenshot`}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  objectPosition: "top",
                  display: "block",
                  background: "#0f0f1a",
                }}
              />
            </div>

            {/* Card info */}
            <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {/* Top row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: "1.6rem", lineHeight: 1 }}>
                  {tool.emoji}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    color: tool.accent,
                    background: `${tool.color}18`,
                    border: `1px solid ${tool.color}33`,
                    borderRadius: "6px",
                    padding: "3px 8px",
                  }}
                >
                  {tool.tag}
                </span>
              </div>

              {/* Name + description */}
              <div>
                <h2
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "#f1f5f9",
                    marginBottom: "5px",
                    letterSpacing: "-0.3px",
                  }}
                >
                  {tool.name}
                </h2>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "#64748b",
                    lineHeight: 1.6,
                  }}
                >
                  {tool.description}
                </p>
              </div>

              {/* Link hint */}
              <div
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: tool.accent,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  opacity: 0.75,
                }}
              >
                Visit site
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 10L10 2M10 2H4M10 2V8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Bottom accent bar */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: `linear-gradient(90deg, transparent, ${tool.color}60, transparent)`,
                borderRadius: "0 0 16px 16px",
              }}
            />
          </a>
        ))}
      </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          marginTop: "80px",
          paddingTop: "32px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <span style={{ fontSize: "0.8rem", color: "#334155" }}>
          © {currentYear} Ratnesh Maurya
        </span>
        <a
          href="https://blog.ratnesh-maurya.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "0.8rem",
            color: "#475569",
            textDecoration: "none",
          }}
        >
          Read the blog →
        </a>
      </footer>
    </main>
    </>
  );
}
