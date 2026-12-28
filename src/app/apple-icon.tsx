import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          background: "linear-gradient(135deg, #27272a 0%, #09090b 100%)",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 28 28" fill="none">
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
    ),
    size
  );
}
