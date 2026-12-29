export interface InstagramReel {
  id: string;
  title: string;
  category: string;
  instagramUrl: string;
  takeaway: string;
  thumbnail: string;
  duration: string;
  createdAt: string;
}

export const DEFAULT_INSTAGRAM_REELS: InstagramReel[] = [
  {
    id: "reel-how-much-dms",
    title: "Why your Instagram ads only bring 'how much?' DMs that never buy",
    category: "Paid Ads & Psychology",
    instagramUrl: "https://www.instagram.com/Ajirenikebabatope/",
    takeaway:
      "Most founders blame the algorithm when people ask for price and disappear. The real problem is your ad spoke to curious browsers instead of ready buyers. Fix the offer and the opening 3 seconds first, and the quality of every DM changes immediately.",
    thumbnail: "/images/ajirenike-portrait.jpg",
    duration: "0:58",
    createdAt: "2026-12-20T10:00:00.000Z",
  },
  {
    id: "reel-whatsapp-followup",
    title: "How Nigerian brands lose 60% of their sales after 9pm on WhatsApp",
    category: "WhatsApp Sales System",
    instagramUrl: "https://www.instagram.com/Ajirenikebabatope/",
    takeaway:
      "When a buyer messages you at 10pm and waits till morning, the emotion is already gone. A trained WhatsApp AI sales assistant replies in seconds, shares prices, handles objections, and follows up automatically while you sleep.",
    thumbnail: "/images/service-whatsapp.jpg",
    duration: "1:12",
    createdAt: "2026-12-22T10:00:00.000Z",
  },
  {
    id: "reel-good-product-not-enough",
    title: "The painful lesson I learned after losing my first startup",
    category: "Founder Reality",
    instagramUrl: "https://www.instagram.com/Ajirenikebabatope/",
    takeaway:
      "Seven years ago I put my own savings and investors' money into a product I truly believed in. Trust me, having a good product is not enough. The product with the clearest story and strongest distribution system wins every time.",
    thumbnail: "/images/service-growth.jpg",
    duration: "1:04",
    createdAt: "2026-12-25T10:00:00.000Z",
  },
  {
    id: "reel-no-dancing-tiktok",
    title: "How to get 1,000 customers a month without dancing on camera",
    category: "Customer Acquisition",
    instagramUrl: "https://www.instagram.com/Ajirenikebabatope/",
    takeaway:
      "You do not need viral trends to build an 8-figure brand. You need one clear offer, simple storytelling ads that mirror your buyer's real life, and a conversion system that follows up until they are ready to pay.",
    thumbnail: "/images/service-campaigns.jpg",
    duration: "0:54",
    createdAt: "2026-12-28T10:00:00.000Z",
  },
];

export function extractInstagramEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const match = parsed.pathname.match(/\/(reel|p|tv)\/([A-Za-z0-9_-]+)/);
    if (!match) return null;
    return `https://www.instagram.com/${match[1]}/${match[2]}/embed`;
  } catch {
    return null;
  }
}
