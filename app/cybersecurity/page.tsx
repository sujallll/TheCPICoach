import type { Metadata } from "next";
import CybersecurityPage from "./CybersecurityPage";

export const metadata: Metadata = {
  title: "Cybersecurity & GRC Consulting",
  description:
    "Expert cybersecurity and GRC consulting. ISO 27001, SOC 2, Risk Management, Compliance, Internal Audits, Third Party Risk and Security Governance by Arun Hariharan.",
};

export default function Page() {
  return <CybersecurityPage />;
}
