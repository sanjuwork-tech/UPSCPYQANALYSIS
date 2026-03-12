import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UPSC Prelims PYQ Analysis | Pattern Analysis Dashboard (2014-2025)",
  description:
    "Comprehensive UPSC Civil Services Prelims Previous Year Question analysis dashboard by Approaches to CSE. Decode cognitive skill patterns, language traps, and subject-wise trends across 1,197 questions (2014–2025).",
  keywords: [
    "UPSC",
    "Civil Services",
    "Prelims",
    "PYQ Analysis",
    "Approaches to CSE",
    "IAS Preparation",
    "Pattern Analysis",
    "Previous Year Questions",
    "UPSC Trends",
  ],
  authors: [{ name: "Approaches to CSE" }],
  icons: {
    icon: "/Logo cse.jpeg",
    apple: "/Logo cse.jpeg",
  },
  openGraph: {
    title: "UPSC Prelims PYQ Analysis | Approaches to CSE",
    description:
      "Decode what UPSC really tests — cognitive skill maps, language trap patterns & subject-wise trends across 12 years of Prelims.",
    siteName: "Approaches to CSE",
    type: "website",
    images: [
      {
        url: "/Logo cse.jpeg",
        width: 1200,
        height: 630,
        alt: "Approaches to CSE — UPSC and Beyond",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UPSC Prelims PYQ Analysis | Approaches to CSE",
    description:
      "Decode what UPSC really tests — cognitive skill maps, language trap patterns & subject-wise trends across 12 years of Prelims.",
    images: ["/Logo cse.jpeg"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
