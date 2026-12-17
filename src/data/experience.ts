/**
 * Work history for the home page.
 *
 * Bullet text may wrap a number or an outcome in **double asterisks**; the page
 * renders that as emphasis. Keep it to the figures a reader should not miss.
 */
export interface Job {
  title: string;
  company: string;
  /** One line on what the company is, shown under the heading. */
  context?: string;
  dates: string;
  current?: boolean;
  /** Bullets shown by default. */
  bullets: string[];
  /** Bullets behind the "show more" toggle. */
  moreBullets?: string[];
  tags: string[];
}

export const jobs: Job[] = [
  {
    title: "App Developer",
    company: "LAZ Parking",
    context:
      "One of the largest parking operators in the U.S. Internal development team supporting finance, operations, and regional business units.",
    dates: "Aug 2023 – Present",
    current: true,
    bullets: [
      "Built and maintain the daily bank data integration pipelines behind the company's financial close: BAI2 statement files from **9 banking partners** plus **2 lockbox remittance feeds**, retrieved over SFTP, GPG-decrypted by a C# Azure Function, transformed, and delivered to BlackLine's SFTP for account reconciliation. This replaced manual per-bank retrieval and file handling with an automated feed that the finance team depends on daily.",
      "Built a .NET 8 Azure Functions service that posts BlackLine lockbox payments into Zuora and Business Central. It runs about **2,400 customer accounts** as parallel tasks bounded by SemaphoreSlim and Task.WhenAll, keeps each account serial to avoid Zuora lock contention, and uses idempotency keys, retries with backoff and jitter, and a shared resilient HttpClient. A file that needed **30+ minutes** and timed out at Azure's 230-second limit now finishes in **about two minutes**.",
      "Lead architect and developer of a modular enterprise platform (Next.js front end, C#/.NET REST APIs, SQL Server) that consolidated multiple internal systems, including 3+ legacy Angular and .NET applications, into a single solution used by **hundreds of employees** across the business. Designed its n-tier structure and role-based permission model, with sign-in through Microsoft Entra ID (OpenID Connect) and messaging over Azure Service Bus. It replaced duplicated entry and cross-system reconciliation with one authoritative source of data.",
      "Engineered **50+ Azure Data Factory pipelines** automating SFTP ingestion, file transformation, routing into SQL Server databases, hybrid file-plus-API workflows, and scheduled ETL operations, including revenue data feeds that flow into internal financial reporting.",
      "Use SQL Server daily across nearly every project, writing stored procedures and views, designing schemas and indexes, and tuning queries for performance. Built Power BI financial reports over SQL-sourced data to visualize spend, variance, and trend metrics for business stakeholders.",
      "Use Claude Code and Codex to accelerate implementation and catch issues in review. Built an agent on Claude Code, run headless as a GitHub Action, that runs platform tests whenever certain repos are pushed to main and creates GitHub issues from the results.",
    ],
    moreBullets: [
      "Built **3+ C# Azure Function Apps** for encrypted file decryption, API-driven data transmission, and automated background processing on scheduled and event-driven triggers.",
      "Developed full-stack applications in React/TypeScript, Blazor and ASP.NET Core MVC with OAuth authentication, dynamic form-driven data collection, structured SQL storage, and role-based user dashboards.",
      "Developer and operational owner of the company's hotel revenue platform, monitoring daily data flow, investigating discrepancies, and resolving issues affecting revenue reporting for hospitality accounts.",
      "Work directly with business stakeholders across finance, operations, and regional teams to scope requirements, size the work, and prioritize a rotating queue of concurrent projects, translating operational problems into technical designs and demoing working software back to non-technical users.",
      "Write unit tests for .NET projects, deploy applications and Azure Function Apps into Azure environments, and use Azure Application Insights for performance investigations, alert rules and dashboards.",
      "Built a deployable C# WinForms utility that aggregates multi-format files from internal servers into structured PDF packages, replacing a manual assembly process.",
      "Maintained and extended legacy enterprise web applications built with Angular and TypeScript.",
    ],
    tags: [
      "C# / .NET",
      "Azure Functions",
      "Azure Data Factory",
      "SQL Server",
      "Next.js",
      "React",
      "TypeScript",
      "Blazor",
      "Power BI",
      "Claude Code",
    ],
  },
  {
    title: "Software Engineer / IT Manager",
    company: "Ivy Biomedical Systems",
    context:
      "FDA-regulated medical device manufacturer. Sole software and IT resource for the company.",
    dates: "Jun 2022 – Aug 2023",
    bullets: [
      "Sole developer and IT resource in a regulated manufacturing environment. Built production applications from scratch that remain in daily use today, while owning all infrastructure including servers, databases, email, and security tooling.",
      "Independently contained a ransomware attack as the only IT staff on-site, restoring all company data from Datto backups with **zero permanent loss**, then replaced legacy McAfee endpoint protection with CrowdStrike.",
      "Built an ASP.NET/C# application automating end-to-end product labeling: it queried the Macola ERP for each order's required labels, fed the parameters into matching SSRS reports, and auto-routed every label to the correct printer (of 8–10) by dimension.",
      "Reproduced **50+ label types** as parameterized SSRS reports backed by SQL datasets, replacing a fully manual workflow and enforcing consistent formatting across departments.",
      "Digitized a paper-based Engineering Change Order (ECO) process into a C#/SQL web application, gathering requirements from the engineering and quality users themselves and giving them structured input, editing, history, and reporting in place of physical filing.",
      "Executed a zero-downtime, company-wide email migration from Intermedia to Microsoft 365.",
    ],
    tags: [
      "C#",
      "ASP.NET",
      "SSRS",
      "SQL",
      "Macola ERP",
      "Incident Response",
      "CrowdStrike",
      "Microsoft 365",
      "IT Infrastructure",
    ],
  },
];

/** Internships and a student job, collapsed by default on the page. */
export const earlierJobs: Job[] = [
  {
    title: "Enterprise Support Intern",
    company: "CyberArk",
    dates: "Jul 2021 – Jan 2022",
    bullets: [
      "Assisted in large-scale support case close and account reconciliation project.",
      "Provided Tier 1 enterprise support for clients using CyberArk Privileged Access Manager, assisting with account onboarding, password rotation, and vault connectivity issues.",
      "Gained hands-on experience with enterprise identity security concepts such as privileged access management, credential rotation, and session monitoring.",
    ],
    tags: ["Enterprise Support", "Cybersecurity"],
  },
  {
    title: "IT Intern",
    company: "Vineyard Vines",
    dates: "Jan 2020 – May 2020",
    bullets: [
      "Provided Tier 1 IT support to corporate and retail employees, resolving hardware, software, and network-related issues.",
      "Assisted in diagnosing and troubleshooting issues with desktop computers, laptops, printers, and mobile devices.",
      "Helped set up and configure user accounts, devices, and software for new hires and internal transfers.",
    ],
    tags: ["IT Support", "Hardware Troubleshooting"],
  },
  {
    title: "Audio Visual Technician",
    company: "Sacred Heart University",
    dates: "Jan 2019 – May 2021",
    bullets: [
      "Monitored and repaired audio, video, control systems, and video conferencing equipment in classrooms and conference rooms across campus.",
      "Conducted routine maintenance, repairs, and inventory checks on A/V equipment to ensure reliability.",
      "Adhered to safety protocols while installing projectors, displays, and speakers.",
      "Implemented efficient cable management to maintain organized and hazard-free setups.",
    ],
    tags: ["System Maintenance", "Equipment Repair", "Cable Management"],
  },
];

export const skillGroups: Array<{ label: string; items: string[] }> = [
  {
    label: "Languages & Frameworks",
    items: [
      "C#",
      ".NET / ASP.NET",
      "T-SQL",
      "TypeScript",
      "JavaScript",
      "Python",
      "React",
      "Next.js",
      "Blazor",
      "Angular",
      "Flask",
    ],
  },
  {
    label: "Data & Reporting",
    items: [
      "SQL Server",
      "PostgreSQL",
      "Azure Data Factory",
      "ETL pipeline design",
      "Stored procedures & query tuning",
      "SSRS",
      "Power BI",
    ],
  },
  {
    label: "Cloud & Integration",
    items: [
      "Azure Function Apps",
      "Azure Blob Storage",
      "Azure App Service",
      "Azure Service Bus",
      "Application Insights",
      "Entra ID / OAuth / OIDC",
      "REST APIs",
      "SFTP + GPG file transfer",
    ],
  },
  {
    label: "Tools & Practices",
    items: [
      "Claude Code",
      "Codex",
      "Claude API",
      "Git",
      "GitHub Actions",
      "Azure DevOps",
      "Unit testing",
      "Jira & Confluence",
      "Agile/Scrum",
    ],
  },
];

export const education = {
  school: "Sacred Heart University",
  degree: "B.S. Computer Science & Cybersecurity, Minor in Mathematics",
  detail: "Fairfield, CT · Class of 2022",
};
