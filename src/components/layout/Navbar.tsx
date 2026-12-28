"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/rankloop";
import { RankLoopLogo } from "@/components/ui/RankLoopLogo";
import { RollText } from "@/components/ui/RollText";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/navigation";

function scrollToTarget(href: string, focusEmail = false) {
  scrollToSection(href, focusEmail ? "pre-register-email" : undefined);
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-3.5">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[1372px] items-center justify-between rounded-full px-3 transition-all duration-200 sm:h-16 sm:px-5",
          scrolled ? "bg-[#f4f4f5]/85 backdrop-blur-md" : "bg-transparent"
        )}
      >
        <RankLoopLogo variant="dark" />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-[#e4e4e7]/90 bg-white px-2.5 py-1.5 shadow-[0_6px_22px_rgba(9,9,11,0.06)] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(item.href);
              }}
              className="group inline-flex items-center rounded-full px-4 py-1.5 text-[0.9rem] font-medium text-[#18181b] transition hover:bg-[#f4f4f5]"
            >
              <RollText>{item.label}</RollText>
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#pre-register"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#pre-register", true);
            }}
            className="group rl-btn-dark py-2.5 px-5 text-[0.88rem]"
          >
            <RollText>Pre-register</RollText>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#09090b] shadow-xs md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-[1372px] rounded-3xl border border-[#e4e4e7] bg-white p-4 shadow-[0_18px_40px_rgba(9,9,11,0.12)] md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  scrollToTarget(item.href);
                }}
                className="rounded-xl px-3.5 py-2.5 text-[0.95rem] font-medium text-[#09090b] hover:bg-[#f4f4f5]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#pre-register"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              scrollToTarget("#pre-register", true);
            }}
            className="rl-btn-dark mt-3 w-full"
          >
            Pre-register
          </a>
        </div>
      )}
    </header>
  );
}
