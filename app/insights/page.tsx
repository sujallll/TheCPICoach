import type { Metadata } from "next";
import InsightsPage from "./InsightsPage";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Articles, perspectives and practical guidance on business excellence, corporate governance and cybersecurity from Arun Hariharan.",
};

export default function Page() {
  return <InsightsPage />;
}
