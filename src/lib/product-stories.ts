export interface ProductSalesStory {
  openingHeadline: string;
  openingParagraphs: string[];
  painQuestions: string[];
  rootCauseHeadline: string;
  rootCauseParagraphs: string[];
  costOfWaitingItems: string[];
  doodle: {
    leftTop: string;
    leftBottom: string;
    arrowLabel: string;
    rightTop: string;
    rightBottom: string;
    caption: string;
  };
  roadmapTitle: string;
  roadmapSteps: { phase: string; title: string; detail: string }[];
}

export const PRODUCT_SALES_STORIES: Record<string, ProductSalesStory> = {
  "psychology-of-selling": {
    openingHeadline:
      "You know your product is better than half your competitors, yet they are the ones selling out every week.",
    openingParagraphs: [
      "Think about how frustrating that feels. You spent months perfecting your product, making sure the quality is solid, and giving customers real value. Yet when you post online or boost an ad, people ask 'how much?' and disappear the moment you reply.",
      "Meanwhile, you look across Instagram and see another brand selling a much weaker product at an even higher price, and buyers are happily lining up to pay them.",
      "After helping brands generate over ₦2 billion in revenue and acquire more than 100,000 customers, I can tell you the exact difference. Those brands are not luckier than you. They simply understand how human buyers actually think, feel, and decide before they pull out their card.",
    ],
    painQuestions: [
      "Do you post every week and still feel like you are begging people to buy from you?",
      "Do people constantly tell you 'I will get back to you' the second you mention your price?",
      "Have you tried slashing your prices or running discounts, only to attract stressful bargain hunters?",
      "Do you wish you knew the exact words, offers, and story structure that make buyers say yes calmly?",
    ],
    rootCauseHeadline:
      "People do not buy the best product. They buy the offer they understand and trust fastest.",
    rootCauseParagraphs: [
      "Most founders talk about their product from the inside out: ingredients, features, specs, and 'buy now'. Real buyers do not wake up caring about features. They care about the quiet daily problem they want solved and how your brand makes them feel.",
      "Once you shift from describing what you sell to speaking directly to real buyer psychology, everything changes: your captions pull DMs, your ads get cheaper, and buyers stop fighting your price.",
    ],
    costOfWaitingItems: [
      "Another 90 days of slashing prices just to move stock while your profit shrinks.",
      "Wasting hours creating content that gets likes from friends instead of cash from strangers.",
      "Watching confident competitors capture loyal customers who should have bought from you.",
    ],
    doodle: {
      leftTop: "Talking Features",
      leftBottom: "'I Will Get Back to You'",
      arrowLabel: "Buyer Psychology",
      rightTop: "Irresistible Offer",
      rightBottom: "Confident Daily Sales",
      caption: "Shift how buyers see your product and they stop arguing about price.",
    },
    roadmapTitle: "Your 14-Day Implementation Path Inside This Course",
    roadmapSteps: [
      {
        phase: "Days 1–3",
        title: "Audit Your Current Message & Fix Your Offer",
        detail:
          "Watch Modules 1 & 2 (online or downloaded), pass the quizzes, and reshape your offer so first-time buyers say yes easily.",
      },
      {
        phase: "Days 4–7",
        title: "Rewrite Your Content & Bio in Buyer Language",
        detail:
          "Apply Module 3 to turn everyday customer frustrations into relatable stories that pull warm inquiries.",
      },
      {
        phase: "Days 8–14",
        title: "Lock In Your Conversion & Follow-Up Loop",
        detail:
          "Use Module 4 to stop losing undecided buyers in your WhatsApp and turn one-time orders into repeat revenue.",
      },
    ],
  },

  "paid-ads-architecture": {
    openingHeadline:
      "You put ₦100,000 into ads, got plenty of likes and random DMs, and ended the week wondering where your money went.",
    openingParagraphs: [
      "If you have ever clicked 'Boost Post' on Instagram, watched your card get debited, and ended up with fifty people asking 'how much?' and zero real bank alerts, I built this course specifically for you.",
      "Most business owners assume paid ads are too expensive or only work for big companies. The truth is that Meta, Google, and TikTok are simply machines. If you feed them broken tracking, messy targeting, and weak flyer creatives, they will happily burn your budget bringing you window shoppers.",
      "Inside Paid Ads & Conversion Architecture, I open up the exact campaign structure, pixel setup, 70/20/10 budget split, and creative hook framework I use to scale client brands predictably across Instagram, Facebook, Google, and TikTok.",
    ],
    painQuestions: [
      "Have you boosted posts repeatedly only to get likes from people who never actually pay?",
      "Do you feel lost inside Meta Ads Manager, Google Ads, or TikTok Ads and worried about wasting cash?",
      "Have you paid an ad manager who sent confusing click screenshots while your sales stayed flat?",
      "Do you want a clean, repeatable ad blueprint you can run yourself or hand straight to your team?",
    ],
    rootCauseHeadline:
      "The algorithm gives you literally what you ask for. Most people ask for likes instead of buyers.",
    rootCauseParagraphs: [
      "Without proper pixel tracking, warm retargeting, and buyer-first 3-second hooks, you are paying to reach cold strangers once and losing them forever.",
      "When you structure your ad account cleanly, every naira trains the platform to find more real buyers—so your cost per customer drops as you scale.",
    ],
    costOfWaitingItems: [
      "Continuing to burn ₦100k to ₦500k+ every month on boosted posts with zero predictable return.",
      "Losing 80% of interested people who checked your page once because you have no retargeting running.",
      "Staying stuck relying purely on luck and organic reach while competitors scale with paid traffic.",
    ],
    doodle: {
      leftTop: "Random Boosts",
      leftBottom: "Wasted Ad Spend",
      arrowLabel: "70/20/10 Ad System",
      rightTop: "Tracked Pixel + Hooks",
      rightBottom: "Predictable Daily Orders",
      caption: "Stop paying for vanity clicks. Build an ad machine that tracks real cash.",
    },
    roadmapTitle: "Your 14-Day Ad Launch Plan Inside This Course",
    roadmapSteps: [
      {
        phase: "Days 1–3",
        title: "Clean Up Your Pixels & Conversion Events",
        detail:
          "Follow Module 1 step by step so Meta, Google, and TikTok actually track real leads and purchases.",
      },
      {
        phase: "Days 4–7",
        title: "Build Your 70/20/10 Budget & Retargeting Pool",
        detail:
          "Set up cold acquisition and warm retargeting campaigns using Module 2 without risking your whole budget.",
      },
      {
        phase: "Days 8–14",
        title: "Launch 3 Winning Creative Hooks & Scale Safely",
        detail:
          "Apply Module 3 to test buyer-psychology creatives, cut losers fast, and scale winners by 20% to 30% safely.",
      },
    ],
  },

  "1000-customers-without-dancing": {
    openingHeadline:
      "You do not need to dance on TikTok or chase viral trends just to get steady paying customers every month.",
    openingParagraphs: [
      "Almost every business owner online today has been told the exact same lie: that if you are not jumping on trending sounds or dancing on camera every morning, nobody will buy from you.",
      "I wrote this free playbook to show you the calm, repeatable system that actually drives 1,000+ monthly customers for real brands—using buyer psychology, sharp offers, clean paid ads, and automated WhatsApp follow-up.",
      "You can download it free right below without even filling out a form, read it in 15 quiet minutes, and apply it straight to your business today.",
    ],
    painQuestions: [
      "Do you feel pressured to chase TikTok trends that do not even fit your personality or brand?",
      "Are you tired of posting consistently yet still wondering where your next 50 buyers will come from?",
      "Do you want a calm, proven marketing system that brings paying customers without turning you into a full-time entertainer?",
    ],
    rootCauseHeadline:
      "Viral views do not equal bank alerts. Clear buyer systems do.",
    rootCauseParagraphs: [
      "When your offer speaks directly to a real problem and connects smoothly into WhatsApp or web checkout plus follow-up, you do not need millions of random views—just the right buyers seeing the right message every week.",
    ],
    costOfWaitingItems: [
      "Wasting months chasing empty views instead of building a real customer acquisition engine.",
      "Burning out creating content that entertains strangers who never actually buy.",
    ],
    doodle: {
      leftTop: "Chasing Trends",
      leftBottom: "Views Without Sales",
      arrowLabel: "1,000-Customer Playbook",
      rightTop: "Offer + Psychology",
      rightBottom: "Steady Monthly Buyers",
      caption: "Download free below and apply the exact framework today.",
    },
    roadmapTitle: "How to Use This Free Playbook Today",
    roadmapSteps: [
      {
        phase: "15 Mins",
        title: "Download & Read Straight Through",
        detail:
          "Click the free download button below and read the 3 core shifts without distractions.",
      },
      {
        phase: "This Week",
        title: "Tighten Your Offer & Buyer Message",
        detail:
          "Apply Chapter 2 so your very next post or ad speaks to ready buyers.",
      },
      {
        phase: "This Month",
        title: "Connect Acquisition, Conversion & Follow-Up",
        detail:
          "Put the loop to work—or apply to have me build the full system with you 1-on-1.",
      },
    ],
  },

  "brand-people-love-playbook": {
    openingHeadline:
      "Why customers happily pay one brand double the price while ignoring cheaper competitors.",
    openingParagraphs: [
      "Look at the brands you personally love and buy from without thinking twice. You do not buy from them just because they are the cheapest. You buy from them because their story, their feel, and their message fit naturally into your everyday life.",
      "Most small and growing businesses trap themselves in exhausting price wars because they look and sound identical to ten other vendors on Instagram.",
      "I wrote How to Build a Brand People Love as a fast, zero-fluff playbook you can finish in one quiet evening and immediately use to separate your business from noisy competitors.",
    ],
    painQuestions: [
      "Do customers constantly compare your prices to cheaper vendors who do not match your quality?",
      "Does your brand page look and sound almost identical to everyone else in your niche?",
      "Do you struggle to explain clearly why a buyer should pick you over the next person?",
    ],
    rootCauseHeadline:
      "When you sound like everyone else, buyers only have one way to compare you: price.",
    rootCauseParagraphs: [
      "Real brand love is not built by an expensive logo. It is built by emotional familiarity, clear positioning, and speaking your buyer's exact everyday language consistently.",
    ],
    costOfWaitingItems: [
      "Staying trapped in tiring price arguments with every new customer.",
      "Working twice as hard for half the profit margin you deserve.",
    ],
    doodle: {
      leftTop: "Commodity Vendor",
      leftBottom: "Endless Price Wars",
      arrowLabel: "Brand Positioning",
      rightTop: "Loved Lifestyle Brand",
      rightBottom: "Premium Loyal Buyers",
      caption: "Make your brand the obvious first choice in your customer's mind.",
    },
    roadmapTitle: "How to Apply This Playbook in One Weekend",
    roadmapSteps: [
      {
        phase: "Evening 1",
        title: "Read & Run the Positioning Self-Audit",
        detail:
          "Spot every place your current bio, captions, and offers sound generic.",
      },
      {
        phase: "Day 2",
        title: "Rewrite Your Core Brand Story & Language",
        detail:
          "Use the templates inside Chapter 2 so your next post sounds unmistakably like your brand.",
      },
      {
        phase: "Week 2",
        title: "Run the Weekly Trust Loop",
        detail:
          "Follow Chapter 3 to turn quiet followers into loyal repeat buyers.",
      },
    ],
  },

  "offer-and-campaign-blueprint": {
    openingHeadline:
      "Stop launching great products to silence. Use the exact offer and 30-day campaign workbook behind ₦500M+ in sales.",
    openingParagraphs: [
      "Most launches fail weeks before launch day even arrives—not because the product is bad, but because the founder waited until Friday night to post a flyer and hope people buy.",
      "Inside The ₦500M Offer & Campaign Blueprint, I hand you the exact offer-building worksheets, 30-day warm-up calendar, creator brief templates, and 14-day WhatsApp closing scripts I use to turn launches into real revenue spikes.",
    ],
    painQuestions: [
      "Are you preparing to launch a new product or promo and worried nobody will notice?",
      "Do you struggle to structure an irresistible offer without slashing your margins to zero?",
      "Have you wasted money on influencers because you did not know how to brief them properly?",
    ],
    rootCauseHeadline:
      "A great launch is engineered 30 days before launch day, not improvised on launch morning.",
    rootCauseParagraphs: [
      "When you build anticipation first, stack undeniable value into your offer, brief creators clearly, and follow up warmly with every interested buyer, sales happen predictably.",
    ],
    costOfWaitingItems: [
      "Pouring months into a new product only to experience another quiet, stressful launch week.",
      "Leaving tens of thousands—or millions—on the table because undecided buyers were never followed up.",
    ],
    doodle: {
      leftTop: "Last-Minute Flyer",
      leftBottom: "Quiet Launch Day",
      arrowLabel: "30-Day Blueprint",
      rightTop: "Warm-Up + Strong Offer",
      rightBottom: "Sold-Out Launch Week",
      caption: "Your complete launch checklist from day 1 to final closing follow-up.",
    },
    roadmapTitle: "Your 30-Day Launch Execution Plan",
    roadmapSteps: [
      {
        phase: "Days 1–10",
        title: "Build Your Flagship Offer & Warm Up Audience",
        detail:
          "Complete the offer worksheet and start teasing the real problem your launch solves.",
      },
      {
        phase: "Days 11–20",
        title: "Brief Creators & Build Launch Waitlist",
        detail:
          "Send out your ready-to-use influencer briefs and collect eager early buyers.",
      },
      {
        phase: "Days 21–30",
        title: "Launch & Run the 14-Day WhatsApp Closing Scripts",
        detail:
          "Convert early demand and follow up warmly with every undecided buyer.",
      },
    ],
  },
};

export function getProductStory(
  slug: string,
  product?: {
    title: string;
    subtitle: string;
    description: string;
    type: "video-course" | "pdf-playbook";
    highlights?: string[];
    whoItIsFor?: string[];
  }
): ProductSalesStory {
  if (PRODUCT_SALES_STORIES[slug]) {
    return PRODUCT_SALES_STORIES[slug];
  }
  const base = PRODUCT_SALES_STORIES["psychology-of-selling"];
  if (!product) return base;

  return {
    ...base,
    openingHeadline: `Why most founders stay stuck without ${product.title}.`,
    openingParagraphs: [
      product.description || product.subtitle,
      "I built this directly from real client campaigns and lessons that have driven over ₦2B in revenue and 100,000+ customers across Nigeria and beyond.",
      "Everything inside is broken down in plain everyday English so you can apply it straight to your business today without guessing.",
    ],
    rootCauseHeadline: `What changes the moment you apply ${product.title}.`,
    rootCauseParagraphs: [
      `Instead of copying random tactics online, ${product.title} gives you a clear step-by-step system you can repeat every single week.`,
      "Follow it part by part, apply the exact framework to your own brand, and watch how differently buyers respond when they see your offer.",
    ],
    roadmapTitle: `Inside ${product.title}`,
  };
}
