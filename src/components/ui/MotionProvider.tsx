"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let rafId = 0;
    let ctx: gsap.Context | null = null;

    if (!prefersReduced) {
      gsap.registerPlugin(ScrollTrigger);

      // Lenis smooth scroll matching Lighter template settings
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      if (isDesktop) {
        lenis = new Lenis({
          duration: 0.9,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          smoothWheel: true,
        });

        lenis.on("scroll", ScrollTrigger.update);

        const raf = (time: number) => {
          lenis?.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      }

      ctx = gsap.context(() => {
        // Hero entrance stagger
        const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-stagger]");
        if (heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }

        // Dashboard layered showcase gentle rise on scroll
        const showcase = document.querySelector<HTMLElement>("[data-showcase-rise]");
        if (showcase) {
          gsap.fromTo(
            showcase,
            { y: 36, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: showcase,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        // Lighter-style scrubbed scale expansion on Mission video (0.6 -> 1)
        const missionTrigger = document.querySelector<HTMLElement>("[data-mission-trigger]");
        const missionScale = document.querySelector<HTMLElement>("[data-mission-scale]");
        if (missionTrigger && missionScale) {
          gsap.fromTo(
            missionScale,
            { scale: 0.6 },
            {
              scale: 1,
              ease: "none",
              transformOrigin: "center center",
              scrollTrigger: {
                trigger: missionTrigger,
                start: "top 92%",
                end: "center 48%",
                scrub: 1.2,
              },
            }
          );
        }

        // Scroll-triggered reveals on cards and sections
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el, idx) => {
          gsap.fromTo(
            el,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: (idx % 4) * 0.06,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            }
          );
        });
      });

      ScrollTrigger.refresh();
    }

    const scrollBehavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";

    const onScrollTo = (e: Event) => {
      const target = (e as CustomEvent<string>).detail;
      if (!target) return;
      if (target === "#top") {
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: scrollBehavior });
        return;
      }
      const el = document.getElementById(target.replace(/^#/, ""));
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -92 });
      else el.scrollIntoView({ behavior: scrollBehavior, block: "start" });
    };

    window.addEventListener("rankloop:scroll-to", onScrollTo);

    return () => {
      window.removeEventListener("rankloop:scroll-to", onScrollTo);
      ctx?.revert();
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
