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
    id: "locari",
    brand: "Locari & Theecittii",
    category: "Real Estate Platform | Owned Media & Discovery",
    metric: "100,000+ Organic YouTube Views",
    image: "/images/case-locari.jpg",
    headline:
      "How telling real city stories turned into an organic customer engine for Locari.",
    story:
      "While building Locari, we realized many people looking for an apartment were not ready to move that exact week. Instead of losing them, we launched Theecittii, a media brand telling real stories about neighborhoods and city life, naturally sponsored by Locari. It crossed 100,000+ organic views on YouTube alone and grew strongly on Instagram, bringing warm renters straight back to Locari.",
    whatWeBuilt: [
      "Locari real estate platform with live virtual inspections",
      "Theecittii organic media brand on YouTube and Instagram",
      "Natural story-to-customer discovery bridge",
    ],
    accentNote: "Built in public with real skin in the game.",
    fullStory: {
      contextTitle: "How Theecittii was born inside Locari",
      contextParagraphs: [
        "Locari helps people find verified apartments and do live virtual inspections without the usual stress. As people started discovering us, I noticed something simple. Some found an apartment right away, while many others were still planning a move two or three months later.",
        "If all we posted were house listings, those future renters had no reason to stay connected once they closed the page. I wanted Locari to stay warmly in their life until the exact day they were ready.",
      ],
      solutionTitle: "Building a story channel people genuinely wanted to watch",
      solutionParagraphs: [
        "So I launched Theecittii, a standalone media brand telling real, enjoyable stories about city life and neighborhoods, with each episode naturally sponsored by Locari as their housing partner.",
        "Before Locari's main page even reached 100,000 views, Theecittii crossed 100,000+ organic views on YouTube alone and built real traction on Instagram. Every time someone watched a story, it brought warm trust straight back to Locari.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Stories People Actually Enjoy",
          detail:
            "Real YouTube episodes and Instagram clips about city living that people watch and share on their own.",
        },
        {
          step: "02",
          title: "Warm, Natural Sponsorship",
          detail:
            "Every story introduces Locari naturally as the housing partner without feeling like a loud commercial.",
        },
        {
          step: "03",
          title: "Effortless Next Step",
          detail:
            "Viewers who are ready for an apartment step straight into Locari to browse real videos and book a live virtual tour.",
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
    id: "chatty-sarah",
    brand: "Chatty & Sarah",
    category: "Automated Customer Conversion & Follow-Up",
    metric: "Under 5-Second Customer Replies",
    image: "/images/case-chati.jpg",
    headline:
      "Helping businesses keep selling and replying warmly even when the founder is away.",
    story:
      "Too many businesses lose good buyers simply because nobody was free to reply in time. We built Chatty for Locari so renters can browse real homes, book live virtual tours, and pay smoothly without waiting on anyone. Then we built Sarah for Cecile Etoile skincare to greet buyers in seconds, guide them to the right routine, answer questions naturally, take orders, and follow up automatically.",
    whatWeBuilt: [
      "Chatty: instant apartment discovery, live virtual tours & escrow payments for Locari",
      "Sarah: personal skin routine guidance, FAQ answers & order taking for Cecile Etoile",
      "Warm automated follow-up so interested buyers never slip away",
    ],
    accentNote: "Sales keep moving even on vacation.",
    fullStory: {
      contextTitle: "Why we built Chatty and Sarah",
      contextParagraphs: [
        "Almost every founder I know has lived this moment. You are finally taking a break, or you are stuck in a long meeting, and someone messages ready to buy. Four hours later you reply, and they have already gone quiet.",
        "People do not want a cold robot menu. They just want to feel heard, get straight answers, and buy without friction. So we built two real conversion products to solve that exact feeling.",
      ],
      solutionTitle: "Two products built around how real customers talk",
      solutionParagraphs: [
        "For real estate, we built Chatty inside Locari. Renters chat naturally to find verified apartments, watch real walkthrough videos, book live virtual inspections, and pay safely while landlords receive automated payouts.",
        "For skincare e-commerce, we built Sarah for Cecile Etoile Paris (Nigeria). Sarah greets buyers in seconds, walks them through a quick personal skin check, answers product questions mid-conversation, takes their order, and checks back in naturally so customers feel cared for.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Warm Reply In Seconds",
          detail:
            "Every customer is greeted immediately in natural everyday language, whether it is noon or midnight.",
        },
        {
          step: "02",
          title: "Real Guidance, Not Pushy Scripts",
          detail:
            "Matches renters to real homes (Chatty) or helps skincare buyers pick the exact routine for their skin (Sarah).",
        },
        {
          step: "03",
          title: "Smooth Checkout & Human Follow-Up",
          detail:
            "Handles bookings, payments, and gentle follow-ups automatically so founders can step away without losing sales.",
        },
      ],
      results: [
        { stat: "< 5 sec", label: "Average reply time to new buyers" },
        { stat: "24/7", label: "Sales & follow-up without burnout" },
        { stat: "2 Sectors", label: "Proven in real estate & e-commerce" },
      ],
    },
  },
  {
    id: "multi-industry-growth",
    brand: "Agri-Business & Multi-Industry Clients",
    category: "The Eight-Figure System | Strategy & Growth",
    metric: "₦2B+ Revenue | 70,000+ Customers",
    image: "/images/case-agri.jpg",
    headline:
      "Helping real businesses across industries turn unpredictable months into steady growth.",
    story:
      "Across agri-business, real estate, consumer brands, and service businesses, the breakthrough never came from one lucky post. Once we sharpened the story, aligned Meta and Google ads with real buyer needs, made buying effortless, and put simple follow-up in place, brands generated over ₦2B+ in combined revenue and 70,000+ customers.",
    whatWeBuilt: [
      "Clear offer storytelling and relatable ad creatives",
      "Steady Meta and Google acquisition paired with organic reach",
      "Simple conversion flows and repeat-customer follow-up",
    ],
    accentNote: "Works from Lagos to London.",
    fullStory: {
      contextTitle: "What driving ₦2B+ in client revenue actually taught me",
      contextParagraphs: [
        "Whether I was working with an agri-business, a retail brand, or a service founder, the story was almost always the same. They had a genuinely good product, yet every month felt like pushing a heavy car uphill from scratch.",
        "Once we stopped treating ads, content, sales conversations, and follow-up like separate islands and connected them around the buyer's real life, growth became calm and repeatable.",
      ],
      solutionTitle: "One grounded playbook shaped around each business",
      solutionParagraphs: [
        "We start by listening to how real customers talk, then we rebuild the story, the creatives, the ads, the conversion experience, and the follow-up around them.",
        "That exact approach has helped brands across multiple industries generate over ₦2B+ in revenue and acquire more than 70,000 customers.",
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Story That Mirrors The Buyer",
          detail:
            "Plain, warm messaging and creatives that make the right person think, 'This is literally what I need.'",
        },
        {
          step: "02",
          title: "Consistent Daily Discovery",
          detail:
            "Structured Meta and Google ads working alongside organic storytelling so new buyers show up every week.",
        },
        {
          step: "03",
          title: "Effortless Buying & Follow-Up",
          detail:
            "Fast responses, clear pages, and natural follow-up that turns first-time interest into repeat customers.",
        },
      ],
      results: [
        { stat: "₦2B+", label: "Combined client revenue driven" },
        { stat: "70,000+", label: "Customers acquired across industries" },
        { stat: "Steady", label: "Month-over-month compounding growth" },
      ],
    },
  },
];
