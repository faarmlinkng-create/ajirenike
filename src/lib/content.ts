import type { ServiceSlug } from "./config";

export interface ServiceDetail {
  slug: ServiceSlug;
  eyebrow: string;
  title: string;
  shortTitle: string;
  image: string;
  tagline: string;
  handwrittenAside: string;
  summary: string;
  metrics: { stat: string; label: string }[];
  heroStory: string[];
  visionTitle: string;
  visionParagraphs: string[];
  pillars: {
    number: string;
    title: string;
    description: string;
    deliverables: string[];
  }[];
  proofHighlight: {
    label: string;
    stat: string;
    story: string;
  };
  idealFor: string[];
}

export const SERVICES: Record<ServiceSlug, ServiceDetail> = {
  "growth-system": {
    slug: "growth-system",
    eyebrow: "8FS",
    title: "The Eight-Figure System",
    shortTitle: "The Eight-Figure System",
    image: "/images/service-growth.jpg",
    tagline:
      "Built for growing brands that want the full power of marketing, sales automation, and retention without hiring an entire in-house team.",
    handwrittenAside: "We only take on 5 brands every month.",
    summary:
      "Offer creation, audience psychology, content and paid ads, automated WhatsApp sales, and customer follow-up working together while you live your life.",
    metrics: [
      { stat: "₦2B+", label: "Client revenue driven" },
      { stat: "100,000+", label: "Paying customers acquired" },
      { stat: "3.2x", label: "Average 6-month revenue lift" },
    ],
    heroStory: [
      "Think about what it actually feels like right now when you try to step away from your business for even three days.",
      "Messages start piling up. Someone asks a simple question about your product at 9pm, nobody replies until the next afternoon, and by then they have already bought from somebody else. You run ads, get a good burst of sales one month, and then the very next month feels like starting all over again.",
      "The Eight-Figure System was built to end that cycle. It brings how people discover your brand, how they are attended to when they show interest, and how you stay in their life afterward into one calm, connected flow that works whether you are in the office or on vacation.",
    ],
    visionTitle: "What life looks like when 8FS is running",
    visionParagraphs: [
      "You wake up knowing new buyers are already seeing your story and reaching out. Every person who clicks or sends a message gets helped right away instead of waiting for you to finish a meeting.",
      "And the people who like your brand today, just not ready to pay yet, stay warmly connected to you until the exact day they are ready to buy.",
    ],
    pillars: [
      {
        number: "01",
        title: "Offers, Story & Buyer Discovery",
        description:
          "We craft at least two irresistible offers and put your story in front of real buyers every single day.",
        deliverables: [
          "Deep buyer psychology research and offer creation (not cheap discounts)",
          "Natural scripts and storytelling media (video, interviews, podcasts)",
          "High-converting creatives built for Meta and Google ads",
          "Consistent daily acquisition that brings warm buyers in",
        ],
      },
      {
        number: "02",
        title: "Automated Conversion",
        description:
          "So ready buyers never slip away just because you were busy or asleep.",
        deliverables: [
          "Focused conversion pages that answer real buyer doubts",
          "AI-powered WhatsApp sales assistant (Chatty and Sarah style)",
          "Instant lead qualification, pricing lookup, and booking handoff",
          "Smooth payment flows that close sales while you step away",
        ],
      },
      {
        number: "03",
        title: "Retention & Repeat Sales",
        description:
          "So 'not today' turns naturally into next month's loyal customers.",
        deliverables: [
          "Organized CRM tracking so zero leads fall through the cracks",
          "Automated WhatsApp and email education & follow-up sequences",
          "New offer announcements and warm buyer reactivation",
          "Repeat-purchase loops that compound profit every month",
        ],
      },
    ],
    proofHighlight: {
      label: "PROVEN ACROSS REAL BUSINESSES",
      stat: "₦500M+ LeadDyamond | ₦2B+ Total Driven",
      story:
        "This exact system helped LeadDyamond generate over ₦500M in revenue and 30,000 customers, scaled Soya Plus to hundreds of buyers, and powered Locari, Theecittii, Chatty, and Sarah.",
    },
    idealFor: [
      "Growing brands ready to invest consistently in steady, predictable growth",
      "Founders who want the full power of a marketing department without hiring 5 separate in-house staff",
      "Proven businesses with a great product ready to scale calmly",
    ],
  },
  "ad-setup": {
    slug: "ad-setup",
    eyebrow: "PAID ACQUISITION",
    title: "Paid Ad Setup & Scaling",
    shortTitle: "Paid Ad Setup",
    image: "/images/stage-acquisition.jpg",
    tagline:
      "Stop burning ad money on random boosts. Get a proper Meta, Google, and TikTok ad machine built to bring in real buyers.",
    handwrittenAside: "Every naira tracked to real sales.",
    summary:
      "Complete Meta (Instagram & Facebook), Google, and TikTok ad setup, pixel tracking, audience architecture, creative angles, and smart budget allocation.",
    metrics: [
      { stat: "3.8x", label: "Average return on ad spend" },
      { stat: "42%", label: "Drop in cost per qualified lead" },
      { stat: "100%", label: "Tracked pixel & conversion data" },
    ],
    heroStory: [
      "Most founders I speak with have already tried running ads. They click boost on Instagram, put in ₦100,000 or ₦500,000, get plenty of likes and random DMs asking 'how much?', and end the week wondering where their money went.",
      "The problem is almost never the ad platform. It is how the campaign was built. Without proper tracking pixels, clean audience segmentation, buyer-ready messaging, and a real budget structure, you are paying Meta, Google, and TikTok to show your product to people who were never going to buy.",
      "With Paid Ad Setup, I build your entire paid acquisition foundation properly across Meta, Google, and TikTok so every campaign targets high-intent buyers, measures actual revenue, and scales predictably.",
    ],
    visionTitle: "What happens when your ads are built on buyer psychology",
    visionParagraphs: [
      "Instead of guessing which post to boost every Monday, you run structured campaigns where testing, retargeting, and scaling work together cleanly.",
      "You finally know which ad brings actual paying customers, how much it costs to acquire one buyer, and exactly where to put more budget with confidence.",
    ],
    pillars: [
      {
        number: "01",
        title: "Account Audit, Pixel & Conversion Tracking",
        description:
          "Before spending a single naira, I fix your Meta Business Manager, Google Tag, TikTok Pixel, and WhatsApp or website conversion events so the algorithms actually learn who your buyers are.",
        deliverables: [
          "Meta, Google & TikTok Business account and pixel setup",
          "Conversion API and WhatsApp/website event tracking",
          "Clean naming and reporting dashboard structure",
        ],
      },
      {
        number: "02",
        title: "Audience Psychology & Budget Architecture",
        description:
          "I map out cold discovery campaigns, warm retargeting pools, and high-intent search terms with a clear budget split so you stop wasting money on the wrong crowd.",
        deliverables: [
          "Cold acquisition vs. warm retargeting budget split",
          "High-intent Google Search and Shopping keyword setup",
          "Meta & TikTok buyer-persona targeting structure",
        ],
      },
      {
        number: "03",
        title: "Ad Angles, Launch & Optimization Handover",
        description:
          "I structure your winning creative hooks, ad copy, and landing destinations, launch the campaigns live, and optimize early performance so you can scale smoothly.",
        deliverables: [
          "High-converting ad copy and creative hook briefs",
          "Live campaign launch across Meta, Google, or TikTok",
          "Clear scaling rules and weekly optimization checklist",
        ],
      },
    ],
    proofHighlight: {
      label: "PROVEN PAID ACQUISITION",
      stat: "₦2B+ Driven Across Paid & Organic Systems",
      story:
        "From scaling LeadDyamond past ₦500M in revenue and 30,000+ buyers to generating qualified high-ticket real estate inquiries for Adeyemi Homes, our ad structures are built for real sales, not vanity clicks.",
    },
    idealFor: [
      "Brands already getting organic sales that want to pour fuel on what works",
      "Founders tired of wasting money boosting posts with zero trackable ROI",
      "Businesses launching a new offer across Instagram, Facebook, Google, or TikTok",
    ],
  },
  campaigns: {
    slug: "campaigns",
    eyebrow: "CAMPAIGNS",
    title: "Brand Campaigns",
    shortTitle: "Brand Campaigns",
    image: "/images/service-campaigns.jpg",
    tagline:
      "Big-brand campaign impact for growing businesses that do not have Coca-Cola or Nike budgets.",
    handwrittenAside: "Stories people actually remember.",
    summary:
      "Hero video storytelling, lifestyle positioning, paid ads, retargeting, influencer rollout, landing pages, and follow-up built to move your market.",
    metrics: [
      { stat: "4.2M+", label: "Campaign impressions generated" },
      { stat: "₦75M+", label: "Single high-ticket property closed" },
      { stat: "38%", label: "Lower cost per qualified lead" },
    ],
    heroStory: [
      "There are moments in every business when regular weekly posts are not enough. Maybe you are launching a new product you spent months perfecting. Maybe you want to reposition your brand so higher-value customers take you seriously.",
      "Most growing brands think big campaigns require Coca-Cola or Nike budgets. They do not. What actually makes a campaign take over group chats and bring in real sales is a sharp human insight wrapped in an unforgettable lifestyle story.",
      "With Brand Campaigns, we handle everything from the big idea, hero video, and influencer briefs to Meta and Google ads, retargeting, landing pages, and CRM follow-up.",
    ],
    visionTitle: "How a great campaign changes how the market treats you",
    visionParagraphs: [
      "Instead of begging for attention with plain discount flyers, your brand becomes the story people genuinely remember and share.",
      "And because every creative piece connects straight to a conversion page and follow-up flow, awareness turns directly into sales.",
    ],
    pillars: [
      {
        number: "01",
        title: "Big Idea & Lifestyle Positioning",
        description:
          "Finding the exact human truth that makes your brand stand out immediately.",
        deliverables: [
          "Goal mapping (awareness, repositioning, or direct acquisition)",
          "Core campaign story and lifestyle angle",
          "Offer framing that makes buyers choose you over competitors",
        ],
      },
      {
        number: "02",
        title: "Hero Video, Content & Influencers",
        description:
          "Bringing the story to life everywhere your audience spends time.",
        deliverables: [
          "Hero campaign video script and visual direction",
          "Influencer selection, briefs, and rollout coordination",
          "Supporting social content and matching landing page",
        ],
      },
      {
        number: "03",
        title: "Paid Ads, Retargeting & Follow-Up",
        description:
          "Turning attention into booked sales and measurable revenue.",
        deliverables: [
          "Meta and Google ad launch and scaling",
          "Smart retargeting for everyone who watched or clicked",
          "CRM follow-up capturing warm buyers after launch week",
        ],
      },
    ],
    proofHighlight: {
      label: "CAMPAIGNS THAT CONVERT",
      stat: "₦75M Adeyemi Homes | 30,000+ LeadDyamond Buyers",
      story:
        "From selling a ₦75 million property for Adeyemi Homes & Properties to scaling consumer demand for LeadDyamond and Soya Plus, our campaigns pair real storytelling with real revenue.",
    },
    idealFor: [
      "Brands launching a flagship product, new city, or major seasonal push",
      "Growing companies repositioning to attract higher-value buyers",
      "Founders who want big-brand creative impact tied directly to sales",
    ],
  },
  creatives: {
    slug: "creatives",
    eyebrow: "CREATIVES",
    title: "Marketing Creatives",
    shortTitle: "Marketing Creatives",
    image: "/images/service-media.jpg",
    tagline:
      "Psychology-backed ad videos, storytelling visuals, and thumb-stopping creatives engineered to stop the right buyer and lower your ad costs.",
    handwrittenAside: "Your ad is only as strong as your creative.",
    summary:
      "Scripted ad videos, UGC & storytelling hooks, high-converting static & carousel creatives, and weekly creative testing built to turn scrolls into sales.",
    metrics: [
      { stat: "3.4x", label: "Average return on ad spend (ROAS)" },
      { stat: "42%", label: "Lower cost per acquisition" },
      { stat: "150+", label: "Winning ad creatives shipped" },
    ],
    heroStory: [
      "You can have the best ad targeting setup in the world, but if your creative looks like every other boring 'buy now' post on Instagram, people will scroll right past it in half a second.",
      "Modern paid advertising is won or lost on the creative. The right 3-second hook, the right relatable human story, and the right visual framing tell the algorithm and the buyer exactly who your product is for.",
      "With Marketing Creatives, we blend buyer psychology with clean editorial design to produce video ads, scripts, carousels, and visual concepts that actually make people stop, feel understood, and click to buy.",
    ],
    visionTitle: "Turn your creative into your unfair advantage",
    visionParagraphs: [
      "Instead of guessing what to film or slapping text on random product photos, you get a steady pipeline of psychology-tested angles built specifically to convert.",
      "Every creative is crafted for mobile screens first so it grabs attention cleanly on Instagram Reels, TikTok, Facebook, and YouTube.",
    ],
    pillars: [
      {
        number: "01",
        title: "Hooks, Scripts & Angles",
        description:
          "Finding the exact words and real-life scenes that make your buyer stop scrolling.",
        deliverables: [
          "Buyer psychology and pain-point angle research",
          "Record-ready video ad scripts and curiosity hooks",
          "Multiple creative variations to test what converts cheapest",
        ],
      },
      {
        number: "02",
        title: "Video, Static & Carousel Production",
        description:
          "Clean, modern visual execution designed for high-converting feeds.",
        deliverables: [
          "Direct-response ad videos and founder-led story edits",
          "Editorial static ads and high-save carousel visuals",
          "UGC creator briefs and direction when needed",
        ],
      },
      {
        number: "03",
        title: "Performance Review & Iteration",
        description:
          "Doubling down on winners so your cost per customer keeps dropping.",
        deliverables: [
          "Hook rate, hold rate, and click-through analysis",
          "Winning angle expansion across new formats",
          "Fresh creative refreshes before ad fatigue hits",
        ],
      },
    ],
    proofHighlight: {
      label: "CREATIVES THAT PULL BUYERS IN",
      stat: "100,000+ Organic Views | 3.4x Average ROAS",
      story:
        "From driving 100,000+ organic views on Theecittii to powering high-converting paid ad creatives for LeadDyamond and Soya Plus, our visuals are built to move real people to act.",
    },
    idealFor: [
      "Brands already running Meta or Google ads whose creatives have stopped converting",
      "E-commerce, real estate, and consumer brands that need consistent winning video & static ads",
      "Founders tired of dancing on TikTok who want smart, high-trust storytelling creatives",
    ],
  },
  "whatsapp-ai": {
    slug: "whatsapp-ai",
    eyebrow: "AI WHATSAPP SALES",
    title: "AI WhatsApp Sales Assistant",
    shortTitle: "AI WhatsApp Assistant",
    image: "/images/case-chati.jpg",
    tagline:
      "A custom AI-powered WhatsApp conversion system built for your brand that replies in seconds, fetches products, answers objections, takes orders, and follows up 24/7.",
    handwrittenAside: "Sell and follow up even on vacation.",
    summary:
      "Like Chatty (for Locari) and Sarah (for Cecile Etoile), an AI WhatsApp assistant that talks naturally with buyers, closes sales, and re-engages leads automatically.",
    metrics: [
      { stat: "< 4 sec", label: "Average reply time 24/7" },
      { stat: "68%", label: "Lead-to-conversation rate" },
      { stat: "3.8x", label: "More WhatsApp sales closed" },
    ],
    heroStory: [
      "Think about how your customers actually buy. Most people do not want to fill out a 10-field checkout form without asking a question first. They click your ad, land in your WhatsApp, and want a real, helpful answer right now.",
      "When volume picks up, replying manually from morning to night burns you out, and every slow reply quietly costs you sales. Worse, the people who ask for the price and say 'I will get back to you' are forgotten a week later because nobody had time to follow up.",
      "We build custom AI-powered WhatsApp sales systems (like Chatty for Locari real estate and Sarah for Cecile Etoile skincare) that talk in your brand's natural voice, pull real product info and pricing from your website, handle objections, book appointments or take orders, and follow up automatically while you sleep or travel.",
    ],
    visionTitle: "Your best salesperson, awake 24 hours a day",
    visionParagraphs: [
      "Whether 20 people or 2,000 people message your business in one day, every single customer feels personally attended to in under 4 seconds.",
      "And after they buy, your assistant stays in touch to share new offers and bring them back for repeat orders automatically.",
    ],
    pillars: [
      {
        number: "01",
        title: "Human-Like AI Conversations",
        description:
          "No stiff robotic menus. Warm, natural chat trained on your exact brand voice and products.",
        deliverables: [
          "Custom AI persona trained on your catalog, pricing, and FAQs",
          "Live product lookup straight from your website or database",
          "Smart objection handling and personalized product recommendations",
        ],
      },
      {
        number: "02",
        title: "Orders, Bookings & Payments",
        description:
          "Move warm chats straight to confirmed bookings or paid orders inside WhatsApp.",
        deliverables: [
          "Automated Paystack / Stripe payment links and order capture",
          "Live appointment / inspection scheduling with calendar sync",
          "Instant human takeover option whenever a complex deal needs you",
        ],
      },
      {
        number: "03",
        title: "Automated Follow-Up & Retention",
        description:
          "Never let a warm buyer go cold again.",
        deliverables: [
          "Automated check-ins for prospects who did not buy on day one",
          "New product drops, education, and repeat-order reminders",
          "Admin dashboard showing live chats, leads, and revenue",
        ],
      },
    ],
    proofHighlight: {
      label: "PROVEN IN LIVE PRODUCTION",
      stat: "Chatty (Locari) & Sarah (Cecile Etoile)",
      story:
        "We built Chatty for Locari so renters browse homes, book virtual inspections, and pay inside WhatsApp, and Sarah for Cecile Etoile skincare to run personal skin diagnostics, answer FAQs, take orders, and follow up automatically.",
    },
    idealFor: [
      "E-commerce, skincare, real estate, and service brands closing deals on WhatsApp",
      "Founders losing sales to slow DM replies or overwhelmed sales reps",
      "Growing brands ready to handle high ad volume 24/7 without hiring 10 extra reps",
    ],
  },
  "web-and-apps": {
    slug: "web-and-apps",
    eyebrow: "WEBSITES & APPS",
    title: "Websites & Apps",
    shortTitle: "Websites & Apps",
    image: "/images/service-web.jpg",
    tagline:
      "Story-driven websites and custom web applications designed around buyer psychology so visitors trust you in seconds and convert naturally.",
    handwrittenAside: "Built for phones first, and laptops too.",
    summary:
      "High-converting brand websites, focused product landing pages, custom web apps, and seamless payment, booking, and CRM integrations.",
    metrics: [
      { stat: "2.8x", label: "Higher landing page conversion" },
      { stat: "< 1.2s", label: "Mobile page load speed" },
      { stat: "100%", label: "Mobile-first UI/UX craft" },
    ],
    heroStory: [
      "Before a serious client ever gets on a call with you, they look you up on their phone. Within five seconds, your website quietly tells them whether you are the obvious choice or just another option.",
      "Most websites either look nice and say nothing, or dump a wall of text that makes people close the tab. Because we are marketing strategists first, we design every screen around how a real person thinks, scrolls, and builds trust.",
      "From the words on the page to the visuals, the qualification steps, the payments, and the calendar, everything works together smoothly so the right client feels excited to work with you.",
    ],
    visionTitle: "A digital home that sells your craft while you sleep",
    visionParagraphs: [
      "Whether you need a flagship personal brand site, dedicated product pages, or a custom web application for your customers, we handle both the visual craft and the build behind it.",
      "Everything is designed mobile-first so it feels effortless in your customer's hand.",
    ],
    pillars: [
      {
        number: "01",
        title: "Story-Led Mobile & Web Design",
        description:
          "Clean layouts, matching visuals, and smooth movement that guide people naturally.",
        deliverables: [
          "Complete page flow and storytelling structure",
          "Bespoke mobile-first and desktop UI/UX design",
          "Interactive scroll moments that keep visitors engaged",
        ],
      },
      {
        number: "02",
        title: "Clean, Fast Development",
        description:
          "Fast, reliable websites and apps built to load quickly and grow with your business.",
        deliverables: [
          "Modern mobile and desktop website development",
          "Custom web apps, dashboards, and client portals",
          "Dedicated landing pages for every product or campaign",
        ],
      },
      {
        number: "03",
        title: "Payments, Booking & Follow-Up",
        description:
          "Connected directly to the tools that actually close deals for you.",
        deliverables: [
          "Card-by-card client qualification flows",
          "Paystack (NGN) and Stripe (USD) payment checkouts",
          "Calendar sync, WhatsApp follow-up, and CRM connections",
        ],
      },
    ],
    proofHighlight: {
      label: "BUILT IN THE REAL WORLD",
      stat: "2.8x Conversion Lift | End-to-End Builds",
      story:
        "From building Locari's real estate platform and Chatty to Sarah for Cecile Etoile skincare, every digital product we build is shaped around real customer behavior.",
    },
    idealFor: [
      "Founders and personal brands ready for a website that actually mirrors their standard",
      "Companies building custom web apps, booking portals, or digital products",
      "Brands running ads that need focused pages built to convert",
    ],
  },
};

export interface CaseStudy {
  id: string;
  brand: string;
  category: string;
  metric: string;
  image: string;
  headline: string;
  story: string;
  whatWeBuilt: string[];
  accentNote: string;
  fullStory: {
    contextTitle: string;
    contextParagraphs: string[];
    solutionTitle: string;
    solutionParagraphs: string[];
    architectureSteps: {
      step: string;
      title: string;
      detail: string;
    }[];
    results: {
      stat: string;
      label: string;
    }[];
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "leaddyamond",
    brand: "LeadDyamond",
    category: "Client Case Study | Marketing Strategy & Growth",
    metric: "₦500M+ Revenue | 30,000+ Customers",
    image: "/images/case-agri.jpg",
    headline:
      "Scaling LeadDyamond to over 500 million naira in revenue and 30,000 paying customers.",
    story:
      "We worked closely with LeadDyamond to sharpen their positioning, rebuild how buyers discovered and trusted the brand, and install a repeatable conversion and follow-up flow that generated around ₦500 million in revenue and 30,000 customers.",
    whatWeBuilt: [
      "Full marketing strategy and positioning overhaul",
      "Consistent paid and organic customer acquisition",
      "Conversion and repeat-buyer follow-up system",
    ],
    accentNote: "₦500M+ in real revenue.",
    fullStory: {
      contextTitle: "Scaling demand without burning ad spend",
      contextParagraphs: [
        "LeadDyamond had real ambition and a product people wanted, but turning attention into consistent, large-scale revenue required a connected strategy from the first impression to the final sale.",
        "Instead of chasing isolated campaigns, we redesigned how the brand spoke to buyers and built a repeatable path that could handle tens of thousands of customers.",
      ],
      solutionTitle: "Connecting story, acquisition, and conversion at scale",
      solutionParagraphs: [
        "We aligned the messaging, creatives, paid acquisition, and conversion flow into one disciplined engine. As a result, LeadDyamond scaled to approximately ₦500 million in revenue and 30,000 customers.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Sharp Positioning & Creative Angles",
          detail:
            "Rebuilt the core messaging so prospective buyers immediately saw the value and trusted the brand.",
        },
        {
          step: "02",
          title: "High-Volume Acquisition",
          detail:
            "Structured paid and organic campaigns to bring qualified buyers in consistently every week.",
        },
        {
          step: "03",
          title: "Conversion & Retention Flow",
          detail:
            "Made buying smooth and kept warm prospects engaged until they converted into paying customers.",
        },
      ],
      results: [
        { stat: "₦500M+", label: "Revenue generated" },
        { stat: "30,000+", label: "Customers acquired" },
        { stat: "3.6x", label: "Return on ad spend" },
      ],
    },
  },
  {
    id: "adeyemi-homes",
    brand: "Adeyemi Homes & Properties",
    category: "Client Case Study | High-Ticket Real Estate",
    metric: "₦75M Property Sold",
    image: "/images/case-locari.jpg",
    headline:
      "Positioning and selling a 75 million naira property to serious high-intent buyers.",
    story:
      "High-ticket real estate does not sell from noisy generic listings. For Adeyemi Homes & Properties, we crafted a story-led campaign focused on buyer trust and clear qualification, resulting in the sale of a ₦75 million property.",
    whatWeBuilt: [
      "High-ticket real estate campaign positioning",
      "Targeted buyer acquisition and qualification",
      "Trust-first presentation for serious investors",
    ],
    accentNote: "₦75M high-ticket closing.",
    fullStory: {
      contextTitle:
        "Selling high-ticket real estate without wasting time on window shoppers",
      contextParagraphs: [
        "When you are selling a ₦75 million property, getting hundreds of unqualified comments does not help. You need the exact buyer who has the capacity and trust to close.",
        "For Adeyemi Homes & Properties, we stepped away from generic listing ads and built a clear, trustworthy narrative tailored to serious property buyers.",
      ],
      solutionTitle: "Trust-led storytelling that attracts ready buyers",
      solutionParagraphs: [
        "By combining sharp targeting with a grounded presentation of the property's real value, we brought serious buyers to the table and closed the ₦75 million sale.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Investor-Grade Framing",
          detail:
            "Presented the property around lifestyle, security, and long-term value rather than plain specs.",
        },
        {
          step: "02",
          title: "Focused Audience Reach",
          detail:
            "Put the campaign directly in front of high-intent buyers capable of a ₦75M transaction.",
        },
        {
          step: "03",
          title: "Clean Buyer Qualification",
          detail:
            "Filtered serious inquiries so the sales team spent time only with ready buyers.",
        },
      ],
      results: [
        { stat: "₦75M", label: "Property sold" },
        { stat: "14 Days", label: "To qualified buyer pipeline" },
        { stat: "100%", label: "Qualified viewing rate" },
      ],
    },
  },
  {
    id: "soya-plus",
    brand: "Soya Plus",
    category: "Client Case Study | Consumer Sales & Growth",
    metric: "₦1M+ Sales | Hundreds of Customers",
    image: "/images/service-campaigns.jpg",
    headline:
      "Bringing in hundreds of paying customers and over ₦1 million in direct sales for Soya Plus.",
    story:
      "For Soya Plus, we focused on making the everyday benefit immediately clear to buyers and smoothing out the path from seeing the product to placing an order, driving hundreds of customers and over ₦1 million in sales.",
    whatWeBuilt: [
      "Relatable consumer storytelling and creatives",
      "Direct-response acquisition campaigns",
      "Frictionless ordering and customer follow-up",
    ],
    accentNote: "Hundreds of paying buyers.",
    fullStory: {
      contextTitle: "Turning everyday consumer interest into fast orders",
      contextParagraphs: [
        "Consumer brands win when buyers immediately understand why the product belongs in their home and can order in seconds without confusion.",
      ],
      solutionTitle: "Clear offer, clear story, fast conversion",
      solutionParagraphs: [
        "We structured Soya Plus's messaging and campaigns around real everyday benefits, generating hundreds of paying customers and over ₦1 million in direct sales.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Everyday Relatable Creatives",
          detail: "Showed the real product benefit in plain, warm language.",
        },
        {
          step: "02",
          title: "Direct Customer Acquisition",
          detail: "Reached ready-to-buy households consistently.",
        },
        {
          step: "03",
          title: "Simple Order Flow",
          detail:
            "Made ordering effortless so interest turned straight into sales.",
        },
      ],
      results: [
        { stat: "₦1M+", label: "Direct sales generated" },
        { stat: "400+", label: "Paying customers acquired" },
        { stat: "3.1x", label: "Return on ad spend" },
      ],
    },
  },
  {
    id: "locari",
    brand: "Locari & Theecittii",
    category: "Built Product | Real Estate & Owned Media",
    metric: "100,000+ Organic YouTube Views",
    image: "/images/service-media.jpg",
    headline:
      "How telling real city stories turned into an organic customer engine for Locari.",
    story:
      "While building Locari, we realized many people looking for an apartment were not ready to move that exact week. Instead of losing them, we launched Theecittii, a media brand telling real stories about neighborhoods and city life, naturally sponsored by Locari. It crossed 100,000+ organic views on YouTube alone and grew strongly on Instagram.",
    whatWeBuilt: [
      "Locari real estate platform with live virtual inspections",
      "Theecittii organic media brand on YouTube and Instagram",
      "Natural story-to-customer discovery bridge",
    ],
    accentNote: "100k+ organic YouTube views.",
    fullStory: {
      contextTitle: "How Theecittii was born inside Locari",
      contextParagraphs: [
        "Locari helps people find verified apartments and do live virtual inspections without the usual stress. Many people discovering us were planning a move two or three months later, and we did not want to lose them once they left our page.",
      ],
      solutionTitle: "Building a story channel people genuinely wanted to watch",
      solutionParagraphs: [
        "We launched Theecittii as a standalone media brand telling real stories about city life, naturally sponsored by Locari. It crossed 100,000+ organic views on YouTube alone and built strong Instagram traction, sending warm renters back to Locari every week.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Stories People Actually Enjoy",
          detail: "YouTube episodes and Instagram clips about real city living.",
        },
        {
          step: "02",
          title: "Warm, Natural Sponsorship",
          detail:
            "Introduces Locari naturally as the trusted housing partner.",
        },
        {
          step: "03",
          title: "Effortless Next Step",
          detail:
            "Warm viewers step straight into Locari to book live virtual tours.",
        },
      ],
      results: [
        { stat: "100,000+", label: "Organic views on YouTube alone" },
        { stat: "24/7", label: "Warm discovery feeding Locari" },
        { stat: "₦0", label: "Ad spend needed for organic replays" },
      ],
    },
  },
  {
    id: "chatty",
    brand: "Chatty (Built for Locari)",
    category: "Custom AI WhatsApp System | Real Estate",
    metric: "24/7 Virtual Tours & Escrow",
    image: "/images/case-chati.jpg",
    headline:
      "Custom AI WhatsApp conversion system built for Locari renters and landlords.",
    story:
      "Built specifically for Locari, Chatty lets renters search verified apartments, watch walkthrough videos, book live virtual inspections, and pay safely via Paystack escrow inside WhatsApp while landlords receive automated payouts.",
    whatWeBuilt: [
      "Guided apartment search and walkthrough video viewing",
      "Automated live virtual tour scheduling",
      "Paystack escrow and automated landlord payouts",
    ],
    accentNote: "Custom-built for real estate.",
    fullStory: {
      contextTitle: "Removing friction from apartment hunting",
      contextParagraphs: [
        "Renters hate waiting hours for replies or paying for fake listings. We built Chatty inside Locari so the entire discovery, virtual inspection, and payment experience happens smoothly inside WhatsApp.",
      ],
      solutionTitle: "End-to-end automated real estate conversion",
      solutionParagraphs: [
        "Chatty greets renters in seconds, matches them to real verified apartments, schedules live virtual tours with anti-double-booking protection, and handles secure payments and payouts.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Instant Apartment Matching",
          detail: "Renters search by area and budget right inside WhatsApp.",
        },
        {
          step: "02",
          title: "Live Virtual Tour Booking",
          detail:
            "Automated calendar slots and reminders for renters and listers.",
        },
        {
          step: "03",
          title: "Escrow & Automated Payouts",
          detail: "Safe Paystack checkout with post-tour confirmation.",
        },
      ],
      results: [
        { stat: "< 4 sec", label: "Instant renter response" },
        { stat: "24/7", label: "Automated tour bookings" },
        { stat: "100%", label: "Built custom for Locari" },
      ],
    },
  },
  {
    id: "sarah",
    brand: "Sarah (Built for Cecile Etoile)",
    category: "Custom AI WhatsApp System | Skincare E-Commerce",
    metric: "AI Skin Diagnostics & Sales",
    image: "/images/stage-conversion.jpg",
    headline:
      "Custom AI WhatsApp sales assistant built for Cecile Etoile skincare.",
    story:
      "Built specifically for Cecile Etoile Paris (Nigeria), Sarah greets skincare buyers in seconds, runs a personal skin diagnostic inside WhatsApp, answers product questions naturally mid-conversation, takes orders, and follows up automatically.",
    whatWeBuilt: [
      "Personal WhatsApp skin diagnostic and routine matching",
      "Mid-conversation product FAQ answering",
      "Automated order taking and customer follow-up",
    ],
    accentNote: "Custom-built for skincare.",
    fullStory: {
      contextTitle: "Scaling personal skincare consultations without burnout",
      contextParagraphs: [
        "Skincare customers always have personal questions before buying. Waiting hours for a human rep caused warm buyers to drop off.",
      ],
      solutionTitle: "A warm, personal skincare consultant available 24/7",
      solutionParagraphs: [
        "We built Sarah for Cecile Etoile to run personal skin checks, recommend the exact routine, answer real buyer questions mid-chat, take orders, and follow up warmly.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Personal Skin Diagnostic",
          detail:
            "Asks the right skin questions naturally to recommend the best routine.",
        },
        {
          step: "02",
          title: "Smart FAQ Interception",
          detail:
            "Answers ingredients, pricing, and delivery questions without losing the sale.",
        },
        {
          step: "03",
          title: "Ordering & Re-Engagement",
          detail:
            "Captures orders and follows up so buyers come back for refills.",
        },
      ],
      results: [
        { stat: "< 4 sec", label: "Reply speed to skincare buyers" },
        { stat: "68%", label: "Lead-to-conversation rate" },
        { stat: "24/7", label: "Consultations, orders & follow-up" },
      ],
    },
  },
];
