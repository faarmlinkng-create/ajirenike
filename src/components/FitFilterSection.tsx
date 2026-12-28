import { CheckCircle2, XCircle } from "lucide-react";

const GOOD_FIT = [
  "You already have a good product or service that customers genuinely love once they try it.",
  "You are tired of guessing with random posts, boosted ads, and replying to every DM manually.",
  "You want a clear system that brings in warm buyers, converts them smoothly, and follows up automatically.",
  "You are ready to invest in building a real brand people trust for years, not chasing overnight hype.",
];

const NOT_FIT = [
  "You are still trying to figure out what product to sell and have not made your first real sales yet.",
  "You want someone to just run cheap viral gimmicks or promise overnight magic without a real strategy.",
  "You are not open to fixing your offer, your customer experience, or how your brand talks to buyers.",
  "You want a quick free brain-pick with no intention of actually building or implementing the plan.",
];

export function FitFilterSection() {
  return (
    <section className="bg-[#0A0A0A] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
            HONEST FIT CHECK
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
            I would rather be honest upfront than waste your time.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
            Because I only take on 5 brands every month, working together has to
            make complete sense for both of us.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {/* Good Fit Card */}
          <div className="rounded-2xl border border-[#FF5500]/40 bg-[#141110] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
              WE WILL WORK GREAT TOGETHER IF...
            </p>
            <ul className="mt-5 space-y-4">
              {GOOD_FIT.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/85 sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not Fit Card */}
          <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
              WE ARE PROBABLY NOT A FIT YET IF...
            </p>
            <ul className="mt-5 space-y-4">
              {NOT_FIT.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/65 sm:text-base"
                >
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-white/35" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
