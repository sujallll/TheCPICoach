import type { Metadata } from "next";
import HeroSection       from "@/components/HeroSection";
import ClientsSection    from "@/components/ClientsSection";
import CyberHighlight    from "@/components/home/CyberHighlight";
import ProcessSection    from "@/components/ProcessSection";
import ServicesPreview   from "@/components/home/ServicesPreview";
import FounderPreview    from "@/components/home/FounderPreview";
import InsightsPreview   from "@/components/home/InsightsPreview";
import CTABanner         from "@/components/ui/CTABanner";

export const metadata: Metadata = {
  title: "The CPi Coach | Business Excellence & Cybersecurity Consulting",
  description:
    "Premium consulting firm specialising in Business Excellence, Corporate Governance, Cybersecurity & GRC. Founded by Arun Hariharan.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <CyberHighlight />
      <ProcessSection />
      <ServicesPreview />
      <FounderPreview />
      <InsightsPreview />
      <CTABanner
        heading="Ready to Transform Your Organisation?"
        sub="Whether you're looking to improve quality, strengthen governance, secure your organisation or drive transformation — let's start with a conversation."
        primaryLabel="Schedule Consultation"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
