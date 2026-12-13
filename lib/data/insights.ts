export interface Article {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  accent: string;
}

export const articles: Article[] = [
  {
    slug: "iso-27001-strategic-capability",
    category: "Cybersecurity & GRC",
    title: "ISO 27001 is Not Just a Certificate — It is a Strategic Capability",
    excerpt: "Too many organisations treat ISO 27001 as a box-ticking exercise. Those who truly embed it into governance gain a durable competitive and regulatory advantage.",
    readTime: "5 min read",
    date: "November 2024",
    accent: "#FF1A1A",
  },
  {
    slug: "grc-beyond-compliance",
    category: "Cybersecurity & GRC",
    title: "GRC Is Not About Compliance — It Is About Competitive Advantage",
    excerpt: "Governance, risk and compliance programs that go beyond compliance check-boxes create resilient, trustworthy organisations that consistently outperform peers.",
    readTime: "7 min read",
    date: "July 2024",
    accent: "#FF1A1A",
  },
  {
    slug: "board-role-in-transformation",
    category: "Corporate Governance",
    title: "The Board's Role in Driving Organisational Transformation",
    excerpt: "Boards that go beyond statutory oversight and actively champion transformation create significantly more value. A look at what effective board governance looks like in 2025.",
    readTime: "8 min read",
    date: "December 2024",
    accent: "#0A0A0A",
  },
  {
    slug: "continuous-improvement-culture",
    category: "Business Excellence",
    title: "Why Continuous Improvement Must Be a Culture, Not a Program",
    excerpt: "Organisations that treat improvement as a one-time initiative consistently underperform those that embed it into their operational DNA. Here is how to make it permanent.",
    readTime: "6 min read",
    date: "January 2025",
    accent: "#FF1A1A",
  },
  {
    slug: "ceos-lead-quality",
    category: "Corporate Governance",
    title: "How CEOs Can Lead Quality Without Being Quality Experts",
    excerpt: "Quality is a leadership discipline, not a technical one. The most effective quality transformations are always led from the top — by leaders who ask the right questions.",
    readTime: "7 min read",
    date: "October 2024",
    accent: "#0A0A0A",
  },
  {
    slug: "structured-innovation",
    category: "Business Excellence",
    title: "Structured Innovation: How to Move Beyond the Ideation Workshop",
    excerpt: "Innovation programs fail when they stop at ideas. Building a systematic innovation capability requires process, governance and a culture that tolerates intelligent risk.",
    readTime: "9 min read",
    date: "September 2024",
    accent: "#FF1A1A",
  },
  {
    slug: "lean-six-sigma-digital",
    category: "Business Excellence",
    title: "Lean Six Sigma in the Age of Digital Transformation",
    excerpt: "Traditional Lean Six Sigma principles remain as powerful as ever — but applying them to digital workflows and data pipelines requires updated executive thinking.",
    readTime: "6 min read",
    date: "August 2024",
    accent: "#0A0A0A",
  },
  {
    slug: "knowledge-management-ai",
    category: "Business Excellence",
    title: "Knowledge Management in the Age of AI",
    excerpt: "As AI tools proliferate, organisations that have invested in structured knowledge management find themselves with a decisive advantage in leveraging AI effectively.",
    readTime: "8 min read",
    date: "June 2024",
    accent: "#0A0A0A",
  },
];

export const categories = [
  "All",
  "Cybersecurity & GRC",
  "Corporate Governance",
  "Business Excellence",
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug) ?? null;
}
