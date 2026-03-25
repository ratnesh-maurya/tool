import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://tools.ratnesh-maurya.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Ratnesh's Tools — JSON Formatter, Habit Tracker, Markdown & More",
    template: "%s | Ratnesh's Tools",
  },
  description:
    "Free developer tools by Ratnesh Maurya — JSON formatter & validator, habit tracker, Markdown converter, npm package comparison, Elixir↔JSON converter, and a backend engineering blog.",
  keywords: [
    "developer tools",
    "JSON formatter",
    "JSON validator",
    "habit tracker",
    "markdown converter",
    "npm package comparison",
    "Elixir JSON converter",
    "free online tools",
    "Ratnesh Maurya",
    "backend engineering",
  ],
  authors: [
    { name: "Ratnesh Maurya", url: "https://blog.ratnesh-maurya.com" },
  ],
  creator: "Ratnesh Maurya",
  publisher: "Ratnesh Maurya",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ratnesh's Tools — JSON, Markdown, NPM Compare & More",
    description:
      "Free developer tools by Ratnesh Maurya — JSON formatter & validator, habit tracker, Markdown converter, npm package comparison, Elixir↔JSON converter, and a backend engineering blog.",
    url: BASE_URL,
    siteName: "Ratnesh's Tools",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ratnesh's Tools — JSON, Markdown, NPM Compare & More",
    description:
      "Free developer tools by Ratnesh Maurya — JSON formatter, habit tracker, Markdown converter, npm compare & more.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        {/* Preconnect to screenshot API for faster image loads */}
        <link rel="preconnect" href="https://api.microlink.io" />
      </head>
      <body>{children}</body>
    </html>
  );
}
