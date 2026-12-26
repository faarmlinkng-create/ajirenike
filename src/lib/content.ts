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
    eyebrow: "FLAGSHIP PRODUCT",
    title: "The Eight-Figure System",
    shortTitle: "The Eight-Figure System",
    image: "/images/service-growth.jpg",
    tagline:
      "For business owners who want steady buyers, effortless conversions, and real follow-up so the business keeps selling even when they step away.",
    handwrittenAside: "Take a week off without losing sales.",
    summary:
      "Our flagship marketing and conversion product. Everything you need so the right people find you, feel taken care of immediately, and keep coming back to buy.",
    heroStory: [
      "Think about what it actually feels like right now when you try to step away from your business for even three days.",
      "Messages start piling up. Someone asks a simple question about your product at 9pm, nobody replies until the next afternoon, and by then they have already bought from somebody else. You run ads, get a good burst of sales one month, and then the very next month feels like starting all over again.",
      "The Eight-Figure System was built to end that cycle. It brings how people discover your brand, how they are attended to when they show interest, and how you stay in their life afterward into one calm, connected flow that works whether you are in the office or on vacation.",
    ],
    visionTitle: "What life looks like when the system is running",
    visionParagraphs: [
      "You wake up knowing new buyers are already seeing your story and reaching out. Every person who clicks or sends a message gets helped right away instead of waiting for you to finish a meeting.",
      "And the people who like your brand today, just not ready to pay yet, stay warmly connected to you until the exact day they are ready to buy.",
    ],
    pillars: [
      {
        number: "01",
        title: "Bringing The Right Buyers In",
        description:
          "So you stop guessing where next month's customers are coming from.",
        deliverables: [
          "Story-driven content ideas that mirror your buyers' real life",
          "Natural scripts written in a warm voice people actually trust",
          "Visual creatives built to stop the right person, not everyone",
          "Meta and Google ads structured around real buying intent",
          "Organic reach, DM flow, and optional brand partnerships",
        ],
      },
      {
        number: "02",
        title: "Turning Interest Into Sales",
        description:
          "So ready buyers never slip away just because you were busy or asleep.",
        deliverables: [
          "Conversion websites and landing pages that answer real doubts",
          "Optional automated WhatsApp sales assistants (like Chatty and Sarah that we built for real estate and skincare brands)",
          "Instant lead qualification and smooth booking or payment handoff",
          "Clear offer framing that makes saying yes feel easy",
        ],
      },
      {
        number: "03",
        title: "Keeping Every Good Lead Warm",
        description:
          "So 'not today' turns naturally into next month's loyal customers.",
        deliverables: [
          "Simple, organized customer tracking so nobody falls through the cracks",
          "Natural follow-up messages across WhatsApp and email",
          "Check-ins that bring quiet prospects back when timing is right",
          "Repeat-buyer journeys that grow every customer's lifetime value",
        ],
      },
    ],
    proofHighlight: {
      label: "PROVEN ACROSS REAL BUSINESSES",
      stat: "₦2B+ Revenue Driven | 70,000+ Customers",
      story:
        "This is the same thinking we have used while helping brands across real estate, skincare, agri-business, and consumer markets drive over 2 billion naira in revenue and build products like Locari, Theecittii, Chatty, and Sarah.",
    },
    idealFor: [
      "Business owners investing at least ₦500,000+ per month in marketing who want steady, predictable growth",
      "Founders tired of carrying every sale on their own phone and ready for a system that works while they live their life",
      "Proven businesses with a great product that simply need the right marketing and conversion engine behind it",
    ],
  },
  campaigns: {
    slug: "campaigns",
    eyebrow: "CAMPAIGN MARKETING",
    title: "Campaign Architecture",
    shortTitle: "Campaign Architecture",
    image: "/images/service-campaigns.jpg",
    tagline:
      "When you are launching something important, repositioning your brand, or ready for the market to finally notice you.",
    handwrittenAside: "Stories people actually remember.",
    summary:
      "Full brand campaigns built around a real human story so your launch or repositioning moves the market and brings in buyers.",
    heroStory: [
      "There are moments in every business when regular weekly posts are not enough. Maybe you are launching a new product you spent months perfecting. Maybe you have outgrown how people used to see your brand and you want to step into a bigger room.",
      "Most brands handle that moment by putting up a plain flyer with a discount and hoping people care. People scroll right past flyers. What makes someone stop, watch, and tell a friend is a story that feels like their own life.",
      "With Campaign Architecture, we sit down, find the exact human truth behind what you are selling, build the entire creative story around it, and put it in front of the exact people who need to see it.",
    ],
    visionTitle: "How a great campaign changes how the market treats you",
    visionParagraphs: [
      "Instead of begging for attention, your brand becomes the one people are talking about in group chats and DMs.",
      "And because we tie every creative piece to a clear place to buy or book, that attention turns directly into real revenue.",
    ],
    pillars: [
      {
        number: "01",
        title: "Finding The Real Angle",
        description:
          "Discovering the honest, relatable story that makes your brand stand out immediately.",
        deliverables: [
          "Deep look into what your customers are actually feeling right now",
          "Clear campaign story and positioning direction",
          "Messaging that makes your offer feel obvious and trustworthy",
        ],
      },
      {
        number: "02",
        title: "Bringing The Story To Life",
        description:
          "Crafting scripts, visuals, and pages that pull people in from the first second.",
        deliverables: [
          "Hero campaign video scripts and creative direction",
          "Social and paid creatives across video and static formats",
          "A matching landing page that carries the exact same story",
        ],
      },
      {
        number: "03",
        title: "Putting It Everywhere They Look",
        description:
          "Backing a strong story with disciplined distribution so it actually reaches buyers.",
        deliverables: [
          "Multi-week teaser, launch, and momentum rollout plan",
          "Meta and Google paid campaign setup and management",
          "Clear tracking so you see what every naira or dollar brought back",
        ],
      },
    ],
    proofHighlight: {
      label: "STORYTELLING THAT SELLS",
      stat: "50,000 to 70,000+ Customers Acquired",
      story:
        "From new product launches to brand repositioning, every campaign we build blends warm everyday storytelling with a smooth path for customers to pay.",
    },
    idealFor: [
      "Brands launching a new product, new city, or major seasonal push",
      "Growing companies repositioning to attract higher-value customers",
      "Founders who want a memorable campaign tied directly to sales",
    ],
  },
  "branded-media": {
    slug: "branded-media",
    eyebrow: "CONTENT & MEDIA PRODUCTION",
    title: "Branded Media Studio",
    shortTitle: "Branded Media Studio",
    image: "/images/service-media.jpg",
    tagline:
      "Build a story channel your ideal customers genuinely enjoy watching, so they already trust you long before they are ready to buy.",
    handwrittenAside: "100,000+ organic views on YouTube alone.",
    summary:
      "We help brands build an organic media arm people actually look forward to watching, just like Theecittii did for Locari.",
    heroStory: [
      "Let me tell you a quick story about how this product came to life.",
      "While building Locari, our real estate platform, I noticed something very real. People came looking for an apartment, and some simply were not ready to move that week. If all we posted were house listings, they had no reason to stick around once they closed the page.",
      "So I created a separate media brand called Theecittii, telling real stories about neighborhoods and city life, with every episode naturally sponsored by Locari. People watched it because they genuinely enjoyed it. It crossed 100,000+ organic views on YouTube alone and took off on Instagram too, bringing warm renters straight back to Locari every single week without paying for every click.",
    ],
    visionTitle: "Stay in your customer's life even when they are not buying today",
    visionParagraphs: [
      "Most people who will buy from you this year are not ready to pull out their card today. They might be ready in two months or six months.",
      "When your brand owns a media channel they genuinely enjoy watching, you are the first name in their head the exact day they are ready.",
    ],
    pillars: [
      {
        number: "01",
        title: "Your Show Concept & Identity",
        description:
          "Creating a media brand shaped around the real curiosity and lifestyle of your audience.",
        deliverables: [
          "Show concept, naming, and editorial tone",
          "Topic mapping based on what your buyers actually watch and share",
          "Natural sponsorship placement that connects back to your business",
        ],
      },
      {
        number: "02",
        title: "Storytelling & Production Direction",
        description:
          "Real stories that hold attention from the opening line to the final frame.",
        deliverables: [
          "Episode concepts, hooks, and natural spoken scripts",
          "Visual direction for YouTube and Instagram",
          "Short-form clips tailored for Reels and TikTok discovery",
        ],
      },
      {
        number: "03",
        title: "Turning Viewers Into Customers",
        description:
          "Making sure every wave of organic views has a natural path back to your offer.",
        deliverables: [
          "Warm, non-pushy callouts inside every episode",
          "Simple links and message prompts that capture interested viewers",
          "Monthly review of what resonated most so growth keeps compounding",
        ],
      },
    ],
    proofHighlight: {
      label: "LOCARI & THEECITTII PROOF",
      stat: "100,000+ Organic YouTube Views",
      story:
        "Before Locari's main page even reached 100,000 views, Theecittii crossed 100,000+ organic views on YouTube alone and built strong Instagram traction, working every day as an organic discovery engine for Locari.",
    },
    idealFor: [
      "Brands that want lasting organic discovery without depending only on paid ads",
      "Real estate, lifestyle, consumer, fintech, and service brands with a clear audience",
      "Founders who want to own an audience instead of renting attention every month",
    ],
  },
  "web-and-apps": {
    slug: "web-and-apps",
    eyebrow: "WEB & APP DEVELOPMENT",
    title: "Web & App Engineering",
    shortTitle: "Web & App Engineering",
    image: "/images/service-web.jpg",
    tagline:
      "Websites and digital products designed around how real people read, feel, and decide to trust you.",
    handwrittenAside: "Built for phones first, and laptops too.",
    summary:
      "Story-driven brand websites, focused product pages, custom web apps, and smooth booking and payment flows built end to end.",
    heroStory: [
      "Before a serious client ever gets on a call with you, they look you up on their phone. Within five seconds, your website quietly tells them whether you are the obvious choice or just another option.",
      "Most websites either look nice and say nothing, or dump a wall of text that makes people close the tab. Because we are marketing strategists first, we design every screen around how a real person thinks, scrolls, and builds trust.",
      "From the words on the page to the visuals, the qualification steps, the payments, and the calendar, everything works together smoothly so the right client feels excited to work with you.",
    ],
    visionTitle: "A digital home that sells your craft while you sleep",
    visionParagraphs: [
      "Whether you need a flagship personal brand site, dedicated product pages, or a custom web application for your customers, we handle both the visual craft and the engineering behind it.",
      "Everything is designed mobile-first so it feels effortless in your customer's hand.",
    ],
    pillars: [
      {
        number: "01",
        title: "Story-Led Mobile & Web Design",
        description:
          "Clean layouts, real photography, and smooth movement that guide people naturally.",
        deliverables: [
          "Complete page flow and storytelling structure",
          "Bespoke mobile-first and desktop UI/UX design",
          "Interactive scroll moments that keep visitors engaged",
        ],
      },
      {
        number: "02",
        title: "Full-Stack Engineering",
        description:
          "Fast, reliable builds designed to load quickly and grow with your business.",
        deliverables: [
          "Modern Next.js and React web development",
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
      stat: "Products Built For Real Revenue",
      story:
        "From building Locari's real estate experience and Chatty to Sarah for Cecile Etoile skincare, every digital product we build is shaped around real customer behavior.",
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
        { stat: "Repeatable", label: "Scalable growth system" },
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
      contextTitle: "Selling high-ticket real estate without wasting time on window shoppers",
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
        { stat: "High-Intent", label: "Qualified buyer leads" },
        { stat: "Trust-First", label: "Story-driven real estate marketing" },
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
          detail: "Made ordering effortless so interest turned straight into sales.",
        },
      ],
      results: [
        { stat: "₦1M+", label: "Direct sales generated" },
        { stat: "Hundreds", label: "Paying customers acquired" },
        { stat: "Fast", label: "Simple path from ad to order" },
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
          detail: "Introduces Locari naturally as the trusted housing partner.",
        },
        {
          step: "03",
          title: "Effortless Next Step",
          detail: "Warm viewers step straight into Locari to book live virtual tours.",
        },
      ],
      results: [
        { stat: "100,000+", label: "Organic views on YouTube alone" },
        { stat: "24/7", label: "Warm discovery feeding Locari" },
        { stat: "100%", label: "Owned organic audience" },
      ],
    },
  },
  {
    id: "chatty",
    brand: "Chatty (Built for Locari)",
    category: "Custom Conversion System | Real Estate",
    metric: "24/7 Virtual Tours & Escrow",
    image: "/images/case-chati.jpg",
    headline:
      "Custom WhatsApp conversion system built for Locari renters and landlords.",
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
          detail: "Automated calendar slots and reminders for renters and listers.",
        },
        {
          step: "03",
          title: "Escrow & Automated Payouts",
          detail: "Safe Paystack checkout with post-tour confirmation.",
        },
      ],
      results: [
        { stat: "< 5 sec", label: "Instant renter response" },
        { stat: "24/7", label: "Automated tour bookings" },
        { stat: "100%", label: "Built custom for Locari" },
      ],
    },
  },
  {
    id: "sarah",
    brand: "Sarah (Built for Cecile Etoile)",
    category: "Custom Conversion System | Skincare E-Commerce",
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
          detail: "Asks the right skin questions naturally to recommend the best routine.",
        },
        {
          step: "02",
          title: "Smart FAQ Interception",
          detail: "Answers ingredients, pricing, and delivery questions without losing the sale.",
        },
        {
          step: "03",
          title: "Ordering & Re-Engagement",
          detail: "Captures orders and follows up so buyers come back for refills.",
        },
      ],
      results: [
        { stat: "< 5 sec", label: "Reply speed to skincare buyers" },
        { stat: "24/7", label: "Personal consultations & orders" },
        { stat: "100%", label: "Built custom for Cecile Etoile" },
      ],
    },
  },
];
