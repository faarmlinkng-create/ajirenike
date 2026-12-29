export type ProductType = "video-course" | "pdf-playbook";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseModule {
  id: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  keyTakeaways: string[];
  videoUrl?: string;
  downloadUrl: string;
  quiz: QuizQuestion[];
}

export interface StoreProduct {
  slug: string;
  type: ProductType;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  priceNGN: number;
  priceUSD: number;
  paystackUrl?: string;
  downloadUrl: string;
  highlights: string[];
  whoItIsFor: string[];
  modules?: CourseModule[];
  chapters?: { number: string; title: string; detail: string }[];
}

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    slug: "psychology-of-selling",
    type: "video-course",
    badge: "VIDEO COURSE · ONLINE + DOWNLOADABLE",
    title: "The Psychology of Selling Online",
    subtitle:
      "Learn how real buyers think, how to craft offers people cannot ignore, and how to turn everyday content into steady sales.",
    description:
      "Everything I learned after losing my first startup and helping brands cross ₦2B+ in revenue. Watch online at your own pace, download every video lesson to your phone, and test your mastery with built-in quizzes after every module.",
    image: "/images/service-growth.jpg",
    priceNGN: 45000,
    priceUSD: 30,
    downloadUrl: "/guides/How-to-Build-a-Brand-People-Love.pdf",
    highlights: [
      "4 structured video modules (Watch online or download offline)",
      "Interactive knowledge check quiz after every single lesson",
      "Real Nigerian & global brand offer breakdowns",
      "Lifetime access + downloadable PDF workbook",
    ],
    whoItIsFor: [
      "Founders with a good product who are tired of inconsistent daily sales",
      "Marketers and business owners who want to master buyer psychology without dancing on TikTok",
      "Growing brands preparing to scale paid ads and WhatsApp conversion",
    ],
    modules: [
      {
        id: "mod-1",
        number: "01",
        title: "Why Great Products Still Struggle to Sell",
        duration: "14 mins",
        summary:
          "Understand the real gap between having a good product and having a product people urgently want to pay for today.",
        keyTakeaways: [
          "Buyers never pay for features alone; they pay for a clear shift in their daily life.",
          "Posting 'buy now' to cold strangers creates silence, not sales.",
          "Distribution and positioning always beat quiet perfection.",
        ],
        downloadUrl: "/guides/How-to-Build-a-Brand-People-Love.pdf",
        quiz: [
          {
            id: "q1-1",
            question:
              "Why do many brands with genuinely good products still struggle to make consistent sales?",
            options: [
              "Their logo is not colorful enough",
              "They talk about product features instead of buyer psychology and clear distribution",
              "They are not posting 10 dance videos every day",
              "Their prices are always too high",
            ],
            correctIndex: 1,
            explanation:
              "Even the best product stays invisible without a clear buyer story, an irresistible offer, and consistent distribution.",
          },
          {
            id: "q1-2",
            question:
              "What should come BEFORE spending money on sponsored ads?",
            options: [
              "Boosting your most recent Instagram photo",
              "Hiring 5 sales reps",
              "Understanding your buyer's real psychology and building a clear offer",
              "Changing your brand colors",
            ],
            correctIndex: 2,
            explanation:
              "Ads only multiply what is already there. Fixing buyer psychology and your offer first protects every naira you spend.",
          },
        ],
      },
      {
        id: "mod-2",
        number: "02",
        title: "Crafting Two Offers People Actually Want",
        duration: "18 mins",
        summary:
          "How to stop competing on cheap discounts and build an easy First-Yes offer alongside a high-margin Core Offer.",
        keyTakeaways: [
          "An offer is the value, framing, guarantee, and convenience around your product.",
          "Always give skeptical first-time buyers a low-friction way to trust you.",
          "Value stacking beats slashing your prices every single time.",
        ],
        downloadUrl: "/guides/How-to-Build-a-Brand-People-Love.pdf",
        quiz: [
          {
            id: "q2-1",
            question:
              "What is the smartest alternative to constantly running cheap discounts?",
            options: [
              "Curating a high-value offer that solves a clear problem better than competitors",
              "Stopping marketing completely",
              "Copying a competitor's exact caption",
              "Lowering product quality to cut cost",
            ],
            correctIndex: 0,
            explanation:
              "Discounts attract bargain hunters; a thoughtfully curated offer attracts loyal buyers happy to pay full value.",
          },
        ],
      },
      {
        id: "mod-3",
        number: "03",
        title: "Storytelling That Fits Into Everyday Life",
        duration: "16 mins",
        summary:
          "Turn ordinary customer pain points into relatable stories that make strangers pause, nod, and message your brand.",
        keyTakeaways: [
          "Tell stories sequentially: context, expectation, reality, and takeaway for the buyer.",
          "Use plain everyday language instead of stiff marketing jargon.",
          "Speak to one real person's daily frustration, not an imaginary crowd.",
        ],
        downloadUrl: "/guides/How-to-Build-a-Brand-People-Love.pdf",
        quiz: [
          {
            id: "q3-1",
            question:
              "What makes a brand story immediately relatable to a potential customer?",
            options: [
              "Using complex business vocabulary to sound impressive",
              "Mirroring a real problem they actually experience in plain everyday English",
              "Talking only about the founder's awards",
              "Hiding what the product does until the very end",
            ],
            correctIndex: 1,
            explanation:
              "When buyers read or watch something and think 'this is literally my problem,' trust forms instantly.",
          },
        ],
      },
      {
        id: "mod-4",
        number: "04",
        title: "Turning Attention Into Automated Repeat Sales",
        duration: "21 mins",
        summary:
          "Connect your content and ads to a clean WhatsApp or website checkout plus warm follow-up so you never lose late-night buyers.",
        keyTakeaways: [
          "Most buyers do not purchase on their very first interaction.",
          "Fast replies (under 5 seconds) dramatically increase WhatsApp closing rates.",
          "Follow-up and retention are where real compounding profit lives.",
        ],
        downloadUrl: "/guides/How-to-Build-a-Brand-People-Love.pdf",
        quiz: [
          {
            id: "q4-1",
            question:
              "Why do many businesses lose a large chunk of sales even when their ads bring leads?",
            options: [
              "Slow manual replies and zero structured follow-up for people who did not buy immediately",
              "Their website uses black and white colors",
              "People do not buy on WhatsApp anymore",
              "They have too many good reviews",
            ],
            correctIndex: 0,
            explanation:
              "Speed of response and warm, consistent follow-up convert the majority of buyers who were simply busy or hesitant at first.",
          },
        ],
      },
    ],
  },
  {
    slug: "paid-ads-architecture",
    type: "video-course",
    badge: "VIDEO COURSE · ONLINE + DOWNLOADABLE",
    title: "Paid Ads & Conversion Architecture",
    subtitle:
      "Step-by-step Meta (Instagram & Facebook), Google, and TikTok ad setup, budgeting, pixel tracking, and WhatsApp closing.",
    description:
      "Stop burning ad budget on random boosts. This practical video course walks you through setting up profitable campaigns across Meta, Google, and TikTok, tracking real sales, and scaling what works. Watch online, download lessons, and complete every quiz.",
    image: "/images/stage-acquisition.jpg",
    priceNGN: 65000,
    priceUSD: 45,
    downloadUrl: "/guides/How-to-Get-1000-Customers-Without-Dancing-on-TikTok.pdf",
    highlights: [
      "4 hands-on video modules (Meta, Google & TikTok Ads)",
      "Watch online + downloadable video & budget templates",
      "Built-in knowledge quizzes to verify you know every step",
      "Exact budget split formulas for ₦500k+ monthly ad spend",
    ],
    whoItIsFor: [
      "Business owners tired of paying agencies or boosting posts with zero clear return",
      "In-house marketers who want a clean, repeatable paid acquisition playbook",
      "Brands ready to pair paid ads with WhatsApp and website conversion",
    ],
    modules: [
      {
        id: "ads-1",
        number: "01",
        title: "Fixing Your Pixels, Events & Tracking First",
        duration: "15 mins",
        summary:
          "How to set up Meta Pixel, Conversions API, Google Tag, and TikTok Pixel so ad platforms optimize for real buyers instead of random clicks.",
        keyTakeaways: [
          "Never optimize for likes or link clicks when your real goal is sales.",
          "Clean event tracking lowers your cost per acquisition over time.",
          "Always verify pixel firing before launching your first naira.",
        ],
        downloadUrl: "/guides/How-to-Get-1000-Customers-Without-Dancing-on-TikTok.pdf",
        quiz: [
          {
            id: "aq1-1",
            question:
              "Why is optimizing for 'Engagement' or 'Boost Post' usually a trap for sales?",
            options: [
              "Meta shows your ad to people who love liking posts, not people who actually buy",
              "Instagram does not allow boosted posts to get comments",
              "Boosted posts only show at midnight",
              "It costs ₦10M minimum",
            ],
            correctIndex: 0,
            explanation:
              "Ad algorithms give you literally what you ask for. Optimize for conversions, purchases, or qualified conversations.",
          },
        ],
      },
      {
        id: "ads-2",
        number: "02",
        title: "Smart Budget Split: Testing vs. Retargeting vs. Scaling",
        duration: "19 mins",
        summary:
          "The exact 70/20/10 budget architecture to acquire fresh cold buyers while warmly retargeting everyone who visited your page or messaged you.",
        keyTakeaways: [
          "Dedicate 70% to proven winning acquisition campaigns, 20% to warm retargeting, and 10% to fresh creative tests.",
          "Never double a winning ad budget overnight; scale steadily by 20% to 30%.",
          "Retargeting is your cheapest source of high-intent sales.",
        ],
        downloadUrl: "/guides/How-to-Get-1000-Customers-Without-Dancing-on-TikTok.pdf",
        quiz: [
          {
            id: "aq2-1",
            question:
              "What is the safest way to increase budget on a profitable ad campaign?",
            options: [
              "Increase it 10x in one hour",
              "Scale steadily in controlled 20% to 30% steps while monitoring cost per sale",
              "Turn off retargeting completely",
              "Delete the ad and start over",
            ],
            correctIndex: 1,
            explanation:
              "Sudden huge jumps reset the ad algorithm's learning phase; steady scaling protects your cost per buyer.",
          },
        ],
      },
      {
        id: "ads-3",
        number: "03",
        title: "High-Converting Ad Creatives & Buyer Hooks",
        duration: "17 mins",
        summary:
          "How to structure the first 3 seconds of your video and static ads so your exact buyer stops scrolling immediately.",
        keyTakeaways: [
          "Your creative does 70% of the targeting in modern ad platforms.",
          "Call out the real daily frustration in the first 3 seconds.",
          "Test 3 distinct angles instead of 10 tiny color tweaks.",
        ],
        downloadUrl: "/guides/How-to-Get-1000-Customers-Without-Dancing-on-TikTok.pdf",
        quiz: [
          {
            id: "aq3-1",
            question:
              "What does most of the heavy lifting in modern Meta and TikTok targeting?",
            options: [
              "Stacking 50 random interest tags",
              "Your ad creative and opening hook speaking directly to the right buyer",
              "Using tiny unreadable text",
              "Running ads only on Mondays",
            ],
            correctIndex: 1,
            explanation:
              "Strong creative angles naturally filter in your exact buyers and train the algorithm faster than narrow interest stacking.",
          },
        ],
      },
    ],
  },
  {
    slug: "1000-customers-without-dancing",
    type: "pdf-playbook",
    badge: "FREE PDF PLAYBOOK · INSTANT DOWNLOAD",
    title: "How to Get 1,000 Customers Monthly Without Dancing on TikTok",
    subtitle:
      "My practical guide to attracting steady, paying customers every month using real buyer psychology, clear offers, and automated conversion.",
    description:
      "Before you spend another naira boosting posts or forcing yourself to chase TikTok trends, read this free playbook. It breaks down the exact Acquisition, Conversion, and Retention structure I use to help real brands sell consistently.",
    image: "/images/story-studio.jpg",
    priceNGN: 0,
    priceUSD: 0,
    downloadUrl: "/guides/How-to-Get-1000-Customers-Without-Dancing-on-TikTok.pdf",
    highlights: [
      "100% Free — download directly in 1 click, no form required",
      "Clear breakdown of why good products struggle to get steady sales",
      "How to turn Instagram & WhatsApp attention into 24/7 paid orders",
      "Actionable checklist you can apply to your business today",
    ],
    whoItIsFor: [
      "Founders with a good product who do not want to dance on camera just to make sales",
      "Business owners tired of inconsistent daily DMs and wasted ad boosts",
    ],
    chapters: [
      {
        number: "01",
        title: "Why Attention Alone Never Pays the Bills",
        detail: "The gap between getting views and getting real paying customers every month.",
      },
      {
        number: "02",
        title: "Building an Offer People Say Yes to Calmly",
        detail: "How to stop competing on cheap discounts and frame real buyer value.",
      },
      {
        number: "03",
        title: "Acquisition, Conversion & Retention Working Together",
        detail: "The exact loop that brings in 1,000+ monthly buyers without burning you out.",
      },
    ],
  },
  {
    slug: "brand-people-love-playbook",
    type: "pdf-playbook",
    badge: "FREE PDF PLAYBOOK · INSTANT DOWNLOAD",
    title: "How to Build a Brand People Love",
    subtitle:
      "The practical written guide to connecting human psychology and everyday lifestyle into your brand so buyers choose you first.",
    description:
      "A clear, zero-fluff free playbook you can read in one quiet sitting and apply straight to your business. Covers positioning, storytelling, buyer trust, and turning one-time customers into loyal advocates.",
    image: "/images/service-campaigns.jpg",
    priceNGN: 0,
    priceUSD: 0,
    downloadUrl: "/guides/How-to-Build-a-Brand-People-Love.pdf",
    highlights: [
      "100% Free — instant 1-click PDF download, no form required",
      "Real positioning frameworks you can apply straight to your brand today",
      "How to escape endless price wars with cheaper competitors",
      "Includes brand messaging & offer self-audit checklist",
    ],
    whoItIsFor: [
      "Founders who want a fast, practical blueprint without sitting through hours of fluff",
      "Brands tired of looking identical to every competitor in their industry",
    ],
    chapters: [
      {
        number: "01",
        title: "Why Customers Pick One Brand Over Cheaper Alternatives",
        detail: "How emotional familiarity and lifestyle positioning remove price wars.",
      },
      {
        number: "02",
        title: "Speaking Your Buyer's Exact Everyday Language",
        detail: "How to audit your captions, landing page, and WhatsApp replies.",
      },
      {
        number: "03",
        title: "The Trust Loop: Content, Proof & Consistency",
        detail: "Simple weekly habits that turn silent followers into paying clients.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): StoreProduct | undefined {
  return STORE_PRODUCTS.find((p) => p.slug === slug);
}
