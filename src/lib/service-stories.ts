import type { ServiceSlug } from "./config";

export interface ServiceSalesStory {
  openingHeadline: string;
  openingParagraphs: string[];
  painQuestions: string[];
  rootCauseHeadline: string;
  rootCauseParagraphs: string[];
  costOfWaitingHeadline: string;
  costOfWaitingItems: string[];
  doodle: {
    leftTop: string;
    leftBottom: string;
    arrowLabel: string;
    rightTop: string;
    rightBottom: string;
    caption: string;
  };
  deliverablesLeadIn: string;
  deliverablesIntro: string;
  outcomesHeadline: string;
  outcomesLeadIn: string;
  outcomesList: string[];
  howToStartLeadIn: string;
  howToStartSteps: { step: string; title: string; detail: string }[];
  notForList: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_SALES_STORIES: Record<ServiceSlug, ServiceSalesStory> = {
  "growth-system": {
    openingHeadline:
      "You built a real product, yet your phone still runs your whole life.",
    openingParagraphs: [
      "Picture a regular Tuesday evening for most founders I meet. You spent the morning posting on Instagram, answered twenty 'how much?' messages on WhatsApp, chased two deliveries, and by 10 PM you are too tired to reply to the one serious buyer who finally messaged you.",
      "By morning, that buyer has already paid a competitor whose product is not even half as good as yours. And the painful part is that you are working harder than almost everyone in your industry, yet sales still feel like a rollercoaster every single month.",
      "I know that feeling closely because about seven years ago, I built a startup I truly believed in, put in my own savings and investors' money, and lost everything simply because we had no clear system bringing in buyers and converting them consistently.",
    ],
    painQuestions: [
      "Are you tired of having a great week of sales followed by five quiet days where nobody is buying?",
      "Do you feel trapped replying to every single WhatsApp message yourself because sales drop the moment you step away?",
      "Have you paid freelancers for graphics or boosted posts, only to realize nothing actually connects into real revenue?",
      "Do past customers buy once, love your product, and then disappear because nobody follows up with them?",
    ],
    rootCauseHeadline:
      "Here is the real reason nothing else has worked consistently.",
    rootCauseParagraphs: [
      "Most business owners think they need to post more often, dance on TikTok, or hire five separate in-house staff just to grow. Trust me, that is rarely the real problem.",
      "The real problem is that your marketing is broken into disconnected pieces. Someone posts content over here, somebody else boosts an ad over there, nobody fixed your offer first, and when buyers finally land in your DM, there is no automated sales or follow-up system catching them.",
    ],
    costOfWaitingHeadline:
      "What another 6 months without a system quietly costs your business.",
    costOfWaitingItems: [
      "Serious buyers messaging you at night or on weekends and quietly buying from someone faster.",
      "Hundreds of thousands of naira spent on random ads with no clear way to tell which naira brought a sale.",
      "Zero peace of mind because taking a 3-day break means your revenue slows down immediately.",
      "Watching newer, louder competitors with weaker products take the market share that should be yours.",
    ],
    doodle: {
      leftTop: "Manual Hustle",
      leftBottom: "Missed DMs + Random Ads",
      arrowLabel: "The 8FS Build",
      rightTop: "Offer + Ads + AI Sales",
      rightBottom: "Compounding Revenue",
      caption: "One connected engine from first click to repeat customer.",
    },
    deliverablesLeadIn:
      "So instead of giving you random advice and leaving you to figure it out, here is what I personally sit down and build for your business:",
    deliverablesIntro:
      "Every piece of the Eight-Figure System is built around your exact product, your exact buyers, and how people actually buy from you.",
    outcomesHeadline:
      "Now picture your business 60 to 90 days after this goes live.",
    outcomesLeadIn:
      "Instead of waking up wondering what to post or chasing cold leads, here is what becomes your new normal:",
    outcomesList: [
      "Two sharp, irresistible offers that make first-time buyers say yes without begging for discounts.",
      "Steady weekly inquiries coming from targeted ads and storytelling content built in your buyer's exact language.",
      "An AI-powered WhatsApp and web conversion flow answering questions, sharing prices, and closing orders in seconds, even at 11 PM.",
      "Automated warm follow-up that turns undecided leads and past customers into repeat buyers month after month.",
    ],
    howToStartLeadIn:
      "If you are wondering how we actually get started without stress, here is the simple path from today to a live system:",
    howToStartSteps: [
      {
        step: "01",
        title: "Fill the 2-Minute Application",
        detail:
          "Tell me about your brand, your current sales channel, and where you want to grow so I can review your business properly.",
      },
      {
        step: "02",
        title: "1-on-1 90-Day Growth Strategy Session",
        detail:
          "We sit down for 60 minutes to dissect your offers, bottlenecks, and exact 90-day roadmap before building a single thing.",
      },
      {
        step: "03",
        title: "Full System Build & Launch (Weeks 1 to 4)",
        detail:
          "I build your offers, ad creatives, Meta/Google campaigns, AI WhatsApp assistant, and CRM retention loop end to end.",
      },
      {
        step: "04",
        title: "Weekly Optimization & Scaling",
        detail:
          "We track real revenue every week, sharpen what converts best, and scale your winning campaigns calmly.",
      },
    ],
    notForList: [
      "You have not validated your product yet or have not made your first real sales.",
      "You are looking for overnight viral luck instead of a real repeatable business system.",
      "You want someone to just post pretty flyers without touching your offer or sales process.",
    ],
    faqs: [
      {
        question: "Do I need an in-house marketing team to run 8FS?",
        answer:
          "No. I built the Eight-Figure System specifically for growing brands that want the full power of a marketing department without hiring and managing 4 or 5 full-time staff.",
      },
      {
        question: "How quickly will we start seeing new inquiries and sales?",
        answer:
          "We spend the first 2 to 3 weeks fixing your offer, tracking, creatives, and conversion engine so nothing leaks. Most brands see a clear lift in qualified inquiries within the first 30 days of launch.",
      },
      {
        question: "Does this work if my customers are outside Nigeria?",
        answer:
          "Yes. We build systems for brands selling across Lagos, Abuja, London, Toronto, and Dubai. The psychology is universal and we tailor the checkout and ad targeting to your exact market.",
      },
      {
        question: "What if we do the 90-Day Strategy Session and I want to run it myself?",
        answer:
          "There is zero pressure. You keep your complete Custom 90-Day Growth Map PDF and Do-It-Yourself Execution Guide to run on your own, or credit 100% of the session fee toward working with me.",
      },
    ],
  },

  "ad-setup": {
    openingHeadline:
      "You put money into ads, got plenty of likes, and still ended the week asking where your money went.",
    openingParagraphs: [
      "Almost every founder who comes to me for Paid Ad Setup tells me the exact same story. They clicked boost on Instagram, put in ₦150,000 or ₦500,000, watched likes and random 'how much?' comments roll in, and when they checked their bank account on Sunday night, the sales did not even cover the ad spend.",
      "So they walked away thinking, 'Maybe ads do not work for my industry.' Trust me, ads work across almost every industry when they are built properly. The real issue is that Meta, Google, and TikTok only bring you the exact kind of people you train them to look for.",
      "When your pixel is not tracking real buyers, your budget is dumped into one messy campaign, and your ad speaks like a flyer instead of a real person, you are paying the algorithm to bring you window shoppers.",
    ],
    painQuestions: [
      "Have you spent ₦100k to ₦1M+ on Instagram, Facebook, or Google ads with almost zero trackable profit?",
      "Are your DMs filled with people who ask for the price and disappear immediately?",
      "Do you guess how much budget to put on each campaign without knowing what is actually working?",
      "Are you tired of hiring ad managers who send confusing click reports while your bank account stays flat?",
    ],
    rootCauseHeadline:
      "Why boosting posts and copying generic ad setups burns your cash.",
    rootCauseParagraphs: [
      "When you boost a post, you are telling Instagram to find people who love tapping the heart icon, not people who pull out their card and pay.",
      "Real paid acquisition works like a clean pipeline: clean conversion tracking first, a structured budget split between cold buyers and warm retargeting, and buyer-psychology hooks that stop the exact right person mid-scroll.",
    ],
    costOfWaitingHeadline:
      "What running unstructured ads for another quarter costs you.",
    costOfWaitingItems: [
      "Paying double or triple what you should pay to acquire one paying customer.",
      "Losing 80% of interested visitors who checked your page once because you have zero warm retargeting running.",
      "Scaling the wrong campaign and watching your cost per sale jump overnight.",
    ],
    doodle: {
      leftTop: "Boosted Posts",
      leftBottom: "Window Shoppers",
      arrowLabel: "Clean Ad Architecture",
      rightTop: "Tracked Pixel + Hooks",
      rightBottom: "Profitable Buyer Flow",
      caption: "Train Meta, Google & TikTok to find real buyers, not just likes.",
    },
    deliverablesLeadIn:
      "So instead of touching one button and praying, here is the exact paid ad foundation I build for your brand:",
    deliverablesIntro:
      "Whether your buyers live on Instagram, Facebook, Google Search, or TikTok, I build your ad account cleanly so every naira is accountable.",
    outcomesHeadline:
      "What changes once your ad accounts are structured properly.",
    outcomesLeadIn:
      "Within your first 30 days of running the new setup, you move from guessing to clarity:",
    outcomesList: [
      "Clean Meta Pixel, Conversions API, Google Tag, and TikTok Pixel tracking actual purchases and qualified leads.",
      "A clear cold-acquisition and warm-retargeting budget split so interested visitors keep seeing you until they buy.",
      "High-converting ad copy and creative angle briefs designed to call out serious buyers in the first 3 seconds.",
      "A simple scaling playbook so you know exactly when and how to raise budget safely.",
    ],
    howToStartLeadIn:
      "Getting your ad machine fixed is straightforward. Here is how we start:",
    howToStartSteps: [
      {
        step: "01",
        title: "Quick Application & Account Review",
        detail:
          "Share your brand details and which platforms you want to scale (Meta, Google, or TikTok).",
      },
      {
        step: "02",
        title: "1-on-1 Strategy & Budget Session",
        detail:
          "We audit what you have spent so far, tighten your offer, and map out your exact monthly budget split.",
      },
      {
        step: "03",
        title: "Full Technical & Campaign Setup",
        detail:
          "I configure your pixels, audiences, retargeting pools, ad angles, and launch your campaigns cleanly.",
      },
      {
        step: "04",
        title: "Early Optimization & Scaling Rules",
        detail:
          "I monitor the first live data, cut wasted spend, and hand you clear rules for scaling winners.",
      },
    ],
    notForList: [
      "You want to spend ₦10,000 once and expect ₦10 million back by Friday.",
      "You do not have a working product or reliable way to deliver orders yet.",
    ],
    faqs: [
      {
        question: "Which ad platforms do you set up?",
        answer:
          "I set up Meta (Instagram & Facebook), Google Search/Shopping/YouTube, and TikTok Ads depending on where your exact buyers actually spend time and search.",
      },
      {
        question: "Do I pay ad spend directly to Meta/Google or through you?",
        answer:
          "Always directly inside your own ad account. You own 100% of your ad accounts, pixel data, and audiences forever.",
      },
      {
        question: "What if my ad account was previously restricted or messy?",
        answer:
          "We audit your Business Manager, clean up broken pixels, and structure a compliant setup from day one so your ads run smoothly.",
      },
      {
        question: "Can you also create the ad videos and designs for us?",
        answer:
          "Yes. You can pair Paid Ad Setup with our Marketing Creatives package or roll everything into the full Eight-Figure System.",
      },
    ],
  },

  campaigns: {
    openingHeadline:
      "You spent months preparing a launch, posted it online, and heard crickets.",
    openingParagraphs: [
      "There is nothing more frustrating as a founder than pouring your heart into a new product, a big seasonal push, or a brand relaunch, only to put out three flyers and watch almost nobody talk about it.",
      "Most growing brands assume that memorable, talk-of-the-town campaigns belong only to Coca-Cola, Nike, or Maggi with billion-naira budgets. That is simply not true.",
      "What actually makes people share a campaign in group chats, remember your brand name, and rush to buy is a sharp human story wrapped around their real lifestyle, backed by influencers, retargeting, and a clean sales funnel.",
    ],
    painQuestions: [
      "Are you planning a product launch or seasonal push and worried it will fall flat like the last one?",
      "Do you feel like your brand blends in with every other competitor in your space?",
      "Have you paid influencers who posted once, got random comments, and drove zero actual sales?",
      "Do you want your market to suddenly see your brand as the premium, unmistakable leader?",
    ],
    rootCauseHeadline:
      "Why plain discount flyers never create real brand momentum.",
    rootCauseParagraphs: [
      "People scroll past hundreds of '20% OFF' graphics every single day without blinking. A discount without a story makes you look cheap, not desirable.",
      "A real campaign builds anticipation before launch day, hits your exact audience from multiple angles (hero story video, creators, paid ads, and retargeting), and captures every interested person into your WhatsApp or CRM pipeline.",
    ],
    costOfWaitingHeadline:
      "What launching quietly costs your brand.",
    costOfWaitingItems: [
      "Months of product development wasted on a quiet launch week that barely moves stock.",
      "Paying influencers without a clear creative brief or tracking link so you never know who delivered.",
      "Staying stuck competing on price instead of commanding premium brand respect.",
    ],
    doodle: {
      leftTop: "Plain Flyers",
      leftBottom: "Quiet Launch Week",
      arrowLabel: "Story-Led Campaign",
      rightTop: "Hero Story + Creators",
      rightBottom: "Market-Wide Demand",
      caption: "Big-brand campaign psychology without a Coca-Cola budget.",
    },
    deliverablesLeadIn:
      "When you bring me in to run a Brand Campaign, I do not just hand you a slogan. Here is what I personally design and coordinate for you:",
    deliverablesIntro:
      "From the big creative idea all the way to the landing page and post-click follow-up, every piece works together.",
    outcomesHeadline:
      "What happens when your campaign hits the market.",
    outcomesLeadIn:
      "Instead of hoping people notice a single post, your target buyers feel like your brand is everywhere at once:",
    outcomesList: [
      "A clear, unforgettable campaign angle and hero video script people genuinely share.",
      "A vetted influencer brief and rollout plan focused on real conversions, not lazy shoutouts.",
      "Synchronized Meta, Google, and retargeting ads driving warm buyers straight into your landing page or WhatsApp.",
      "Automated CRM follow-up that closes undecided buyers throughout the entire campaign window.",
    ],
    howToStartLeadIn:
      "Here is how we take your next launch from idea to market-wide momentum:",
    howToStartSteps: [
      {
        step: "01",
        title: "Share Your Launch Goal",
        detail:
          "Tell me what you are launching, repositioning, or pushing and your target date.",
      },
      {
        step: "02",
        title: "1-on-1 Campaign Blueprint Session",
        detail:
          "We lock in the core story angle, offer structure, budget, and timeline together.",
      },
      {
        step: "03",
        title: "Production, Briefs & Funnel Build",
        detail:
          "I script the hero video, prepare creator briefs, build your campaign page, and wire your ads and CRM.",
      },
      {
        step: "04",
        title: "Coordinated Rollout & Closing Push",
        detail:
          "We launch across all channels, retarget warm viewers aggressively, and convert peak demand into sales.",
      },
    ],
    notForList: [
      "You need a campaign launched tomorrow morning with zero preparation time.",
      "You only want a single static flyer designed for a one-day flash sale.",
    ],
    faqs: [
      {
        question: "How far in advance should we start planning a campaign?",
        answer:
          "Ideally 3 to 5 weeks before your target launch date so we have time to sharpen the story, brief creators, produce assets, and warm up your audience properly.",
      },
      {
        question: "Do you help select and brief the influencers?",
        answer:
          "Yes. I help filter creators who actually match your buyer demographic and write clear creative briefs so they tell your story properly instead of reading a stiff script.",
      },
      {
        question: "Can this work for high-ticket services or real estate?",
        answer:
          "Absolutely. A story-led campaign built around buyer trust is exactly how we closed a ₦75 million property for Adeyemi Homes & Properties.",
      },
      {
        question: "What happens to the leads after the campaign ends?",
        answer:
          "Every lead stays inside your CRM and WhatsApp follow-up list so you keep selling to them for months after the campaign wraps up.",
      },
    ],
  },

  creatives: {
    openingHeadline:
      "Your ads are expensive because people scroll past them in less than two seconds.",
    openingParagraphs: [
      "Most founders blame Meta's algorithm or rising dollar rates when their ad costs shoot up. Sometimes it is the market, sure. But nine times out of ten, it is your creative.",
      "Open your own Instagram or TikTok right now and watch how fast your thumb moves. If an ad looks like a generic Canva flyer or starts with a slow logo intro, your brain skips it before you even finish reading the first word.",
      "In modern paid marketing, your creative does 70% of the targeting. When your opening 3 seconds call out a real daily frustration in plain everyday language, the exact right buyer stops, watches to the end, and clicks.",
    ],
    painQuestions: [
      "Are your ad costs climbing every week because your current videos and graphics stopped pulling clicks?",
      "Do you sit in front of a blank page wondering what video hooks or scripts to shoot next?",
      "Do your ads look almost identical to every other brand in your industry?",
      "Are you spending good ad budget pushing weak visuals that barely get attention?",
    ],
    rootCauseHeadline:
      "Why pretty design alone does not sell.",
    rootCauseParagraphs: [
      "A graphic designer can make something look neat, but neat does not stop a busy buyer on mobile. What stops a buyer is buyer psychology: a sharp hook, relatable proof, and a clear visual demonstration.",
      "When you test fresh psychology-backed creative angles every month instead of tweaking button colors, your cost per buyer drops dramatically.",
    ],
    costOfWaitingHeadline:
      "What running tired creatives costs your ad account.",
    costOfWaitingItems: [
      "Ad fatigue quietly doubling your cost per lead every few weeks.",
      "Wasting great ad budget showing boring visuals that buyers ignore on sight.",
      "Missing out on ready buyers who would have clicked if the first 3 seconds spoke their language.",
    ],
    doodle: {
      leftTop: "Boring Flyers",
      leftBottom: "Scrolled Past in 1s",
      arrowLabel: "Buyer-First Creatives",
      rightTop: "3-Second Hooks",
      rightBottom: "Lower Ad Costs + Clicks",
      caption: "Your creative is the strongest lever in your entire ad account.",
    },
    deliverablesLeadIn:
      "When I build your Marketing Creatives, I do not guess what looks cute. Here is what I craft for your brand:",
    deliverablesIntro:
      "Every script, hook, video edit, and static visual is built for mobile screens first and engineered to lower your cost per sale.",
    outcomesHeadline:
      "What happens inside your ad account when your creatives hit home.",
    outcomesLeadIn:
      "Fresh, psychology-driven creatives breathe immediate life into your campaigns:",
    outcomesList: [
      "Scroll-stopping video scripts and 3-second hooks written in your buyer's exact everyday words.",
      "Clean, high-contrast static ad designs and carousels that communicate your offer in a glance.",
      "Multiple distinct creative angles every cycle so your ads never go stale.",
      "Clearer click-through rates and lower cost per qualified buyer across Instagram, Facebook, and TikTok.",
    ],
    howToStartLeadIn:
      "Here is how we turn your product into creatives people actually stop to watch:",
    howToStartSteps: [
      {
        step: "01",
        title: "Quick Application",
        detail:
          "Tell me about your product, current ads, and the buyers you want to reach.",
      },
      {
        step: "02",
        title: "Buyer Angle & Hook Research",
        detail:
          "I study your real customer reviews, objections, and desires to pull out winning creative angles.",
      },
      {
        step: "03",
        title: "Scripting, Design & Video Direction",
        detail:
          "I write record-ready scripts, direct the visuals, and produce mobile-first ad creatives ready to launch.",
      },
      {
        step: "04",
        title: "Test, Measure & Double Down",
        detail:
          "We see which angles pull the cheapest buyers and build fresh variations around your winners.",
      },
    ],
    notForList: [
      "You only want random motivational quotes for your Instagram grid.",
      "You are not running paid ads or actively selling a clear offer.",
    ],
    faqs: [
      {
        question: "Do I have to appear on camera for every video ad?",
        answer:
          "Not at all. We use product demonstrations, customer voiceovers, storytelling B-roll, static comparison creatives, and founder clips only where they fit your comfort level.",
      },
      {
        question: "Are the creatives sized for Instagram, TikTok, and Facebook?",
        answer:
          "Yes. Every creative batch is formatted cleanly for mobile Reels/Stories/TikTok (9:16) and Feed placements (4:5 / 1:1).",
      },
      {
        question: "How fast can we get our first batch of creatives?",
        answer:
          "Once we align on your offers and buyer angles in our strategy session, your first testing batch is typically ready within 7 to 14 days.",
      },
      {
        question: "Can you also manage the ads that run these creatives?",
        answer:
          "Yes. You can pair this with Paid Ad Setup or upgrade to the full Eight-Figure System.",
      },
    ],
  },

  "whatsapp-ai": {
    openingHeadline:
      "You are losing half your best sales between 8 PM and 8 AM while you sleep.",
    openingParagraphs: [
      "Think about how people in Nigeria and across Africa actually buy. They see your ad on Instagram while lying in bed at 10:30 PM, click your link, land on WhatsApp, and ask: 'Hi, do you have this in stock? How much is delivery to Lekki?'",
      "If nobody replies until 9:30 AM the next morning, the excitement is gone. They are stuck in traffic, busy at work, or they already paid another vendor who replied in ten seconds.",
      "That exact leak is why I built Chatty for Locari and Sarah for Cecile Etoile. Instead of chaining you or tired sales reps to a phone 24 hours a day, your own AI WhatsApp Sales Assistant talks warmly like a real human, fetches your exact product prices, handles objections, sends payment links, and follows up automatically.",
    ],
    painQuestions: [
      "Do you wake up every morning to unread WhatsApp messages that have already gone cold?",
      "Are you tired of typing the exact same prices, bank details, and delivery answers 50 times a day?",
      "Have you hired sales reps who still reply slowly, forget to follow up, or lose patience with customers?",
      "Do you wish you could travel, rest, or focus on growing your business without sales dropping?",
    ],
    rootCauseHeadline:
      "Speed and follow-up close more sales than almost anything else.",
    rootCauseParagraphs: [
      "A buyer who messages you right now is at peak buying temperature. Every 15 minutes you delay cuts your chance of closing that order sharply.",
      "Even better, most people who say 'I will get back to you' are not saying no. They just got distracted. A polite, automated follow-up 24 hours later recovers sales most businesses leave on the table forever.",
    ],
    costOfWaitingHeadline:
      "What slow manual WhatsApp replies cost you every month.",
    costOfWaitingItems: [
      "Paying good money for ads only to watch leads leak out inside your own WhatsApp inbox.",
      "Burning out answering repetitive questions instead of focusing on high-level growth.",
      "Leaving 30% to 50% of undecided buyers unfollowed-up every single week.",
    ],
    doodle: {
      leftTop: "11 PM Inquiry",
      leftBottom: "Replied Next Morning",
      arrowLabel: "AI WhatsApp Assistant",
      rightTop: "3-Second Warm Reply",
      rightBottom: "Paid Order While You Sleep",
      caption: "Built from our real systems powering Locari (Chatty) and Cecile Etoile (Sarah).",
    },
    deliverablesLeadIn:
      "This is not a stiff, robotic menu bot that frustrates buyers. Here is what I personally build and train for your WhatsApp:",
    deliverablesIntro:
      "Trained on your real products, your exact tone of voice, and your real customer questions so buyers feel cared for immediately.",
    outcomesHeadline:
      "Imagine waking up to confirmed orders instead of cold messages.",
    outcomesLeadIn:
      "Once your AI WhatsApp Sales Assistant is live on your business line:",
    outcomesList: [
      "Under 4-second warm, natural replies 24 hours a day, 7 days a week—including weekends and midnight.",
      "Live product lookup, accurate pricing, delivery quotes, and instant checkout or booking links.",
      "Automatic polite follow-up for buyers who asked questions but have not paid yet.",
      "Smooth handover to you or your team whenever a VIP or complex custom request comes in.",
    ],
    howToStartLeadIn:
      "Here is how we train and launch your custom AI WhatsApp Sales Assistant:",
    howToStartSteps: [
      {
        step: "01",
        title: "Apply & Share Your Sales Flow",
        detail:
          "Tell me what you sell, your daily WhatsApp volume, and how customers currently pay.",
      },
      {
        step: "02",
        title: "Conversation & Objection Mapping",
        detail:
          "We gather your product catalog, prices, FAQs, and your natural tone so the assistant sounds just like your best sales rep.",
      },
      {
        step: "03",
        title: "Build, Integrate & Test Live",
        detail:
          "I connect your WhatsApp Business API, website catalog, checkout links, and follow-up timers, then stress-test every reply.",
      },
      {
        step: "04",
        title: "Go Live & Monitor Conversions",
        detail:
          "Your assistant starts replying and closing 24/7 while we fine-tune responses from real customer chats.",
      },
    ],
    notForList: [
      "You only get 2 WhatsApp messages a month and have no active traffic yet.",
      "You want a spam tool to blast unsolicited messages to random strangers.",
    ],
    faqs: [
      {
        question: "Will it sound robotic like those annoying 'Press 1 for Sales' bots?",
        answer:
          "Not at all. It understands natural everyday messages, Pidgin/Nigerian context, voice-style questions, and replies warmly in full natural sentences tailored to your brand.",
      },
      {
        question: "Can it pull real products and prices from my website?",
        answer:
          "Yes. We connect it directly to your product catalog or inventory sheet so it recommends the exact item, gives accurate pricing, and sends the direct link.",
      },
      {
        question: "Can I jump into a chat myself whenever I want?",
        answer:
          "Yes. You stay 100% in control and can take over any conversation manually in one click whenever a VIP buyer wants to speak directly.",
      },
      {
        question: "Is it safe for my WhatsApp Business number?",
        answer:
          "Yes. We build on official, compliant WhatsApp Business infrastructure designed for reliability and account safety.",
      },
    ],
  },

  "web-and-apps": {
    openingHeadline:
      "Most websites look fine on a laptop and quietly lose half their buyers on a phone.",
    openingParagraphs: [
      "Somebody once said there is a massive difference between someone who says 'I design websites' and someone who says 'I help brands stop losing money at checkout.' That difference is everything I build around.",
      "Over 80% of your buyers will open your website on a phone screen while on mobile data. If your site takes 8 seconds to load, reads like a boring corporate brochure, has confusing buttons, or forces people to hunt for how to pay, they close the tab and never come back.",
      "Every website, landing page, or web app I build is engineered from day one as a 24/7 salesperson—fast on mobile, written in real storytelling psychology, and wired straight into Paystack, WhatsApp, and your CRM.",
    ],
    painQuestions: [
      "Are you embarrassed to send serious clients to your current website—or do you still have none at all?",
      "Does your website get visitors who look around for 15 seconds and leave without buying or booking?",
      "Does your current site look cramped, slow, or broken on mobile phones?",
      "Do you have a real product or platform idea (like Locari) that needs clean UI/UX and full-stack development?",
    ],
    rootCauseHeadline:
      "Why most developers build digital brochures instead of sales machines.",
    rootCauseParagraphs: [
      "Most developers only think about code, and most designers only think about colors. Almost nobody thinks about buyer psychology, mobile conversion flow, and how every section moves a visitor closer to paying.",
      "Because I am a marketing strategist first and a builder second, every pixel, headline, button, and checkout flow is designed around one job: turning visitors into paying customers.",
    ],
    costOfWaitingHeadline:
      "What sending paid traffic to a weak website costs you.",
    costOfWaitingItems: [
      "Losing high-paying clients who judge your brand's credibility in the first 5 seconds.",
      "Wasting ad spend sending warm buyers to a slow page that leaks 90% of clicks.",
      "Having no way to capture emails, qualify leads, or take payments automatically.",
    ],
    doodle: {
      leftTop: "Static Brochure",
      leftBottom: "Visitors Leave Fast",
      arrowLabel: "Conversion-First Build",
      rightTop: "Story + Mobile UX",
      rightBottom: "24/7 Sales & Bookings",
      caption: "Built to convert on mobile phones, not just sit pretty as a brochure.",
    },
    deliverablesLeadIn:
      "When I build your website or web application, you do not just get pretty screens. Here is what I deliver:",
    deliverablesIntro:
      "Clean mobile-first UI/UX, persuasive story copy, fast modern code, and working payments and CRM tracking.",
    outcomesHeadline:
      "What having a conversion-built website does for your brand.",
    outcomesLeadIn:
      "The moment your new site or app goes live, your entire brand perception shifts:",
    outcomesList: [
      "Instant authority when high-ticket clients in Lagos, London, Toronto, or Dubai click your link.",
      "Smooth mobile-first experience that loads fast even on mobile data.",
      "Built-in lead capture, client qualification, Paystack/Stripe payments, and Brevo CRM automation.",
      "A clean admin backend so you can track traffic, leads, and orders without chasing a developer.",
    ],
    howToStartLeadIn:
      "Here is how we take your website or application from blank slate to live:",
    howToStartSteps: [
      {
        step: "01",
        title: "Apply & Share Your Vision",
        detail:
          "Tell me whether you need a high-converting brand website, a sales landing page, an online store, or a custom web app.",
      },
      {
        step: "02",
        title: "Strategy, Copy & User Journey Map",
        detail:
          "Before writing code, we map out your exact story, pages, customer journey, and payment/CRM flow.",
      },
      {
        step: "03",
        title: "Mobile-First Design & Full-Stack Build",
        detail:
          "I design and build the front end, back end, animations, forms, and integrations cleanly.",
      },
      {
        step: "04",
        title: "Live Testing, Hosting & Handover",
        detail:
          "We test every button on mobile and desktop, connect your domain, and launch live.",
      },
    ],
    notForList: [
      "You just want the cheapest ₦50,000 copy-paste WordPress template with zero strategy.",
      "You do not care about mobile experience or conversion psychology.",
    ],
    faqs: [
      {
        question: "Will you write the storytelling copy for the website too?",
        answer:
          "Yes. Design without persuasive, natural storytelling does not sell. I help structure your messaging so every section actually moves visitors to act.",
      },
      {
        question: "Can you integrate Paystack, Stripe, WhatsApp, and email automation?",
        answer:
          "Yes. Every site we build can include live Naira and USD payments, WhatsApp buttons or AI bots, lead capture pop-ups, and CRM email delivery.",
      },
      {
        question: "How long does it take to build and launch?",
        answer:
          "High-converting brand websites and sales funnels typically launch within 2 to 4 weeks; custom web applications depend on scope and are mapped clearly during our strategy session.",
      },
      {
        question: "Will it work smoothly on Nigerian mobile networks?",
        answer:
          "Yes. We optimize images, code, and global edge hosting so pages load fast on MTN, Airtel, Glo, and international Wi-Fi.",
      },
    ],
  },
};
