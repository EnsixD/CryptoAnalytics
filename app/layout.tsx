import type React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";
import type { Metadata } from "next"; // Добавьте этот импорт

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

// Добавьте метаданные с иконками
export const metadata: Metadata = {
  title: {
    default: "Crypto Analytics Dashboard",
    template: "%s | Crypto Dashboard",
  },
  description:
    "Real-time cryptocurrency analytics and market data with interactive charts",
  keywords: [
    "crypto",
    "bitcoin",
    "ethereum",
    "analytics",
    "dashboard",
    "cryptocurrency",
  ],

  // Иконки - добавьте этот раздел
  icons: {
    icon: "logo1.png",
  },

  // Open Graph для социальных сетей (опционально)
  openGraph: {
    type: "website",
    title: "Crypto Analytics Dashboard",
    description: "Real-time cryptocurrency analytics and market data",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Crypto Analytics Dashboard",
      },
    ],
  },

  // Manifest для PWA (опционально)
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
