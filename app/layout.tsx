import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { lowestPriceText } from "@/lib/pricing";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LORDCLEANERS - Professional Cleaning Services in Kissimmee, FL",
  description:
    `Professional cleaning done right in Kissimmee, FL. Book online in 60 seconds, sit back, and let our trained cleaners handle the rest. Starting at ${lowestPriceText("standard")}.`,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "16x16" },
    ],
    apple: [
      { url: "/apple-icon.svg", type: "image/svg+xml", sizes: "180x180" },
    ],
    shortcut: "/icon.svg",
  },
  manifest: "/site.webmanifest",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://lordcleaners.com"),
  openGraph: {
    title: "LORDCLEANERS - Professional Cleaning in Kissimmee, FL",
    description: "Book online in 60 seconds. Trained, insured cleaners. Free quotes with photo upload.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
  other: {
    "theme-color": "#3e63dd",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
