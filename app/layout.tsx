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
  title: "Lord Cleaners - Cleaning Services in Central Florida & Surrounding Areas",
  description:
    `Get matched with an independent local cleaner in Orlando, Kissimmee, Central Florida & surrounding areas. Request your price online in about a minute, or call or text us. Starting at ${lowestPriceText("standard")}.`,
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
    title: "Lord Cleaners - Cleaning Services in Central Florida & Surrounding Areas",
    description: "Get matched with an independent local cleaner in Central Florida & surrounding areas. Free quotes.",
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
