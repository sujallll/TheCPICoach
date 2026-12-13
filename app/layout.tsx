import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "The CPi Coach | Cybersecurity, Governance & Business Excellence Consulting",
    template: "%s | The CPi Coach",
  },
  description:
    "Premium advisory firm specialising in Cybersecurity & GRC, Corporate Governance, and Business Excellence. Founded by Arun Hariharan — 30+ years, 100+ organisations transformed.",
  keywords: [
    "cybersecurity consulting",
    "GRC consulting",
    "ISO 27001 advisory",
    "corporate governance",
    "business excellence consulting",
    "SOC 2 readiness",
    "DPDP compliance",
    "phishing awareness workshops",
    "quality management",
    "lean six sigma",
    "executive coaching",
    "board advisory",
    "CPi Coach",
    "Arun Hariharan",
  ],
  openGraph: {
    title: "The CPi Coach | Cybersecurity, Governance & Business Excellence Consulting",
    description:
      "Helping organisations achieve cybersecurity resilience, stronger corporate governance, regulatory compliance and continuous improvement.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The CPi Coach",
    description: "Cybersecurity & GRC · Corporate Governance · Business Excellence",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={ebGaramond.variable}>
      <body className="antialiased bg-white text-[#0A0A0A]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
