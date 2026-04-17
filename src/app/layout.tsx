import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// Import your layout components (assuming you will create a 'components' folder)
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Updated Metadata for SEO
export const metadata: Metadata = {
  title: "Bhagya's Healthy Bakes | Guilt-Free & Natural",
  description: "100% natural, freshly baked cakes and cookies sweetened with raw jaggery. No maida, no refined sugar.",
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
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {/* Persistent Navigation */}
        <Navbar />
        
        {/* Main content area grows to fill available space, keeping footer at the bottom */}
        <main className="flex-grow">
          {children}
        </main>
        
        {/* Persistent Footer */}
        <Footer />
      </body>
    </html>
  );
}