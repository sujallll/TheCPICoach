import type { Metadata } from "next";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Arun Hariharan to book a consultation for business excellence, corporate governance or cybersecurity & GRC advisory.",
};

export default function Page() {
  return <ContactPage />;
}
