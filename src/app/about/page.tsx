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
    body: "Before any marketing title, I learned business by running a busy printing business while still in school. It taught me early that real business comes down to solving a clear need reliably.",
  },
  {
    era: "CHAPTER 02",
    title: "The Lesson That Changed Everything",
    body: "About seven years ago, I built an EdTech startup I truly believed in. I put in my own savings, brought in investors, and thought having a good product was enough. Nobody knew we existed, customers were not coming in, and I lost everything.",
  },
  {
    era: "CHAPTER 03",
    title: "Studying Human Psychology & How People Actually Buy",
    body: "Starting over forced me to study how real buyers think and decide. Applying those lessons across offers, storytelling, paid ads, and WhatsApp conversion systems has helped brands generate over ₦2B+ in revenue and acquire over 100,000 customers.",
  },
  {
    era: "CHAPTER 04",
    title: "Building Locari, Theecittii, Chatty & Sarah",
    body: "Today I build Locari (WhatsApp-first real estate with live virtual inspections), its organic media brand Theecittii (100,000+ organic views on YouTube alone), and AI WhatsApp sales systems like Chatty and Sarah while helping serious founders build systems that sell 24/7.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* Tight Editorial Hero With Framed Portrait */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                ABOUT AJIRENIKE
              </p>
              <h1 className="font-display mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
                I learned distribution the hard way so the founders I work with
                do not have to.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-lg">
                I am Ajirenike, a Nigerian-born marketing strategist and
                business builder. Whether you are building in Lagos, London,
                Toronto, or Dubai, the truth is the same: good products win when
                backed by real human psychology and a clear sales system.
              </p>
              <HandwrittenNote className="mt-3" rotate={-1}>
                Real lessons from building, shared openly.
              </HandwrittenNote>
            </div>

            {/* Clean Framed Founder Portrait Slot */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl border border-white/15 bg-[#141414] shadow-2xl">
                <img
                  src="/images/about-portrait-bg.jpg"
                  alt="Ajirenike editorial portrait"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
                    ajirenike
                  </span>
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-md">
                    ₦2B+ Driven · 100k+ Buyers
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tight Chapter Timeline */}
      <section className="bg-[#F8F7F4] py-10 text-[#0A0A0A] sm:py-14">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="space-y-4">
            {TIMELINE.map((chapter) => (
              <div
                key={chapter.era}
                className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm sm:p-7"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
                  {chapter.era}
                </p>
                <h2 className="font-display mt-1.5 text-xl font-bold text-[#0A0A0A] sm:text-2xl">
                  {chapter.title}
                </h2>
                <p className="mt-2 text-sm leading-[1.8] text-[#333333] sm:text-base">
                  {chapter.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#0A0A0A] p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Building something real and want to work 1-on-1 with me?
            </h2>
            <p className="mt-2 text-sm text-white/75 sm:text-base">
              I only take on 5 brands every month so I can actually focus on
              your numbers.
            </p>
            <div className="mt-5">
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
