import { BookingFunnel } from "@/components/BookingFunnel";
import { HandwrittenNote } from "@/components/HandwrittenNote";

export const metadata = {
  title: "Book a Paid Growth Audit | Ajirenike",
  description:
    "2-minute application to unlock a 60-minute Paid Growth Audit with Ajirenike. Pay in Naira (Paystack) or USD (Stripe). 100% credited if we work together.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[#0A0A0A] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <img
          src="/images/cta-banner.jpg"
          alt="Book a Paid Growth Audit"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#FF5500]">
            Work With Ajirenike
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl">
            Apply for the 90-Day Growth Strategy Session.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            I only work with 5 brands every month so I can give you real 1-on-1
            attention. Qualified founders unlock my{" "}
            <strong className="text-white">₦50,000 ($35) Strategy Session</strong>{" "}
            including our 60-minute live call, custom 90-Day Growth Map PDF, and
            Do-It-Yourself Execution Guide PDF (100% credited if we work
            together).
          </p>
          <HandwrittenNote className="mt-3" rotate={-1}>
            Upfront transparency: ₦50,000 ($35) session fee for qualified brands.
          </HandwrittenNote>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-14 text-[#0A0A0A] sm:py-20">
        <div className="px-5 sm:px-8">
          <BookingFunnel initialService={service} />
        </div>
      </section>
    </div>
  );
}
