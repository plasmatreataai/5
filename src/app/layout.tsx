import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeFi Platform - پلتفرم سرمایه‌گذاری غیرمتمرکز",
  description: "پلتفرم سرمایه‌گذاری غیرمتمرکز با امکانات DeFi، توکن‌سازی دارایی‌ها و حاکمیت غیرمتمرکز",
  keywords: ["DeFi", "Blockchain", "Investment", "Cryptocurrency", "DAO"],
  authors: [{ name: "DeFi Platform Team" }],
  openGraph: {
    title: "DeFi Platform",
    description: "پلتفرم سرمایه‌گذاری غیرمتمرکز با امکانات DeFi",
    url: "https://defi-platform.com",
    siteName: "DeFi Platform",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DeFi Platform",
    description: "پلتفرم سرمایه‌گذاری غیرمتمرکز با امکانات DeFi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
