import type { Metadata } from "next";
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


export const metadata = {
  title: "Cake Lounge | Best Cake Shop in Ramanattukara",
  description:
    "Cake Lounge in Ramanattukara offers premium custom cakes for birthdays, weddings, and special occasions. Order via WhatsApp or call now.",
  keywords: [
    "cake shop Ramanattukara",
    "custom cakes Ramanattukara",
    "birthday cakes Calicut",
    "cake delivery Ramanattukara",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
