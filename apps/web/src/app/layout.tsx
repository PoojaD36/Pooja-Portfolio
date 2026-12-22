
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "Pooja | Backend Engineer | PHP Laravel & NestJS Developer",
    template: "%s | Pooja - Backend Engineer",
  },

  description:
    "Portfolio of Pooja, a Backend Engineer specializing in PHP, Laravel, REST APIs, MySQL, PostgreSQL and NestJS. Explore professional experience, projects and backend development skills.",

  keywords: [
    "Pooja Backend Engineer",
    "PHP Developer",
    "Laravel Developer",
    "NestJS Developer",
    "Backend Engineer India",
    "REST API Developer",
    "MySQL Developer",
    "PostgreSQL Developer",
    "TypeScript Developer",
  ],

  authors: [{ name: "Pooja" }],
  creator: "Pooja",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://your-domain.com",
    siteName: "Pooja | Backend Engineer",
    title: "Pooja | Backend Engineer",
    description:
      "Explore my backend development projects, skills and professional experience in Laravel, PHP and NestJS.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pooja - Backend Engineer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pooja | Backend Engineer",
    description:
      "Backend Engineer specializing in PHP, Laravel, REST APIs and NestJS.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
