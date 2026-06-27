import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Beyond | Modern Tech & Design Blog",
    template: "%s | Beyond",
  },
  description:
    "Explore modern design systems, frontend architecture, and developer workflows. Built with Next.js 15, React 19, and Tailwind CSS v4.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Beyond Blog",
    title: "Beyond | Modern Tech & Design Blog",
    description:
      "Explore modern design systems, frontend architecture, and developer workflows. Built with Next.js 15, React 19, and Tailwind CSS v4.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Beyond Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beyond | Modern Tech & Design Blog",
    description:
      "Explore modern design systems, frontend architecture, and developer workflows. Built with Next.js 15, React 19, and Tailwind CSS v4.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/20 selection:text-primary">
        <Providers>
          <div className="relative flex flex-col min-h-screen">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
