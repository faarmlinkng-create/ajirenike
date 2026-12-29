import type { Metadata } from "next";
import { Instrument_Sans, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { TrafficTracker } from "@/components/TrafficTracker";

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
  title: "Ajirenike | Marketing Strategy & Growth Systems",
  description:
    "Connected Acquisition, Conversion, and Retention systems built by Ajirenike. Over ₦2B+ in client revenue driven, 100,000+ customers acquired, builder of Locari, Theecittii, Chatty, and Sarah.",
};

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
        <SmoothScrollProvider>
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
