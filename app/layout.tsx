import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "The CPi Coach | Continuous Permanent Improvement",
  description:
    "Helping organizations achieve operational excellence, stronger governance, regulatory compliance, cybersecurity resilience and sustainable growth. Founded by Arun Hariharan.",
  keywords: [
    "business excellence",
    "corporate governance",
    "cybersecurity consulting",
    "GRC",
    "ISO 27001",
    "quality management",
    "executive coaching",
    "transformation",
    "CPi Coach",
    "Arun Hariharan",
  ],
  openGraph: {
    title: "The CPi Coach | Continuous Permanent Improvement",
    description:
      "Premium consulting, advisory & transformation services for organizations seeking excellence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-white text-[#0A0A0A]">{children}</body>
    </html>
  );
}
