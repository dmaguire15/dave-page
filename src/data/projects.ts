import type { AtlasStats } from '@/lib/atlas-stats';

export interface ProjectStat {
  /** Fallback value, used until (or unless) a live value arrives. */
  value: number;
  suffix: string;
  label: string;
  /** 'compact' abbreviates large numbers (2069740 -> "2.0M"). */
  format?: 'plain' | 'compact';
  /** When set, this stat is refreshed from the live Atlas API at runtime. */
  liveKey?: keyof Pick<AtlasStats, 'jobListings' | 'companies' | 'hiringSystems'>;
}

/** A titled paragraph of the case study. */
export interface CaseStudyItem {
  title: string;
  body: string;
}

export interface ProjectCaseStudy {
  problem: string;
  /** The stages data moves through, in order, for the diagram strip. */
  pipeline: string[];
  approach: CaseStudyItem[];
  challenges: CaseStudyItem[];
  outcome: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Two sentences for the home page card and for search and link previews. */
  summary: string;
  /** The fuller paragraph at the top of the case study. */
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
    // The slug predates the rename from "Atlas Job Aggregator"; it stays so the
    // existing /projects/job-aggregator URL keeps working.
    slug: "job-aggregator",
    title: "Atlas Openings",
    summary:
      "A hiring-data product I built and run solo. Atlas reads job postings straight from employers' own career pages and applicant tracking systems, keeps about two million listings current with a nightly scrape, and turns them into a job search and company-level hiring data.",
    shortDescription:
      "A hiring-data product I built and run solo. Atlas reads job postings straight from employers' own career pages and applicant tracking systems, including Workday, Greenhouse and Lever, and keeps about two million listings current with a nightly scrape. On top of that it offers a free job search, company pages that show who is hiring and how fast, company news, alerts, and paid plans for job seekers and businesses. The backend is Python and Flask on PostgreSQL, behind Caddy on an Oracle Cloud VM. The front end is React with server-rendered pages on Cloudflare Pages, with Supabase auth and Stripe billing.",
    language: "Python · React · PostgreSQL",
    status: "Live",
    statusColor: "green",
    accentColor: "green",
    liveUrl: "https://atlasopenings.com",
    techTags: [
      { label: "Python", colorClass: "bg-green-600/20 text-green-300" },
      { label: "Flask", colorClass: "bg-green-600/20 text-green-300" },
      { label: "aiohttp", colorClass: "bg-green-600/20 text-green-300" },
      { label: "Playwright", colorClass: "bg-green-600/20 text-green-300" },
      { label: "PostgreSQL", colorClass: "bg-purple-600/20 text-purple-300" },
      { label: "React", colorClass: "bg-blue-600/20 text-blue-300" },
      { label: "Cloudflare Pages", colorClass: "bg-blue-600/20 text-blue-300" },
      { label: "Supabase", colorClass: "bg-green-600/20 text-green-300" },
      { label: "Stripe", colorClass: "bg-purple-600/20 text-purple-300" },
      { label: "Claude API", colorClass: "bg-orange-600/20 text-orange-300" },
      { label: "Caddy", colorClass: "bg-blue-600/20 text-blue-300" },
    ],
    stats: [
      {
        value: 2_069_740,
        suffix: "",
        label: "Job Listings",
        format: "compact",
        liveKey: "jobListings",
      },
      {
        value: 35_028,
        suffix: "",
        label: "Companies Hiring",
        format: "compact",
        liveKey: "companies",
      },
      {
        value: 30,
        suffix: "",
        label: "Hiring Systems",
        liveKey: "hiringSystems",
      },
    ],
    caseStudy: {
      problem:
        "Most job sites copy each other. The original posting lives on the employer's own careers page, behind one of dozens of applicant tracking systems such as Workday, Oracle, Greenhouse, SmartRecruiters, Lever, Ashby and iCIMS, each with its own URL scheme and data shape. Reading postings at the source is the only way to say with evidence that a job is really open, how long it has been open, and whether a company is hiring faster or slower than last month. Atlas reads them there, then builds a job search and company-level hiring data on top.",
      pipeline: [
        "Employer career pages and hiring systems",
        "Async scraper (aiohttp, Playwright)",
        "PostgreSQL and the lifecycle observer",
        "Read models and search indexes",
        "Flask API",
        "React app and server-rendered pages",
      ],
      approach: [
        {
          title: "Async scraping pipeline",
          body:
            "A core asyncio and aiohttp engine fans out across tens of thousands of company boards with bounded concurrency and per-platform pacing. A parser chain gives each hiring system its own dedicated parser, backed by structured-data fallbacks (JSON-LD, Next.js __NEXT_DATA__, embedded SPA JSON, and a generic HTML parser), with headless Chromium through Playwright for pages that only render in a browser. Salary extraction, years-of-experience inference, tags, education, certification and clearance requirements, and structured location parsing all run at insert time, so the data is queryable immediately.",
        },
        {
          title: "A crawler that identifies itself",
          body:
            "Every request carries headers naming the crawler and a contact address, robots.txt is checked for every host as defined in RFC 9309, and published opt-outs and employer removal requests are honoured. When a site answers 401, 403, 405 or 429, that is recorded as a refusal and never retried another way. There is no TLS fingerprint impersonation and no stealth tooling, and a test in CI fails the build if a library of that kind is ever imported.",
        },
        {
          title: "Freshness and lifecycle",
          body:
            "A job is shown as current only if it was found on the employer's own site in the last 14 days. A lifecycle observer that runs independently of the scraper tracks when each posting opens, goes missing and closes. A closure needs two missing observations and is never derived from a failed or partial scrape, and a guard stops a mass closure. That history is what feeds days open, company hiring trends and an evidence-based ghost-job risk level.",
        },
        {
          title: "Company discovery and identity",
          body:
            "A separate discovery subsystem grows the company list from public sources such as SEC EDGAR, Y Combinator, Common Crawl, Hacker News \"Who's Hiring\" and accelerator portfolios, and validates each candidate against the hiring system before it lands in the database. Listings are deduplicated in three phases, by canonical URL, then by tenant-scoped ATS external ID, then by canonical company through an aliases table, and removals go to a soft-delete archive. Above the boards sits an employer layer that resolves names, owners and hiring systems, using SEC filings, Wikidata, private-equity portfolio pages and Form 5500 filings.",
        },
        {
          title: "LLM features gated by evaluation",
          body:
            "A job-title classifier maps 763K distinct titles onto O*NET-SOC codes and a category tree. It runs a free lexical O*NET match first, then Claude Haiku through the Message Batches API with structured JSON output, a cached prompt prefix, a budget cap, and a confidence gate that stores low-confidence answers as unclassified. I built a 600-title hand-labelled gold set, iterated the prompt on the dev half only, and scored the frozen configuration once on the test half at 92.8% category accuracy. The full run was 7,627 batch requests with 0 failures for $8.56 against a $10 cap. A second feature scores a posting against a user's resume with structured outputs, prompt caching, prompt-injection hardening, a per-user quota and a daily dollar budget. A web-search agent that proposes employer websites has every proposal verified in code, and scored 146 of 148 correct on a hand-labelled pilot.",
        },
        {
          title: "Search and read models",
          body:
            "Search runs on PostgreSQL full-text and trigram indexes. Counts, facets, company cards and the market statistics are precomputed into read models that refresh after each scrape, so none of them is aggregated from the multi-million-row listings table at request time. During the rebuild an unfiltered search went from about 10 seconds to about 0.1, and the filter payload from 11 MB to 82 KB.",
        },
        {
          title: "A product, not only a pipeline",
          body:
            "The public site has a job search, company pages with open roles, hiring trend and momentum, hubs by hiring system and by owner, and company news collected from SEC EDGAR and companies' own newsrooms by a separate crawler. Signed-in users get saved jobs, saved searches, watchlists and email alerts. Paid plans for job seekers and for businesses add instant alerts, ghost-job risk, AI fit summaries, full company lists, CSV export and an API. Stripe Checkout handles billing, and feature access is decided by entitlements, so a plan can change without a deploy.",
        },
        {
          title: "Operations",
          body:
            "Everything scheduled runs as systemd timers on the VM, not in the web process: the nightly scrape, discovery, lifecycle, alerts, news, backups and health checks. A health gate pages on data-integrity failures, per-platform circuit breakers trip when a source starts refusing requests, and uptime probes watch the public site. GitHub Actions runs the Python, client and server-rendered page test suites on every push, more than 2,700 Python tests among them.",
        },
      ],
      challenges: [
        {
          title: "Compliance over coverage",
          body:
            "Several platforms sit behind bot protection that refuses automated readers. I decided Atlas always obeys robots.txt and opt-outs and never tries to get past a bot defence, which cost coverage, including roughly two thousand boards on one platform. The rule is written down on the site's public data-sources page and enforced by tests, so it cannot quietly erode.",
        },
        {
          title: "High yield, wrong answers",
          body:
            "A company-name extractor once reported 200 of 200 successes while about one in five values was \"Internet Explorer\". I now treat a perfect success rate as a warning sign and gate data-quality work on independent labels. Measured that way, company misattribution was 23.9% against each board's own declared name, and a standing probe of whether people can find employers they know went from 19% to 53%.",
        },
        {
          title: "Silent data loss",
          body:
            "A pagination bug once truncated results without an error and removed about 230K rows. The fix was a shrink guard that blocks any run that would delete an abnormal share of rows, plus the rule that a missing posting is never closed on the strength of one scrape.",
        },
        {
          title: "Description quality drift",
          body:
            "Parsers degrade silently. A vendor changes their HTML and the scraper starts capturing the company \"about\" block instead of per-job content. Daily description-quality snapshots bucket rows as filled-with-content, marketing-blob, too-short, or empty, and a sampling tool audits broken parsers before they pollute the index.",
        },
        {
          title: "Dedup correctness versus recall",
          body:
            "Aggressive dedup collapses real distinct postings, and loose dedup floods the UI with duplicates. The three-phase design lets each layer be tuned independently and keeps a reversible audit trail, so a bad merge can be rolled back without re-scraping.",
        },
        {
          title: "Query performance at multi-million-row scale",
          body:
            "Computing filter dropdowns and counts live against the full listings table meant sequential scans that took many seconds on a cold cache. Persisted snapshots rebuilt by the post-scrape hook, trigram and partial indexes, and exact facets brought filtered searches back under a second.",
        },
      ],
      outcome:
        "Live in production at atlasopenings.com. The counters above are read from Atlas's public API and refreshed hourly, so they reflect whatever last night's scrape landed, currently around 2 million listings from about 35,000 hiring companies across 30 hiring systems. Scrapes run nightly via systemd timers on an Oracle Cloud VM, the React app and the server-rendered pages are served from Cloudflare Pages, and PostgreSQL backups ship to Cloudflare R2 on a separate timer. I built and operate all of it solo, using Claude Code daily, including multi-agent workflows, to scope, build, debug and test across the stack. The project covers async pipeline design, large-scale web scraping done within the rules sites set, data-quality measurement against independent labels, LLM features with evaluation and cost controls, query tuning at multi-million-row scale, auth, billing, and full production deployment on commodity infrastructure.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
