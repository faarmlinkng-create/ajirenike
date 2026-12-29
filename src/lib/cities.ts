export interface CityPage {
  slug: string;
  name: string;
  state: string;
  image: string;
  metaDescription: string;
  heroLine: string;
  intro: string[];
  localReality: { title: string; detail: string }[];
  businessTypes: string[];
  areas: string[];
  faqs: { question: string; answer: string }[];
}

export const CITY_PAGES: CityPage[] = [
  {
    slug: "ibadan",
    name: "Ibadan",
    state: "Oyo State",
    image: "/images/stage-acquisition.jpg",
    metaDescription:
      "Marketing agency for Ibadan businesses. Ajirenike builds offers, ads, WhatsApp sales systems and websites that bring in paying customers. Start with a 90-day growth strategy session.",
    heroLine:
      "Ibadan has some of the best products in Nigeria. Most of them are still being sold one WhatsApp message at a time.",
    intro: [
      "Ibadan is a big, busy city with serious buying power and a lot of founders who are good at what they do. Bakers, fashion brands, food sellers, schools, clinics, real estate agents, farm businesses. Many of them grew by word of mouth, and that is a real strength.",
      "The problem shows up when you want to grow past word of mouth. You post, you boost, you get plenty of people asking for the price, and then they go quiet. Meanwhile a Lagos brand with a weaker product is shipping orders into Ibadan every day.",
      "That gap is not about talent or budget. It is about having a clear system that brings the right buyers in, answers them fast, and follows up when they do not buy on the first day. That is exactly what I build.",
    ],
    localReality: [
      {
        title: "Your customers live on WhatsApp and Instagram",
        detail:
          "Most Ibadan buyers ask questions in your DMs before they pay. If you reply late, someone else wins the sale. A fast, friendly reply system fixes this more than any new post will.",
      },
      {
        title: "Trust matters more than discounts",
        detail:
          "Buyers here have been burnt by vendors who disappear. Clear offers, real proof and calm follow-up make people feel safe paying you, even if your price is not the lowest.",
      },
      {
        title: "Lagos brands are selling into your market",
        detail:
          "You have the advantage of being local. A good story, a clear offer and quick delivery let you win customers right in your own city before outside brands get to them.",
      },
    ],
    businessTypes: [
      "Food, bakery and farm-to-table brands",
      "Fashion, beauty and skincare brands",
      "Schools, tutors and training centres",
      "Real estate agents and property developers",
      "Clinics, pharmacies and wellness brands",
      "Event, hospitality and service businesses",
    ],
    areas: [
      "Bodija",
      "Dugbe",
      "Ring Road",
      "Challenge",
      "Iyaganku",
      "Agodi GRA",
      "Jericho",
      "Akobo",
      "Oluyole",
      "University of Ibadan area",
    ],
    faqs: [
      {
        question: "Do you work with businesses in Ibadan, or only Lagos?",
        answer:
          "I work with founders in Ibadan, Lagos, Abuja and beyond. Everything is done over video calls and WhatsApp, so you do not need to be in the same city as me. What matters is that your product is good and you are ready to build a proper system around it.",
      },
      {
        question:
          "I run a small business in Ibadan. Is a marketing agency too expensive for me?",
        answer:
          "It depends on where you are. If your business already makes sales and you are ready to invest steadily in marketing, we can build something that pays for itself. If not, my free guides and playbooks are a better first step, and you can come back when you are ready.",
      },
      {
        question:
          "How do I get customers in Ibadan without dancing on TikTok?",
        answer:
          "You do not need to dance. The steps are to make a clear offer, speak to your buyer in plain language, reach them through ads and content they already see, and reply fast on WhatsApp. I explain the full system in my free guide, How to Get 1,000 Customers Monthly Without Dancing on TikTok.",
      },
    ],
  },
  {
    slug: "lagos",
    name: "Lagos",
    state: "Lagos State",
    image: "/images/hero-city.jpg",
    metaDescription:
      "Marketing strategist and agency for Lagos businesses. Ajirenike builds irresistible offers, paid ads, AI WhatsApp sales and follow-up systems. Over ₦2B in client revenue driven.",
    heroLine:
      "In Lagos everyone is advertising. The brands that win are the ones whose buyers actually understand why to pick them.",
    intro: [
      "Lagos is the most competitive market in Nigeria. Whatever you sell, ten other people on your street sell it too, and all of them are on Instagram. Ad costs are higher here than anywhere else in the country.",
      "That means you cannot win by shouting louder or discounting harder. You win by being clearer. A sharper offer, a message that sounds like your customer talking to themselves, and a sales process that does not lose people after the first message.",
      "I have helped brands cross over ₦2 billion in revenue by doing exactly that, and I bring the same thinking to Lagos founders who are tired of spending on ads that bring likes instead of buyers.",
    ],
    localReality: [
      {
        title: "Ad costs punish unclear offers",
        detail:
          "When every click is expensive, a vague offer burns your budget fast. Fixing the offer and the first three seconds of your ad usually lowers your cost per customer more than changing the targeting.",
      },
      {
        title: "Your buyers are busy and impatient",
        detail:
          "Lagos buyers message you at night, between meetings and in traffic. If nobody answers quickly, they move on. An automated first reply that sounds human keeps the sale alive until you can step in.",
      },
      {
        title: "Standing out takes a story, not a logo",
        detail:
          "With so many similar brands, people remember stories and feelings. Building a brand that fits into your customer's everyday life is what makes them choose you again and again.",
      },
    ],
    businessTypes: [
      "Skincare, beauty and fashion brands",
      "Real estate developers and agents",
      "Fintech, SaaS and tech startups",
      "Restaurants, cafes and food brands",
      "E-commerce and retail businesses",
      "Consultants, coaches and professional services",
    ],
    areas: [
      "Lekki",
      "Victoria Island",
      "Ikoyi",
      "Ikeja",
      "Yaba",
      "Surulere",
      "Ajah",
      "Magodo",
      "Festac",
      "Ikorodu",
    ],
    faqs: [
      {
        question: "Why are ads so expensive in Lagos, and how do I lower the cost?",
        answer:
          "Lagos has the most advertisers per buyer, so auction prices are high. The most reliable way to lower your cost per customer is to improve what the ad says and what happens after the click: a stronger offer, a clear hook, fast replies and retargeting people who showed interest.",
      },
      {
        question: "Can you help a Lagos brand that already has sales but feels stuck?",
        answer:
          "Yes, that is who I work with most. If you already have a product people like, the work is to find where buyers drop off, fix the offer and follow-up, and then scale what works through paid ads and content.",
      },
      {
        question: "Do I have to meet in person?",
        answer:
          "No. Strategy sessions are done over video call and everything else runs over WhatsApp and email. It keeps things fast and means you get my time, not my commute.",
      },
    ],
  },
  {
    slug: "abuja",
    name: "Abuja",
    state: "Federal Capital Territory",
    image: "/images/stage-conversion.jpg",
    metaDescription:
      "Marketing strategy for Abuja businesses. Ajirenike builds clear offers, brand campaigns, paid ads and WhatsApp sales systems for founders and professional service brands in Abuja.",
    heroLine:
      "Abuja buyers take longer to trust you, and they spend more once they do. Your marketing has to be built for that.",
    intro: [
      "Abuja is a different market from Lagos. People here are often decision makers, professionals and families with real spending power, and they tend to do their research before they message you.",
      "That means your marketing has to do more than get attention. It has to look credible, explain clearly what you do, and make the next step easy and low pressure. A rushed 'buy now' post does not work on this kind of buyer.",
      "I help Abuja founders build that trust into everything: the offer, the website, the follow-up and the story they tell about the brand.",
    ],
    localReality: [
      {
        title: "Buyers research before they reach out",
        detail:
          "Expect people to check your page, your website and your reviews first. A clean website and real proof decide whether they ever send the first message.",
      },
      {
        title: "Higher-ticket sales need a calmer process",
        detail:
          "For property, professional services and premium products, one message rarely closes the deal. A planned follow-up sequence is what turns an inquiry into a client weeks later.",
      },
      {
        title: "Reputation travels fast in a close-knit market",
        detail:
          "Word of mouth is strong here. A brand story people can repeat, and a smooth customer experience, bring referrals that no ad can buy.",
      },
    ],
    businessTypes: [
      "Real estate developers and property agents",
      "Professional and consulting services",
      "Schools, training and education brands",
      "Hospitality, events and lifestyle brands",
      "Health, wellness and beauty brands",
      "Agribusiness and trading companies",
    ],
    areas: [
      "Wuse 2",
      "Maitama",
      "Asokoro",
      "Garki",
      "Gwarinpa",
      "Jabi",
      "Utako",
      "Lugbe",
      "Kubwa",
      "Lifecamp",
    ],
    faqs: [
      {
        question: "Can you help an Abuja real estate brand get serious buyers?",
        answer:
          "Yes. Selling high-value property is about trust and qualification. For Adeyemi Homes & Properties, a story-led campaign focused on buyer confidence helped close a ₦75 million property. The same approach works for developers and agents in Abuja.",
      },
      {
        question: "Do you build websites for Abuja businesses too?",
        answer:
          "Yes. I build fast, mobile-first websites and landing pages that are written to convert, with Paystack or Stripe payments, WhatsApp buttons and email follow-up connected from day one.",
      },
      {
        question: "How does the first step work?",
        answer:
          "You apply on the site, and if we are a fit you book a paid 90-Day Growth Strategy Session. You leave with a custom growth map and a do-it-yourself guide, even if we never work together again.",
      },
    ],
  },
  {
    slug: "port-harcourt",
    name: "Port Harcourt",
    state: "Rivers State",
    image: "/images/stage-retention.jpg",
    metaDescription:
      "Marketing agency for Port Harcourt businesses. Ajirenike builds offers, ads, WhatsApp automation and brand campaigns that turn attention into paying customers in Rivers State.",
    heroLine:
      "Port Harcourt businesses are great at serving customers. Most just have not built the system that finds more of them.",
    intro: [
      "Port Harcourt has a strong business culture: service companies, restaurants, event spaces, salons, real estate and a very active lifestyle scene. Money moves here, and people are used to paying for quality.",
      "What many brands miss is a steady way to reach new buyers and keep the old ones coming back. Business tends to come in waves, depending on referrals and who posted what that week.",
      "I help Port Harcourt founders replace those waves with a calm, repeatable flow: clear offers, ads that reach the right people, fast replies on WhatsApp and follow-up that brings customers back.",
    ],
    localReality: [
      {
        title: "Referrals are strong, but they are not a system",
        detail:
          "Word of mouth got you here. To grow predictably you need a second source of customers you control, like paid ads and content that run every week.",
      },
      {
        title: "Corporate and individual buyers need different messages",
        detail:
          "If you serve both companies and individuals, one generic post cannot speak to each. Separate offers and messages make both groups feel understood.",
      },
      {
        title: "Lifestyle and events brands rely on timing",
        detail:
          "Weekends, holidays and seasons drive demand. Planning campaigns ahead of those moments, instead of posting last minute, is what fills your calendar.",
      },
    ],
    businessTypes: [
      "Restaurants, lounges and event venues",
      "Beauty, salon and fashion brands",
      "Oil and gas support and service companies",
      "Real estate and property services",
      "Schools, clinics and training providers",
      "Retail, e-commerce and logistics businesses",
    ],
    areas: [
      "Old GRA",
      "New GRA",
      "Trans-Amadi",
      "Rumuokoro",
      "Rumuola",
      "Peter Odili Road",
      "Eleme",
      "Woji",
      "Rumuigbo",
      "D-Line",
    ],
    faqs: [
      {
        question: "Can you run campaigns for a Port Harcourt events or lifestyle brand?",
        answer:
          "Yes. I plan campaigns in phases: warm-up, launch and closing, with content, ads and WhatsApp follow-up working together, so your best dates fill up early.",
      },
      {
        question: "We sell to both companies and individuals. Can you handle that?",
        answer:
          "Yes. I build separate offers and messages for each group so a company buyer and a personal buyer both feel like you are speaking to them.",
      },
      {
        question: "Do you offer anything for businesses with a smaller budget?",
        answer:
          "Yes. My free playbooks and video courses are made for founders who are not ready for a full engagement yet. They explain the same thinking I use with clients, so you can start applying it today.",
      },
    ],
  },
  {
    slug: "enugu",
    name: "Enugu",
    state: "Enugu State",
    image: "/images/story-studio.jpg",
    metaDescription:
      "Marketing strategy and growth systems for Enugu businesses. Ajirenike helps founders build clear offers, run profitable ads and automate WhatsApp sales and follow-up.",
    heroLine:
      "Enugu founders know how to trade. The next step is making your marketing work as hard as you do.",
    intro: [
      "Enugu has a strong entrepreneurial culture and a growing mix of retail, food, real estate, schools, health and tech businesses. People here know how to sell face to face.",
      "The challenge is turning that skill into online systems that keep selling when you are not there. Many founders rely on the shop, the market or a handful of regulars, and online marketing feels like guesswork.",
      "I help Enugu founders remove the guesswork. We work out who your buyer really is, build an offer they cannot easily compare to a competitor, and set up the ads, WhatsApp replies and follow-up that run every day.",
    ],
    localReality: [
      {
        title: "In-person selling does not scale on its own",
        detail:
          "You can only talk to so many people in a day. A system that answers questions and follows up for you lets your good sales skills reach far more customers.",
      },
      {
        title: "Value-conscious buyers compare carefully",
        detail:
          "Customers here look for real value. A well-built offer with clear benefits and a guarantee beats cutting prices, and protects your margin.",
      },
      {
        title: "Customers also buy from outside the city",
        detail:
          "Your product can sell across Nigeria and even abroad. A simple website, secure payment and reliable delivery process open up buyers beyond Enugu.",
      },
    ],
    businessTypes: [
      "Retail, trading and distribution businesses",
      "Food, agro and processing brands",
      "Schools, training and professional services",
      "Real estate and construction companies",
      "Beauty, fashion and lifestyle brands",
      "Tech, creative and digital service providers",
    ],
    areas: [
      "Independence Layout",
      "GRA",
      "Ogui",
      "Trans-Ekulu",
      "New Haven",
      "Abakpa",
      "Uwani",
      "Achara Layout",
      "Thinkers Corner",
      "Emene",
    ],
    faqs: [
      {
        question: "I mostly sell in a shop. Can online marketing really help?",
        answer:
          "Yes. Ads and content bring people to your WhatsApp, and a simple system answers and follows up for you. Many shop owners use this to add online orders and to bring walk-in customers back more often.",
      },
      {
        question: "Can you help me sell outside Enugu?",
        answer:
          "Yes. I help set up the website, payment and delivery messaging so customers in other cities, or abroad, trust you enough to order.",
      },
      {
        question: "What is the quickest way to start working with you?",
        answer:
          "Apply on the website. If we are a fit, you book the 90-Day Growth Strategy Session, where we map out your offer, your numbers and your next 90 days together.",
      },
    ],
  },
];

export function getCityBySlug(slug: string): CityPage | undefined {
  return CITY_PAGES.find((c) => c.slug === slug);
}
