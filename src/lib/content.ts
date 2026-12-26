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
    eyebrow: "FLAGSHIP SYSTEM",
    title: "The Growth System",
    shortTitle: "The Growth System",
    image: "/images/service-growth.jpg",
    tagline:
      "One connected Acquisition, Conversion, and Retention engine built around how your customers actually buy.",
    handwrittenAside: "Every piece feeds the next step.",
    summary:
      "Content ideas, scripting, creatives, Meta and Google ads, WhatsApp and web chatbots, conversion pages, and CRM follow-up working together.",
    heroStory: [
      "When a business has something genuinely valuable to offer, growth should not feel like guessing every month.",
      "Imagine waking up knowing exactly how new buyers are discovering your brand today, knowing that every single person who clicks or sends a message gets an instant, helpful response, and knowing that people who need a little more time are still being followed up with automatically.",
      "That is what The Growth System gives you. We bring your content, your paid ads, your chatbot, your website, and your CRM into one clear machine where every step supports the next.",
    ],
    visionTitle: "What changes when your marketing works as one connected flow",
    visionParagraphs: [
      "Instead of hoping a post goes viral or waiting for someone to manually reply to every DM, your brand runs on a calm, repeatable rhythm.",
      "Every creative has a job, every click lands on a page built to guide the buyer, every question gets answered in seconds, and every warm lead stays in your world until they are ready to pay.",
    ],
    pillars: [
      {
        number: "01",
        title: "Acquisition",
        description:
          "Bringing the right buyers to your brand consistently through stories, creatives, and targeted reach.",
        deliverables: [
          "Content ideas and weekly strategy tailored to your audience",
          "Natural, record-ready scripts that sound like a real leader",
          "Scroll-stopping marketing creatives for video and static placements",
          "Meta and Google Ads setup, targeting, and ongoing optimization",
          "Organic content flow, DM systems, and optional brand partnerships",
        ],
      },
      {
        number: "02",
        title: "Conversion",
        description:
          "Turning attention into booked calls and paying customers around the clock.",
        deliverables: [
          "AI-powered WhatsApp conversion system (Chatty and Sarah style)",
          "High-converting website or focused campaign landing pages",
          "Instant lead qualification and seamless booking handoff",
          "Clear offer storytelling that answers buyer questions naturally",
        ],
      },
      {
        number: "03",
        title: "Retention",
        description:
          "Keeping every interested person warm so today's audience becomes next month's revenue.",
        deliverables: [
          "Custom CRM pipeline built around your real sales flow",
          "Automated follow-up across WhatsApp and email",
          "Warm reactivation campaigns for prospects who needed time",
          "Customer relationship loops that encourage repeat buying",
        ],
      },
    ],
    proofHighlight: {
      label: "PROVEN IN THE REAL MARKET",
      stat: "₦2B+ Revenue Driven | 70,000+ Customers",
      story:
        "This exact three-part architecture is what we have applied across real estate, skincare e-commerce, agri-business, and consumer brands, including building Locari, Chatty, and Sarah.",
    },
    idealFor: [
      "Brands investing at least ₦500,000+ per month in marketing and ready to scale predictably",
      "Founders who want one dedicated partner connecting content, ads, chatbots, and CRM",
      "Growing businesses with a strong product ready for consistent inbound demand",
    ],
  },
  campaigns: {
    slug: "campaigns",
    eyebrow: "CAMPAIGN MARKETING",
    title: "Campaign Architecture",
    shortTitle: "Campaign Architecture",
    image: "/images/service-campaigns.jpg",
    tagline:
      "When you are launching something important, repositioning your brand, or ready for the market to truly notice you.",
    handwrittenAside: "Stories people remember and share.",
    summary:
      "Complete brand campaigns from the big creative idea and storytelling angle to scripts, creatives, and paid rollout.",
    heroStory: [
      "There are moments in a business when quiet weekly posting is not enough. You are introducing a new product, stepping into a bigger tier of the market, or repositioning how people see your brand.",
      "People rarely remember a plain promo flyer, yet they always remember a story that feels like their own life. When you build a campaign around a real human insight and back it with sharp creatives and smart distribution, your brand owns the conversation.",
      "With Campaign Architecture, we design the entire rollout from the core idea to the final conversion page so awareness turns directly into demand.",
    ],
    visionTitle: "How a memorable campaign moves your whole brand forward",
    visionParagraphs: [
      "We start by understanding what your audience is already thinking about right now, then we craft a campaign story that meets them there naturally.",
      "Every video, visual, ad placement, and landing page works together so the market feels your presence everywhere they look.",
    ],
    pillars: [
      {
        number: "01",
        title: "Positioning & Big Idea",
        description:
          "Finding the clear, memorable angle that separates your brand from everyone else in your category.",
        deliverables: [
          "Deep audience and market positioning research",
          "Core campaign narrative and messaging hierarchy",
          "Repositioning direction for brands leveling up",
        ],
      },
      {
        number: "02",
        title: "Storytelling & Creative Direction",
        description:
          "Crafting scripts, visuals, and landing pages that hold attention from the very first second.",
        deliverables: [
          "Hero campaign video scripts and visual storyboards",
          "Paid and organic creative direction across formats",
          "Dedicated campaign landing page narrative",
        ],
      },
      {
        number: "03",
        title: "Rollout & Paid Amplification",
        description:
          "Pairing your story with disciplined distribution across Meta, Google, and organic channels.",
        deliverables: [
          "Multi-week teaser, launch, and momentum calendar",
          "Meta and Google paid campaign architecture",
          "Conversion tracking and post-campaign growth report",
        ],
      },
    ],
    proofHighlight: {
      label: "CAMPAIGNS THAT CONVERT",
      stat: "50,000 to 70,000+ Customers Acquired",
      story:
        "From product launches to brand repositioning, every campaign we design pairs warm, relatable storytelling with a clear path to buy.",
    },
    idealFor: [
      "Brands launching a flagship product, new city, or seasonal push",
      "Established companies repositioning for higher-value customers",
      "Founders who want a bold creative campaign tied to real sales",
    ],
  },
  "branded-media": {
    slug: "branded-media",
    eyebrow: "CONTENT & MEDIA PRODUCTION",
    title: "Branded Media Studio",
    shortTitle: "Branded Media Studio",
    image: "/images/service-media.jpg",
    tagline:
      "Build an organic media brand that attracts your exact audience even before they are ready to buy today.",
    handwrittenAside: "100,000+ organic views on YouTube alone.",
    summary:
      "We build an editorial media arm around your brand that grows organic views and sends warm buyers back to you, just like The City did for Locari.",
    heroStory: [
      "Let me tell you a quick story about how this started.",
      "When we were building Locari, our real estate platform connecting people with apartments, I noticed something interesting. People came looking for a house, and some simply did not find their exact match that week. I did not want to lose them just because they were not ready that day.",
      "So I created a media brand called The City, telling real stories about city life and neighborhoods, with every episode naturally sponsored by Locari. That channel crossed over 100,000 organic views on YouTube alone and gained strong traction on Instagram too, bringing people right back to Locari every time a video played.",
    ],
    visionTitle: "Own an audience that looks forward to hearing from you",
    visionParagraphs: [
      "Only a small part of your market is ready to buy today, while the rest will be ready in two months or six months. A branded media channel keeps you in their life during that entire window.",
      "By the time they are ready to make a decision, they already feel like they know your brand personally.",
    ],
    pillars: [
      {
        number: "01",
        title: "Media Concept & Identity",
        description:
          "Creating a show or editorial channel built around the real lifestyle and curiosity of your ideal buyers.",
        deliverables: [
          "Show concept, naming, and visual identity",
          "Audience interest mapping for high organic sharing",
          "Natural sponsorship and brand integration framework",
        ],
      },
      {
        number: "02",
        title: "Scripting & Production Direction",
        description:
          "Sequential storytelling crafted for YouTube long-form and short-form social clips.",
        deliverables: [
          "Episode concepts, curiosity hooks, and full scripts",
          "Visual and filming direction for YouTube and Instagram",
          "Short-form cutdown strategy for Reels and TikTok",
        ],
      },
      {
        number: "03",
        title: "Organic to Customer Bridge",
        description:
          "Connecting every wave of organic views smoothly back into your sales pipeline.",
        deliverables: [
          "Natural in-episode callouts and conversion links",
          "DM and WhatsApp capture triggers",
          "Monthly performance review and topic expansion",
        ],
      },
    ],
    proofHighlight: {
      label: "LOCARI & THE CITY PROOF",
      stat: "100,000+ Organic YouTube Views",
      story:
        "Before Locari's main page even reached 100,000 views, The City crossed 100,000+ organic views on YouTube alone and grew strongly on Instagram, acting as a continuous organic discovery engine for Locari.",
    },
    idealFor: [
      "Brands that want lasting organic discovery alongside paid ads",
      "Real estate, lifestyle, consumer, fintech, and B2B companies",
      "Founders ready to build an owned audience they control",
    ],
  },
  "web-and-apps": {
    slug: "web-and-apps",
    eyebrow: "WEB & APP DEVELOPMENT",
    title: "Web & App Engineering",
    shortTitle: "Web & App Engineering",
    image: "/images/service-web.jpg",
    tagline:
      "Visual, interactive websites and custom web applications designed with a strategist's mind so they look unforgettable and convert naturally.",
    handwrittenAside: "Built for mobile and desktop from day one.",
    summary:
      "Cinematic brand websites, scroll-driven product pages, custom web apps, and seamless payment, booking, and CRM integrations.",
    heroStory: [
      "Your website is often the first real room a client walks into before they ever speak to you. Within a few seconds on their phone or laptop, they feel the standard of your brand.",
      "We design and engineer websites and applications that combine visual storytelling, smooth motion, clean mobile layouts, and real conversion architecture under the hood.",
      "Every button, scroll transition, qualification step, and payment link is built with one goal in mind: making it effortless for the right client to say yes.",
    ],
    visionTitle: "Design that feels like 2026 and performs like a top salesperson",
    visionParagraphs: [
      "From interactive product showcases and dedicated landing pages to full-stack client portals and booking engines, we handle both the visual craft and the engineering behind it.",
      "Everything is built mobile-first so whether someone visits from an Instagram link on their phone or a desktop screen at work, the experience feels smooth, fast, and unmistakable.",
    ],
    pillars: [
      {
        number: "01",
        title: "Visual UI/UX & Motion Design",
        description:
          "Editorial layouts, matching photography, and fluid scroll transitions tailored for mobile and desktop.",
        deliverables: [
          "Full site architecture and interactive flow planning",
          "Bespoke visual UI design across mobile and desktop",
          "Smooth scroll choreography and micro-interactions",
        ],
      },
      {
        number: "02",
        title: "Full-Stack Web & App Build",
        description:
          "Modern, fast engineering built to load quickly and scale cleanly as your business grows.",
        deliverables: [
          "Next.js and React front-end engineering",
          "Custom web applications, dashboards, and portals",
          "Dedicated storytelling landing pages for every product",
        ],
      },
      {
        number: "03",
        title: "Payments, Booking & CRM Plumbing",
        description:
          "Connected directly to the tools that run your business every day.",
        deliverables: [
          "Smart client qualification flows with conditional routing",
          "Paystack (NGN) and Stripe (USD) checkout integrations",
          "Calendar sync, WhatsApp chatbots, and CRM webhooks",
        ],
      },
    ],
    proofHighlight: {
      label: "REAL PRODUCT EXPERIENCE",
      stat: "End to End Product & Conversion Builds",
      story:
        "From building Locari and Chatty for real estate to Sarah, the AI WhatsApp sales assistant for Cecile Etoile skincare, every digital product we engineer is built to move real business numbers.",
    },
    idealFor: [
      "Founders and personal brands ready for a standout, story-driven website",
      "Companies building custom web apps, booking platforms, or SaaS products",
      "Brands running ads that need fast, high-converting product pages",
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
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "locari",
    brand: "Locari & The City",
    category: "Real Estate Platform | Branded Media & WhatsApp Conversion",
    metric: "100,000+ Organic YouTube Views",
    image: "/images/case-locari.jpg",
    headline: "Turning city storytelling into an organic demand engine for Locari.",
    story:
      "When people searched for apartments on Locari, some did not find their exact match on day one, and we wanted to stay connected with them. So we created The City, a dedicated media brand telling stories of neighborhoods and city life, naturally sponsored by Locari. It crossed over 100,000 organic views on YouTube alone and grew strongly on Instagram, guiding warm renters right into Locari's WhatsApp live virtual inspection flow.",
    whatWeBuilt: [
      "WhatsApp-first real estate platform with live virtual inspections",
      "The City organic media brand on YouTube and Instagram",
      "Direct content to WhatsApp conversion bridge",
    ],
    accentNote: "Built in public with real skin in the game.",
  },
  {
    id: "chatty-sarah",
    brand: "Chatty & Sarah",
    category: "AI-Powered WhatsApp Conversion Systems",
    metric: "24/7 AI Sales, Booking & Follow-Up",
    image: "/images/case-chati.jpg",
    headline: "AI WhatsApp assistants that talk to customers, sell, and follow up like your best rep.",
    story:
      "We built Chatty for Locari so renters can search real apartments, watch walkthrough videos, schedule live virtual inspections, and pay right inside WhatsApp while landlords get automated payouts. Then we built Sarah, an AI-powered WhatsApp sales assistant for Cecile Etoile skincare that greets buyers in seconds, runs a personal skin diagnostic, answers real product questions mid-chat, takes orders, and follows up automatically to keep customers engaged.",
    whatWeBuilt: [
      "Chatty: AI WhatsApp real estate discovery, live virtual tours & Paystack escrow",
      "Sarah: AI WhatsApp sales assistant with skin diagnostics, FAQ replies & ordering",
      "Automated WhatsApp follow-up and customer re-engagement loops",
    ],
    accentNote: "Talks, responds, sells, and follows up 24/7.",
  },
  {
    id: "multi-industry-growth",
    brand: "Agri-Business & Multi-Industry Clients",
    category: "The Growth System | Ads, Storytelling & Retention",
    metric: "₦2B+ Revenue | 70,000+ Customers",
    image: "/images/case-agri.jpg",
    headline: "Helping real brands across industries grow on a repeatable system.",
    story:
      "Across agri-business, real estate, consumer brands, and service businesses, connecting the story, the creatives, Meta and Google ads, the landing page, and CRM follow-up turned scattered effort into over ₦2B+ in combined revenue and 70,000+ customers acquired.",
    whatWeBuilt: [
      "Connected Meta and Google Ads plus organic content",
      "Story-driven landing pages and clear offer positioning",
      "CRM retention and repeat customer follow-up loops",
    ],
    accentNote: "Principles that work from Lagos to London.",
  },
];
