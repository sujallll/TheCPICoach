import type { Metadata } from "next";
import ServicesPage from "./ServicesPage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive consulting services across Business Excellence, Corporate Governance and Cybersecurity & GRC. Lean Six Sigma, ISO 27001, Board Advisory, Executive Coaching and more.",
};

export default function Page() {
  return <ServicesPage />;
}
