import { ArrowRight } from "lucide-react";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata = {
  title: "About Ajirenike",
  description:
    "From running a university printing business and learning distribution the hard way to driving ₦2B+ in client revenue and building Locari, Theecittii, Chatty, and Sarah.",
};

const TIMELINE = [
  {
    era: "CHAPTER 01",
    title: "The University Printing Business",
    body: "Before any marketing title, I learned business by running a busy printing business while still in school. It taught me early that real business comes down to solving a clear need reliably, and when I moved away, I handed it off to someone closer to the location.",
  },
  {
    era: "CHAPTER 02",
    title: "The EdTech Lesson That Shaped My Craft",
    body: "Next, I built an EdTech platform early before online learning became mainstream. Because we had not figured out distribution yet, I lost my personal savings and investors' money. That experience stayed with me, and it is why I care so deeply about helping energetic, ambitious founders build systems that actually bring in customers.",
  },
  {
    era: "CHAPTER 03",
    title: "Mastering Marketing, Psychology & Conversion Systems",
    body: "Starting again forced me to study how real buyers think and decide. Over the years, applying those lessons across paid ads, storytelling campaigns, chatbots, and conversion funnels helped brands across industries generate over ₦2B+ in revenue and acquire more than 70,000 customers.",
  },
  {
    era: "CHAPTER 04",
    title: "Building Locari, Chatty, Sarah & Partnering With Brands",
    body: "Today I am building Locari, a WhatsApp-first real estate platform with live virtual inspections and its organic media brand Theecittii, which crossed 100,000+ views on YouTube alone. Alongside Locari, we built Chatty and Sarah, AI-powered WhatsApp conversion systems that talk to customers, answer questions, take bookings and orders, and follow up automatically while helping serious brands install complete Acquisition, Conversion, and Retention engines.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-14 pt-24 text-white sm:pb-20 sm:pt-32">
        <img
          src="/images/about-portrait-bg.jpg"
          alt="Building real brands and systems"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#FF5500]">
            About Ajirenike
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
            I learned distribution the hard way so the founders I work with can
            move faster.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">
            I am Ajirenike, a Nigerian-born, globally minded marketing strategist
            and business builder. Whether a founder is operating in Lagos,
            London, Toronto, or Dubai, the core principle stays the same: great
            products grow fastest when backed by a clear system that attracts,
            converts, and keeps customers.
          </p>
          <HandwrittenNote className="mt-4" rotate={-1}>
            Real lessons from building, shared openly.
          </HandwrittenNote>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="space-y-5">
            {TIMELINE.map((chapter) => (
              <div
                key={chapter.era}
                className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-6 shadow-sm sm:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
                  {chapter.era}
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                  {chapter.title}
                </h2>
                <p className="mt-3 text-base leading-[1.8] text-[#333333] sm:text-lg">
                  {chapter.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-[#0A0A0A] p-7 text-white sm:p-10">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Building something real and ready to work 1-on-1 with me?
            </h2>
            <p className="mt-3 text-sm text-white/75 sm:text-base">
              I only take on 5 brands every month. Apply in 2 minutes to book
              your ₦50,000 ($35) 90-Day Strategy Session, 100% credited if we
              work together.
            </p>
            <div className="mt-6">
              <MagneticButton href="/book" variant="primary">
                Work With Me
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
