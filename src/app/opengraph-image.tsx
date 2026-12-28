import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "RankLoop | Rank Your Brand in AI Answers";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          backgroundColor: "#fafafa",
          backgroundImage:
            "radial-gradient(circle at 88% 14%, rgba(9, 9, 11, 0.06) 0%, transparent 45%)",
          color: "#09090b",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 14,
                background: "linear-gradient(135deg, #27272a 0%, #09090b 100%)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M8.5 18.5C6.567 18.5 5 16.933 5 15V13C5 11.067 6.567 9.5 8.5 9.5H12.5C14.433 9.5 16 11.067 16 13"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M19.5 9.5C21.433 9.5 23 11.067 23 13V15C23 16.933 21.433 18.5 19.5 18.5H15.5C13.567 18.5 12 16.933 12 15"
                  stroke="#60a5fa"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="19.5" cy="14" r="1.5" fill="#ffffff" />
              </svg>
            </div>
            <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.03em" }}>
              RankLoop
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid #e4e4e7",
              backgroundColor: "#ffffff",
              fontSize: 18,
              fontWeight: 500,
              color: "#3f3f46",
            }}
          >
            Early Access Waitlist Open
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              color: "#09090b",
            }}
          >
            Rank your brand in AI answers
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#52525b",
            }}
          >
            See where your brand ranks in AI answers, what that costs you in revenue, and how to win it back.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          {["5 Core AI Engines", "48 Weekly Site Checks", "Autopilot & MCP"].map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 999,
                backgroundColor: "#09090b",
                color: "#ffffff",
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
