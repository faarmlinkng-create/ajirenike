import type { Metadata } from "next";
import { Instrument_Sans, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { TrafficTracker } from "@/components/TrafficTracker";
import { MetaPixel } from "@/components/MetaPixel";
import { JsonLd } from "@/components/JsonLd";
import { CITY_PAGES } from "@/lib/cities";
import { SERVICES } from "@/lib/content";
import { SERVICE_SLUGS } from "@/lib/config";
import { BRAND, SITE_URL } from "@/lib/seo";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ajirenike | Marketing Strategist & Growth Systems for Founders in Nigeria",
  description:
    "Ajirenike helps founders get more customers, keep them and grow revenue. Offers, paid ads, AI WhatsApp sales and websites. Over ₦2B in client revenue driven, 100,000+ customers acquired.",
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name, url: SITE_URL }],
  creator: BRAND.name,
    keywords: [
      "Ajirenike",
      "Ajirenike Babatope",
      "marketing agency in Ibadan",
      "marketing agency in Ibadan Nigeria",
      "marketing agency in Nigeria",
      "marketing strategist Nigeria",
      "marketing agency in Lagos",
      "WhatsApp sales automation",
      "AI WhatsApp chatbot Nigeria",
      "Meta ads setup Nigeria",
      "brand campaigns Nigeria",
    ],
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    locale: "en_NG",
    url: SITE_URL,
    title: "Ajirenike | Marketing Strategist & Growth Systems for Founders in Nigeria",
    description:
      "Offers, paid ads, AI WhatsApp sales and websites that bring in paying customers. Over ₦2B in client revenue driven.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajirenike | Marketing Strategist & Growth Systems",
    description:
      "Offers, paid ads, AI WhatsApp sales and websites that bring in paying customers.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

// Site-wide identity data. It tells Google and AI assistants who Ajirenike is,
// what the business does and where it works. Only facts that are true go in here.
const identitySchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND.name,
    description: BRAND.description,
    inLanguage: "en-NG",
    publisher: { "@id": `${SITE_URL}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: BRAND.name,
    alternateName: [BRAND.fullName, BRAND.handle],
    url: SITE_URL,
    image: `${SITE_URL}/images/ajirenike-portrait.jpg`,
    jobTitle: BRAND.jobTitle,
    description: BRAND.description,
    email: BRAND.email,
    nationality: { "@type": "Country", name: "Nigeria" },
    knowsAbout: BRAND.knowsAbout,
    sameAs: BRAND.sameAs,
    worksFor: { "@id": `${SITE_URL}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: BRAND.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand-media/ajirenike-logo-white-bg.png`,
    image: `${SITE_URL}/images/ajirenike-portrait.jpg`,
    description: BRAND.description,
    email: BRAND.email,
    founder: { "@id": `${SITE_URL}/#person` },
    address: { "@type": "PostalAddress", addressCountry: "NG" },
    areaServed: [
      { "@type": "Country", name: "Nigeria" },
      ...CITY_PAGES.map((c) => ({ "@type": "City", name: c.name })),
    ],
    knowsAbout: BRAND.knowsAbout,
    sameAs: BRAND.sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Marketing services",
      itemListElement: SERVICE_SLUGS.map((slug) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: SERVICES[slug].title,
          description: SERVICES[slug].summary,
          url: `${SITE_URL}/services/${slug}`,
        },
      })),
    },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-[#FAFAFA] antialiased">
        <JsonLd data={identitySchema} />
        <SmoothScrollProvider>
          <MetaPixel />
          <TrafficTracker />
          <ScrollProgressRail />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
