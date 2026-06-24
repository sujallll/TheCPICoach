import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ClientsSection from "@/components/ClientsSection";
import ServicesSection from "@/components/ServicesSection";
import CybersecuritySection from "@/components/CybersecuritySection";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import InsightsSection from "@/components/InsightsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ClientsSection />
      <ServicesSection />
      <CybersecuritySection />
      <ProcessSection />
      <AboutSection />
      <InsightsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
