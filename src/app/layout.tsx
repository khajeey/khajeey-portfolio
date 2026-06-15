import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";
import Preloader from "@/components/Preloader";

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Khajeey — Frontend Developer · Web & Telegram Solutions",
  description:
    "Khajeey is a frontend developer building modern websites, Telegram bots, and Telegram Mini Apps that help businesses grow. React, Next.js, TypeScript.",
  keywords: [
    "Khajeey",
    "Frontend Developer",
    "Telegram Bot Developer",
    "Telegram Mini App",
    "React",
    "Next.js",
    "TypeScript",
    "Web Development",
  ],
  authors: [{ name: "Khajeey" }],
  openGraph: {
    title: "Khajeey — Frontend Developer · Web & Telegram Solutions",
    description:
      "Modern websites, Telegram bots, and Telegram Mini Apps that help businesses grow.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jbMono.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@600,500,700,400&f[]=satoshi@400,500,700&display=swap"
        />
      </head>
      <body>
        <Preloader />
        <Background />
        <div className="grain" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
