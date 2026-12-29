export interface EmailSequenceTemplate {
  id: string;
  group: "Welcome Sequence (Days 1-12)" | "Monthly Periodical (Weeks 1-4)";
  timing: string;
  goal: string;
  subject: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
}

export const EMAIL_SEQUENCE_TEMPLATES: EmailSequenceTemplate[] = [
  {
    id: "welcome-day-1",
    group: "Welcome Sequence (Days 1-12)",
    timing: "Day 1 (Immediate)",
    goal: "Deliver Free PDF + Warm Intro",
    subject:
      "Your copy: How to Get 1,000 Customers Monthly Without Dancing on TikTok",
    body: `Hey {{firstName}},

Glad you grabbed this. Most founders are tired of hearing that they need to dance on camera or post five times a day just to make sales.

Take 15 quiet minutes to read through this guide. By the time you finish, you will clearly see why most brands struggle to turn attention into steady sales, and the exact system that fixes it.

Quick question before you go: what is the one thing frustrating you most about getting consistent customers right now? Hit reply and tell me. I read every single email myself.`,
    ctaLabel: "Download Your Free PDF Guide",
    ctaUrl:
      "https://ajirenike.com/guides/How-to-Get-1000-Customers-Without-Dancing-on-TikTok.pdf",
  },
  {
    id: "welcome-day-3",
    group: "Welcome Sequence (Days 1-12)",
    timing: "Day 3",
    goal: "Share 7-Year Story + Grow Instagram",
    subject: "I lost everything on my first startup (read this before running ads)",
    body: `Hey {{firstName}},

About seven years ago, I built a startup I truly believed in. I put in my own savings, brought in investors, and thought having a good product was enough.

Trust me, it is clearly not. Nobody knew we existed, customers were not coming in, and because of that, I lost everything.

That painful season forced me to study real human psychology and how people actually decide to buy. Today, that is how I have helped brands drive over ₦2B in revenue and more than 100,000 customers.

Every week on Instagram, I share short 60-second breakdowns of what is working right now for Nigerian and global brands. Come join me there so you never miss a breakdown.`,
    ctaLabel: "Follow @Ajirenikebabatope on Instagram",
    ctaUrl: "https://www.instagram.com/Ajirenikebabatope/",
  },
  {
    id: "welcome-day-7",
    group: "Welcome Sequence (Days 1-12)",
    timing: "Day 7",
    goal: "Real Client Receipt + Soft Offer",
    subject: "How one brand went from random DMs to ₦500M+ in revenue",
    body: `Hey {{firstName}},

When I started working with LeadDyamond, they did not have a product problem. People loved what they sold.

The real problem was the same one I see in almost every business today: inconsistent ads, no clear flagship offer, and leads slipping through the cracks on WhatsApp whenever the team got busy.

Instead of shouting "buy now" louder, we rebuilt the offer around how their buyers actually think, fixed the acquisition ads, and built a proper follow-up system. The result: over ₦500M in revenue and 30,000+ customers.

If you want me to look at your business 1-on-1 and map out your exact 90-day growth plan, you can apply for a Strategy Session below.`,
    ctaLabel: "Apply for a 90-Day Strategy Session",
    ctaUrl: "https://ajirenike.com/book",
  },
  {
    id: "welcome-day-12",
    group: "Welcome Sequence (Days 1-12)",
    timing: "Day 12",
    goal: "Gift 2nd Free PDF + Invite to 8FS",
    subject: "I built a second free guide for you (no form needed)",
    body: `Hey {{firstName}},

Since you joined my list, I wanted to send you one more gift with zero strings attached.

It is my playbook called "How to Build a Brand People Love". Inside, I break down how to connect human psychology and everyday lifestyle so customers stop comparing you on price and start choosing you automatically.

And if you read it and think, "Ajirenike, I want you to build this whole system for my business," remember I only take 5 brands every month for the Eight-Figure System (8FS).`,
    ctaLabel: "Download: How to Build a Brand People Love",
    ctaUrl:
      "https://ajirenike.com/guides/How-to-Build-a-Brand-People-Love.pdf",
  },
  {
    id: "monthly-week-1",
    group: "Monthly Periodical (Weeks 1-4)",
    timing: "Week 1 of Every Month",
    goal: "Education + Send Traffic to New Instagram Reel",
    subject: "Why people ask 'how much?' in your DM and disappear",
    body: `Hey {{firstName}},

Have you noticed how someone can comment "price please", click into your DM, ask "how much?", and then vanish forever the moment you reply?

Most business owners think their price is too high. Most of the time, it is not the price. It is because your ad or post did not build enough belief before they entered your DM, so price is the only thing they can judge you by.

I just posted a short 60-second video breaking down the exact 3-step fix I use for my clients. Go watch it on Instagram and drop a comment if this has happened to you this week.`,
    ctaLabel: "Watch the 60-Second Breakdown on Instagram",
    ctaUrl: "https://www.instagram.com/Ajirenikebabatope/",
  },
  {
    id: "monthly-week-2",
    group: "Monthly Periodical (Weeks 1-4)",
    timing: "Week 2 of Every Month",
    goal: "Proof / Case Study + Soft Booking Link",
    subject: "How we sold a ₦75M property without begging for referrals",
    body: `Hey {{firstName}},

High-ticket buyers do not buy because you posted a flyer with "DM for inspection". They buy when they feel understood and safe.

When Adeyemi Homes and Property wanted to close a ₦75M property, we did not run generic real estate ads. We built a story-first positioning campaign targeting serious buyers, paired with a clean follow-up system that answered every objection before the inspection.

Whether you sell a ₦15,000 skincare product or a ₦75M property, the psychology is the exact same. If you want to see how this applies to your business, let us sit down for 60 minutes.`,
    ctaLabel: "See How I Work With Brands",
    ctaUrl: "https://ajirenike.com/services/growth-system",
  },
  {
    id: "monthly-week-3",
    group: "Monthly Periodical (Weeks 1-4)",
    timing: "Week 3 of Every Month",
    goal: "Practical Tip / Freebie + WhatsApp AI / Store",
    subject: "Steal my 3-message WhatsApp follow-up rule",
    body: `Hey {{firstName}},

Here is a simple rule that has recovered millions of naira for the brands I work with:

Never stop following up just because a buyer did not pay on Day 1. People get distracted by traffic, work, or salary day.

1. Hour 2: Send one helpful answer or real customer review (not "are you still interested?").
2. Day 3: Share a short story about how the product solves their exact problem.
3. Day 7: Send a simple reminder with an easy payment or checkout link.

If doing this manually feels exhausting, that is literally why I build automated WhatsApp AI sales assistants that do this 24/7 while you sleep.`,
    ctaLabel: "Explore the WhatsApp AI Sales System",
    ctaUrl: "https://ajirenike.com/services/whatsapp-ai",
  },
  {
    id: "monthly-week-4",
    group: "Monthly Periodical (Weeks 1-4)",
    timing: "Week 4 of Every Month",
    goal: "Monthly Direct Offer (5 Brands Limit)",
    subject: "5 brand spots open for next month",
    body: `Hey {{firstName}},

Quick heads up before the new month starts.

Every month, I only open 5 spots to work directly with founders on their marketing and growth systems (8FS, Paid Ad Setup, WhatsApp AI Sales, or Full Campaigns). I keep it at 5 so I can personally focus on getting real results for every brand.

Your first step is a 60-minute 1-on-1 Strategy Session where we dissect your business, and you leave with a custom 90-Day Growth Map PDF and a Do-It-Yourself Execution Guide, even if we never work together beyond that call.

If you are ready to stop guessing and build a business that keeps selling even when you step away, apply for one of this month's spots below.`,
    ctaLabel: "Apply for One of the 5 Spots",
    ctaUrl: "https://ajirenike.com/book",
  },
];

export function renderBrandedEmailHtml(params: {
  firstName: string;
  bodyText: string;
  ctaLabel?: string;
  ctaUrl?: string;
}): string {
  const safeName = params.firstName || "there";
  const paragraphs = params.bodyText
    .replace(/\{\{firstName\}\}/g, safeName)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin: 0 0 16px 0; color: #1a1a1a; font-size: 15px; line-height: 1.75;">${p
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/\n/g, "<br/>")}</p>`
    )
    .join("");

  const ctaBlock =
    params.ctaLabel && params.ctaUrl
      ? `<p style="margin: 26px 0;">
          <a href="${params.ctaUrl}" style="display: inline-block; background-color: #FF5500; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 14px 26px; border-radius: 10px;">
            ${params.ctaLabel} →
          </a>
        </p>`
      : "";

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #111111; padding: 24px;">
      <p style="font-size: 18px; font-weight: 700; margin: 0 0 22px 0; letter-spacing: -0.02em;">
        <span style="color: #FF5500;">●</span> ajirenike
      </p>
      ${paragraphs}
      ${ctaBlock}
      <p style="margin: 28px 0 0 0; font-size: 15px; color: #111111;">
        Rooting for you,<br/>
        <strong>Ajirenike</strong><br/>
        <a href="https://www.instagram.com/Ajirenikebabatope/" style="color: #FF5500; text-decoration: none; font-size: 13px;">@Ajirenikebabatope</a> ·
        <a href="https://ajirenike.com" style="color: #666666; text-decoration: none; font-size: 13px;">ajirenike.com</a>
      </p>
    </div>
  `;
}
