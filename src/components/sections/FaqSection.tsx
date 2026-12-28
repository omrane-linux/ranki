import { Plus } from "lucide-react";
import { FAQS } from "@/data/rankloop";
import { RollText } from "@/components/ui/RollText";

export function FaqSection() {
  return (
    <section id="faqs" className="rl-shell">
      <div data-reveal className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
              FAQs
            </span>
            <h2 className="rl-h2 mt-4">FAQs</h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-[#52525b]">
              Questions about the early-access waitlist or launch roadmap? Reach our product team anytime.
            </p>
            <a href="mailto:omrane@marketing.loopwave.me" className="group rl-btn-dark mt-7">
              <RollText>Contact Us</RollText>
            </a>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, i) => (
              <details
                key={item.q}
                open={i === 0}
                className="group rounded-[20px] border border-[#e4e4e7] bg-[#fafafa] transition open:border-[#3f3f46] open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-[1rem] font-medium text-[#09090b]">
                  <span>{item.q}</span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#09090b]">
                    <Plus className="rl-faq-plus h-4 w-4 transition-transform duration-200" />
                  </span>
                </summary>
                <div className="px-6 pb-6 text-[0.94rem] leading-relaxed text-[#52525b]">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
