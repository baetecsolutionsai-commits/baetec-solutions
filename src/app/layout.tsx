import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://baetecsolutions.com"),
  title: "BaeTec Solutions | Premium Business Automation Agency",
  description:
    "BaeTec Solutions builds custom automation systems, dashboards, API integrations, AI workflows, and modern business tools that help companies scale faster and operate more efficiently.",
  keywords: [
    "business automation",
    "workflow automation",
    "API integrations",
    "AI chatbots",
    "web scraping",
    "CRM automation",
    "Python automation",
    "process automation",
    "custom dashboards",
    "enterprise automation",
  ],
  authors: [{ name: "BaeTec Solutions" }],
  creator: "BaeTec Solutions",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/baetec-logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://baetecsolutions.com",
    title: "BaeTec Solutions | Premium Business Automation Agency",
    description:
      "Custom automation systems, AI workflows, API integrations, and business tools that help companies scale faster.",
    siteName: "BaeTec Solutions",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BaeTec Solutions — Premium Business Automation Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BaeTec Solutions | Premium Business Automation Agency",
    description:
      "Custom automation systems, AI workflows, and business tools that help companies scale faster.",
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
};

export const viewport: Viewport = {
  themeColor: "#030712",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#030712] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
