import type { Metadata } from "next";
import AboutPage from "./AboutPage";

export const metadata: Metadata = {
  title: "About Arun Hariharan",
  description:
    "Meet Arun Hariharan — globally recognised authority in business excellence, corporate governance and cybersecurity. 30+ years, 100+ organisations, 3 published books.",
};

export default function Page() {
  return <AboutPage />;
}
