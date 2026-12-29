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
    id: "reel-founders-trap",
    title: "The Founder's Trap: When you become the biggest obstacle to growth",
    category: "Founder Psychology",
    instagramUrl: "https://www.instagram.com/reel/DhfCnPqRLo7/",
    takeaway:
      "The Founder's Trap happens when you become so emotionally attached to your ideas, products, or decisions that you struggle to recognize when they are no longer working. Sometimes, the founder becomes the biggest obstacle to the growth of the business they created.",
    thumbnail: "/images/ajirenike-portrait.jpg",
    duration: "Reel",
    createdAt: "2026-12-28T10:00:00.000Z",
  },
  {
    id: "reel-chowdeck-speed",
    title: "How Chowdeck made everyone talk about a boring business",
    category: "Strategy Breakdown",
    instagramUrl: "https://www.instagram.com/reel/DhI-GG7KZqd/",
    takeaway:
      "Making people talk about your business starts with fixing the frustration competitors neglect. When Chowdeck came in, they did not slap people with flashy ads. They fixed what Uber Eats and Jumia Food could not fix: speed. Today, everybody wants to use them.",
    thumbnail: "/images/service-campaigns.jpg",
    duration: "Reel",
    createdAt: "2026-12-26T10:00:00.000Z",
  },
  {
    id: "reel-lifestyle-fit",
    title: "Why your product struggles to reach your target market",
    category: "Lifestyle Positioning",
    instagramUrl: "https://www.instagram.com/reel/DhS2wavx_of/",
    takeaway:
      "Not until you find a way to incorporate your product into what your customers already love and care about every day, it will struggle to reach your target market.",
    thumbnail: "/images/service-growth.jpg",
    duration: "Reel",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "reel-right-price",
    title: "Why the right price makes clients take your work seriously",
    category: "Pricing & Positioning",
    instagramUrl: "https://www.instagram.com/reel/DhPb9OCKJAE/",
    takeaway:
      "The right price does not just protect your profit. It makes clients respect your process and take your work seriously from day one.",
    thumbnail: "/images/service-creatives.jpg",
    duration: "Reel",
    createdAt: "2026-12-22T10:00:00.000Z",
  },
  {
    id: "reel-after-first-purchase",
    title: "Getting customers is one thing. Keeping them is another.",
    category: "Customer Retention",
    instagramUrl: "https://www.instagram.com/reel/DgF-PxtxdCA/",
    takeaway:
      "What happens to your customers after the first purchase? Do you ever check on them, remind them when they might need your service again, or give them a reason to come back? Getting customers is one thing. Keeping them is another.",
    thumbnail: "/images/service-whatsapp.jpg",
    duration: "Reel",
    createdAt: "2026-12-20T10:00:00.000Z",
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
