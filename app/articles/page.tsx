import type { Metadata } from "next";
import ArticlesPage from "./ArticlesPage";

export const metadata: Metadata = {
  title: "Articles & Perspectives | Arun Hariharan",
  description:
    "Published articles, papers and thought leadership by Arun Hariharan on Cybersecurity, Corporate Governance and Continuous Permanent Improvement.",
};

export default function Page() {
  return <ArticlesPage />;
}
