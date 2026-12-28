import { TICKER_ITEMS } from "@/data/rankloop";

export function TickerStrip() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section className="rl-shell" aria-label="Platform capabilities">
      <div className="rl-card rl-marquee-mask py-6 sm:py-8">
        <div className="rl-marquee-track gap-12 sm:gap-16">
          {repeated.map((label, i) => (
            <div key={`${label}-${i}`} className="flex shrink-0 items-center gap-12 sm:gap-16">
              <span className="text-[clamp(1.65rem,3vw,2.65rem)] font-medium tracking-[-0.03em] text-[#18181b]">
                {label}
              </span>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#09090b]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
