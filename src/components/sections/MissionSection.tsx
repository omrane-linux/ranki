"use client";

import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const FILM_URL = "/RankLoop.mp4";

export function MissionSection() {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  };

  return (
    <section className="rl-shell">
      <div className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
            Our Mission
          </span>
          <h2 className="mt-5 text-[clamp(1.85rem,3.6vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.036em] text-[#09090b]">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 md:flex-nowrap md:whitespace-nowrap">
              <span>Win search</span>
              <span className="rl-inline-orb h-10 w-10 shrink-0 sm:h-12 sm:w-12" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-white" />
              </span>
              <span>with AI tools</span>
              <span className="rl-inline-pill h-10 w-16 shrink-0 px-2 sm:h-12 sm:w-20" aria-hidden="true">
                <span className="flex items-end gap-1">
                  <span className="h-3 w-1.5 rounded-full bg-[#93c5fd]" />
                  <span className="h-5 w-1.5 rounded-full bg-[#2559ed]" />
                  <span className="h-4 w-1.5 rounded-full bg-[#09090b]" />
                </span>
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1rem] text-[#52525b]">
            Watch how RankLoop finds missed buyer prompts, fixes your pages every week, and gets your brand named first.
          </p>
        </div>

        {/* Full-Width Scrub-Animated Film Frame (scales 0.6 -> 1 on scroll) */}
        <div data-mission-trigger className="mt-10 overflow-hidden sm:mt-12">
          <div
            data-mission-scale
            className="relative mx-auto w-full overflow-hidden rounded-[24px] border border-[#e4e4e7] bg-white shadow-[0_24px_60px_rgba(9,9,11,0.12)] will-change-transform"
          >
            <video
              ref={videoRef}
              src={FILM_URL}
              autoPlay
              loop
              muted
              playsInline
              aria-label="RankLoop AI visibility workflow product preview video"
              className="block h-auto w-full object-contain"
            />
            <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#09090b]/80 text-white shadow-sm backdrop-blur-sm transition hover:bg-[#09090b]"
                aria-label={muted ? "Unmute video" : "Mute video"}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#09090b]/80 text-white shadow-sm backdrop-blur-sm transition hover:bg-[#09090b]"
                aria-label={playing ? "Pause video" : "Play video"}
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
