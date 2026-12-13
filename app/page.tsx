import type { Metadata } from "next";
import HeroSection       from "@/components/HeroSection";
import CyberHighlight    from "@/components/home/CyberHighlight";
import ServicesPreview   from "@/components/home/ServicesPreview";
import ClientsSection    from "@/components/ClientsSection";
import FounderPreview    from "@/components/home/FounderPreview";
import InsightsPreview   from "@/components/home/InsightsPreview";
import CTABanner         from "@/components/ui/CTABanner";

export const metadata: Metadata = {
  title: "The CPi Coach | Cybersecurity, Governance & Business Excellence Consulting",
  description:
    "Executive advisory firm specialising in Cybersecurity & GRC, Corporate Governance, and Business Excellence. Founded by Arun Hariharan — 30+ years, 100+ organisations transformed.",
};

export default function Home() {
  return (
    <>
      {/* 1. Executive Hero with classic serif styling & reordered flow */}
      <HeroSection />

      {/* 2. Main USP right at top: Cybersecurity is Business Resilience */}
      <CyberHighlight />

      {/* 3. Three Transformation Pillars (Cybersecurity -> Governance -> Business Excellence) */}
      <ServicesPreview />

      {/* 4. Prestigious Organisations Guided */}
      <ClientsSection />

      {/* 5. Founder Highlight: Arun Hariharan (Links to /about) */}
      <FounderPreview />

      {/* 6. Articles & Thought Leadership by Arun Hariharan (Links to /articles) */}
      <InsightsPreview />

      {/* 7. Action Banner */}
      <CTABanner
        heading="Ready to Transform Your Organisation?"
        sub="Whether you're looking to build cybersecurity resilience, strengthen board governance or drive permanent continuous improvement — let's schedule an executive consultation."
        primaryLabel="Schedule Consultation"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
