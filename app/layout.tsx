import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClientLayout } from "@/components/ClientLayout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Crescent Tracking (Pvt) Ltd - Fleet & Asset GPS Tracking Solutions",
    template: "%s | Crescent Tracking",
  },
  description:
    "Pakistan's leading fleet and asset tracking solutions provider. GPS tracking, fuel monitoring, driver behavior analysis, and geo-fencing for businesses of all sizes.",
  keywords: [
    "GPS tracking",
    "fleet management",
    "asset tracking",
    "vehicle tracking",
    "fuel monitoring",
    "Pakistan",
    "Crescent Tracking",
  ],
  authors: [{ name: "Crescent Tracking" }],
  creator: "Crescent Tracking (Pvt) Ltd",
  metadataBase: new URL("https://crescenttracking.com"),
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://crescenttracking.com",
    siteName: "Crescent Tracking",
    title: "Crescent Tracking - Track. Protect. Optimize.",
    description:
      "Pakistan's leading fleet and asset tracking solutions provider.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Crescent Tracking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crescent Tracking - Track. Protect. Optimize.",
    description:
      "Pakistan's leading fleet and asset tracking solutions provider.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
