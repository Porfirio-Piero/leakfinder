import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LeakFinder — Free Funnel Leak Diagnostic for Solo Businesses",
  description:
    "Find where your sales funnel is leaking money in 5 minutes. Free quiz — no signup required. Get a visual diagnostic and a one-sentence fix.",
  keywords: [
    "funnel leak diagnostic",
    "where am I losing money",
    "sales funnel checker",
    "funnel health test",
    "solopreneur funnel",
    "small business diagnostic",
  ],
  openGraph: {
    title: "LeakFinder — Find Your Funnel's Biggest Leak in 5 Minutes",
    description:
      "Answer 10 questions. Get a visual showing exactly where you're losing money. No signup required.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}