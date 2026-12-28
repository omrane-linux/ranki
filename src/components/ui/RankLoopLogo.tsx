"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface RankLoopLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function RankLoopLogo({ variant = "dark", className }: RankLoopLogoProps) {
  const isLight = variant === "light";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("rankloop:scroll-to", { detail: "#top" }));
    }
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      className={cn("inline-flex shrink-0 items-center gap-2.5 focus:outline-none", className)}
      aria-label="RankLoop Home"
    >
      <span
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-[11px] shadow-sm",
          isLight
            ? "bg-gradient-to-br from-[#3b82f6] via-[#2559ed] to-[#1e1b4b] ring-1 ring-white/20"
            : "bg-gradient-to-br from-[#27272a] via-[#18181b] to-[#09090b] shadow-[0_4px_10px_rgba(9,9,11,0.22),inset_0_1px_0_rgba(255,255,255,0.22)]"
        )}
      >
        <svg viewBox="0 0 28 28" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M8.5 18.5C6.567 18.5 5 16.933 5 15V13C5 11.067 6.567 9.5 8.5 9.5H12.5C14.433 9.5 16 11.067 16 13"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M19.5 9.5C21.433 9.5 23 11.067 23 13V15C23 16.933 21.433 18.5 19.5 18.5H15.5C13.567 18.5 12 16.933 12 15"
            stroke={isLight ? "#bfdbfe" : "#60a5fa"}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="14" r="1.5" fill="#ffffff" />
        </svg>
      </span>
      <span
        className={cn(
          "text-[1.18rem] font-semibold tracking-[-0.03em]",
          isLight ? "text-white" : "text-[#09090b]"
        )}
      >
        RankLoop
      </span>
    </Link>
  );
}
