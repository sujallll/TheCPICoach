import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "The CPi Coach | Business Excellence & Cybersecurity Consulting",
    template: "%s | The CPi Coach",
  },
  description:
    "Premium consulting firm specialising in Business Excellence, Corporate Governance, Cybersecurity & GRC. Founded by Arun Hariharan — 30+ years, 100+ organisations transformed.",
  keywords: [
    "business excellence consulting",
    "corporate governance",
    "cybersecurity consulting",
    "GRC consulting",
    "ISO 27001",
    "SOC 2",
    "quality management",
    "lean six sigma",
    "executive coaching",
    "board advisory",
    "CPi Coach",
    "Arun Hariharan",
  ],
  openGraph: {
    title: "The CPi Coach | Business Excellence & Cybersecurity Consulting",
    description:
      "Helping organisations achieve operational excellence, stronger governance, cybersecurity resilience and sustainable growth.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The CPi Coach",
    description: "Business Excellence · Corporate Governance · Cybersecurity & GRC",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-white text-[#0A0A0A]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
