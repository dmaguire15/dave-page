import type { AtlasStats } from '@/lib/atlas-stats';

export interface ProjectStat {
  /** Fallback value, used until (or unless) a live value arrives. */
  value: number;
  suffix: string;
  label: string;
  /** 'compact' abbreviates large numbers (1745341 -> "1.7M"). */
  format?: 'plain' | 'compact';
  /** When set, this stat is refreshed from the live Atlas API at runtime. */
  liveKey?: keyof Pick<AtlasStats, 'jobListings' | 'companies' | 'countries'>;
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
  status: "Live" | "In Development" | "Completed" | "Archived";
  statusColor: string;
  accentColor: string;
  liveUrl?: string;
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
    title: "Atlas Job Aggregator",
    shortDescription:
      "A massive job aggregation platform with a Python written backend, a React/Mantine frontend, and Supabase auth, all deployed through Oracle Cloud behind Caddy. 29 dedicated parsers — 23 ATS vendors plus six large in-house career sites — feed a single searchable index. A multi-source company discovery system runs monthly, growing the database with a phased deduplication process to keep the database clean, and a daily job sweeps every company in the database for new listings while retiring the ones that have expired.",
    language: "Python · React · TypeScript",
    status: "Live",
    statusColor: "green",
    accentColor: "green",
    liveUrl: "https://atlasjobfinder.com",
    techTags: [
      { label: "Python", colorClass: "bg-green-600/20 text-green-300" },
      { label: "Flask", colorClass: "bg-green-600/20 text-green-300" },
      { label: "aiohttp", colorClass: "bg-green-600/20 text-green-300" },
      { label: "PostgreSQL", colorClass: "bg-purple-600/20 text-purple-300" },
      { label: "React", colorClass: "bg-blue-600/20 text-blue-300" },
      { label: "TypeScript", colorClass: "bg-blue-600/20 text-blue-300" },
      { label: "Supabase", colorClass: "bg-green-600/20 text-green-300" },
      { label: "Caddy", colorClass: "bg-blue-600/20 text-blue-300" },
    ],
    stats: [
      {
        value: 1_745_341,
        suffix: "",
        label: "Job Listings",
        format: "compact",
        liveKey: "jobListings",
      },
      {
        value: 24_570,
        suffix: "",
        label: "Companies Hiring",
        format: "compact",
        liveKey: "companies",
      },
      { value: 71, suffix: "", label: "Countries", liveKey: "countries" },
    ],
    caseStudy: {
      problem:
        "Job listings live behind dozens of different Applicant Tracking Systems — Workday, Greenhouse, Lever, Ashby, iCIMS, Eightfold, and many more — each with its own URL scheme, data shape, and anti-bot behavior. Searching across them means visiting individual career pages one by one. Atlas pulls the entire surface into a single searchable interface.",
      approach: [
        "Async scraping pipeline. A core asyncio + aiohttp engine fans out across tens of thousands of companies with bounded concurrency, a Playwright fallback for JavaScript-rendered pages, and a per-source parser chain — 29 dedicated parsers covering 23 ATS vendors plus six large in-house career sites (Google, Amazon, Apple, Salesforce, Tesla, IBM), backed by structured-data fallbacks: JSON-LD, Next.js __NEXT_DATA__, embedded SPA JSON, and a generic HTML parser. Workday boilerplate stripping, salary regex extraction, years-of-experience inference, tag extraction, and structured location parsing all run at insert time so the data is queryable immediately.",
        "Multi-source company discovery. A separate discovery subsystem grows the company database by harvesting candidates from Common Crawl, Y Combinator, SEC EDGAR, Wikidata, Hacker News \"Who's Hiring\", Certificate Transparency logs, accelerator portfolios, and People Data Labs — then validating each candidate against the corresponding ATS API before it lands in the database. The pipeline includes intra-batch dedup, name resolution for slugs with missing company names, and compliance pre-flight checks against robots.txt and ToS for every host it touches.",
        "Three-phase deduplication. Listings get deduped first by canonical URL (versioned regex normalization), then by tenant-scoped ATS external ID (so the same Greenhouse posting can't appear twice under locale-prefixed URLs), then by canonical company ID via a company-aliases table (catching the same posting cross-listed under multiple ATS platforms). Removals go to a soft-delete archive for a 30-day recovery window.",
        "Operator tooling and observability. Supabase JWT auth gates a set of operator-only endpoints — manual scrape triggers, an admin dashboard with per-ATS description-quality snapshots, and a regression detector that flags any company whose job count drops below 10% of baseline for follow-up. Scrapes run on a systemd timer, not in-process, so the Flask app boots in under a second even with a multi-million-row table.",
      ],
      challenges: [
        "Anti-bot defenses. Several ATSs (iCIMS via Akamai, Built In and Eightfold via Cloudflare) TLS-fingerprint plain aiohttp clients and return 403/405 regardless of headers. Resolved by moving bot identification out of the User-Agent string into From/X-Atlas-Bot headers and routing fingerprint-sensitive hosts through curl_cffi and Playwright transports.",
        "Description quality drift. Parsers silently degrade over time — a vendor changes their HTML and suddenly the scraper captures the company \"about\" block instead of per-job content. Built daily description-quality snapshots bucketing rows as filled-with-content, marketing-blob, too-short, or empty, plus a sampling tool to audit broken parsers before they pollute the index.",
        "Dedup correctness vs recall. Aggressive dedup collapses real distinct postings; loose dedup floods the UI with duplicates. The three-phase design lets each layer be tuned independently and keeps a reversible audit trail so a bad merge can be rolled back without re-scraping.",
        "Query performance at multi-million-row scale. Computing the filter dropdowns live against the full listings table costs roughly 27 seconds of sequential scans on a cold cache. Solved with a persisted filter-options snapshot rebuilt by the post-scrape hook, plus an in-process cache layer, so the first page render is instant instead of timing out.",
        "ATS misclassification. companies.ats_platform is set at discovery and never refreshed, so when a company migrates ATS vendors the tag silently breaks per-platform backfills. A monthly reclassification job re-tags everything against current parser behavior.",
      ],
      outcome:
        "Live in production at atlasjobfinder.com. The counters above are read from the Atlas production API on page load, so they reflect whatever last night's scrape landed — currently around 1.7 million active listings from roughly 24.5K hiring companies across 71 countries. Scrapes run nightly via systemd timers on an Oracle Cloud VM, the SPA is served from Cloudflare Pages, and PostgreSQL backups ship to Cloudflare R2 on a separate timer. The project demonstrates end-to-end ownership: async pipeline design, large-scale web scraping under realistic anti-bot conditions, compliance-aware discovery, multi-phase data deduplication, query tuning at multi-million-row scale, auth, and full production deployment on commodity infrastructure.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
