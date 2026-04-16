export interface ProjectStat {
  value: number;
  suffix: string;
  label: string;
}

export interface ProjectCaseStudy {
  problem: string;
  approach: string[];
  challenges: string[];
  outcome: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  language: string;
  status: "In Development" | "Completed" | "Archived";
  statusColor: string;
  accentColor: string;
  techTags: Array<{
    label: string;
    colorClass: string;
  }>;
  stats: ProjectStat[];
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    slug: "job-aggregator",
    title: "Job Aggregator Application",
    shortDescription:
      "An async Python pipeline that scrapes, normalizes, and serves 700K+ job listings from 18 ATS platforms with a React/TypeScript frontend.",
    language: "Python",
    status: "In Development",
    statusColor: "yellow",
    accentColor: "green",
    techTags: [
      { label: "Python", colorClass: "bg-green-600/20 text-green-300" },
      { label: "React", colorClass: "bg-blue-600/20 text-blue-300" },
      { label: "TypeScript", colorClass: "bg-blue-600/20 text-blue-300" },
      { label: "Express.js", colorClass: "bg-blue-600/20 text-blue-300" },
      { label: "PostgreSQL", colorClass: "bg-purple-600/20 text-purple-300" },
      { label: "aiohttp", colorClass: "bg-green-600/20 text-green-300" },
    ],
    stats: [
      { value: 700, suffix: "K+", label: "Job Listings" },
      { value: 4700, suffix: "+", label: "Companies" },
      { value: 18, suffix: "", label: "ATS Platforms" },
      { value: 48, suffix: "-60%", label: "Salary Coverage" },
    ],
    caseStudy: {
      problem:
        "Job seekers face a fragmented landscape when searching for opportunities. Listings are spread across dozens of Applicant Tracking Systems — Workday, Greenhouse, Lever, and many more — each with its own interface and data format. There's no single place to search across all of them, and manually checking company career pages is tedious and time-consuming. Salary information is often buried or missing entirely, making it hard to evaluate opportunities efficiently.",
      approach: [
        "Built an async Python pipeline using aiohttp that scrapes and normalizes job listings from 18 different ATS platforms. The pipeline handles rate limiting, pagination, and per-job detail fetching to collect comprehensive listing data without overwhelming target servers.",
        "Created an automated company discovery system that queries Wikidata and the Y Combinator API to find companies, then scans over 50K company websites for ATS career page links using regex pattern matching. This grew the company database from an initial 1,000 companies to over 4,700.",
        "Designed salary extraction and location parsing modules that pull structured data from unstructured job descriptions using pattern matching and heuristics, achieving 48-60% salary coverage across major platforms.",
        "Built a React/TypeScript frontend with an Express.js API layer for searching and filtering results, backed by PostgreSQL with deduplication logic to prevent duplicate listings from appearing.",
      ],
      challenges: [
        "Rate limiting across 18 different ATS platforms, each with different thresholds and behaviors — required implementing per-domain rate limiters with adaptive backoff strategies.",
        "Extracting structured salary data from free-text job descriptions that use wildly inconsistent formats ($80k-$100k, $80,000 to $100,000, 80-100K USD, etc.) — built a regex-based parser with fallback heuristics.",
        "Deduplicating listings that appear on multiple platforms or get reposted — implemented fuzzy matching on title, company, and location to identify duplicates while avoiding false positives.",
        "Scaling the company discovery pipeline to scan 50K+ websites efficiently without getting blocked — used rotating user agents, request throttling, and connection pooling.",
      ],
      outcome:
        "The system now aggregates over 700K job listings from 4,700+ companies across 18 ATS platforms into a single searchable interface. The salary extraction module provides compensation data for 48-60% of listings — information that would otherwise require clicking into each individual posting. The project demonstrates async pipeline design, large-scale web scraping, data normalization, and full-stack development from database to UI.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
