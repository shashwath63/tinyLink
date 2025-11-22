import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeScript } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "TinyLink | Modern URL Shortener",
  description: "Shorten your links with style and track them with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} font-sans`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`
          antialiased
          min-h-screen
          flex
          flex-col
          bg-bg-main
        `}
      >
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
