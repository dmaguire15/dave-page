import Image from "next/image";
import { ArrowRight, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { JobCard } from "@/components/experience/job-card";
import { ProjectCard } from "@/components/projects/project-card";
import { TagList } from "@/components/ui/bullet-list";
import { buttonVariants } from "@/components/ui/button";
import { Expandable } from "@/components/ui/expandable";
import { earlierJobs, education, jobs, skillGroups } from "@/data/experience";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { fetchAtlasStats, formatCompact } from "@/lib/atlas-stats";

const sectionClass = "mx-auto max-w-4xl px-4 py-10 md:py-14";
const headingClass = "mb-6 text-2xl font-semibold text-white md:text-3xl";
const cardClass = "rounded-xl border border-slate-800 bg-slate-900/70 p-6 md:p-8";
const textLinkClass =
  "inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-slate-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400";

export default async function HomePage() {
  const atlas = await fetchAtlasStats();
  const flagship = projects[0];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: "Software Engineer",
    sameAs: [site.github, site.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    knowsAbout: ["C#", ".NET", "Azure", "SQL Server", "Python", "PostgreSQL", "React"],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* Hero */}
      <section
        id="top"
        className="border-b border-slate-800 bg-gradient-to-b from-indigo-950/70 to-slate-950"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-4 pb-12 pt-28 text-center md:flex-row md:items-start md:gap-10 md:pb-16 md:pt-32 md:text-left">
          <Image
            src="/profile.jpg"
            alt="Portrait of David Maguire"
            width={160}
            height={160}
            priority
            className="h-32 w-32 shrink-0 rounded-full border-2 border-slate-700 md:h-40 md:w-40"
          />
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              {site.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-200 md:text-xl">
              Full-stack software engineer. I build applications, data pipelines,
              and integrations in C#/.NET, Azure, and SQL Server, and I run my own
              product on Python and PostgreSQL.
            </p>
            <ul className="mt-5 space-y-1.5 text-sm text-slate-300 md:text-base">
              <li>4+ years of professional experience</li>
              <li>
                Built and run{" "}
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
                >
                  {flagship.title}
                </a>
                , with {formatCompact(atlas.jobListings)} live job listings from{" "}
                {formatCompact(atlas.companies)} companies
              </li>
              <li>Open to backend and full-stack roles, and to relocation</li>
            </ul>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a
                href={site.resumePath}
                download={site.resumeFileName}
                className={buttonVariants({ variant: "default" })}
              >
                Download resume
              </a>
              <a href="#projects" className={buttonVariants({ variant: "outline" })}>
                See my work
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className={textLinkClass}
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={textLinkClass}
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </a>
              <a href={`mailto:${site.email}`} className={textLinkClass}>
                <Mail aria-hidden="true" className="h-4 w-4" />
                Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={sectionClass}>
        <h2 className={headingClass}>About</h2>
        <div className="space-y-4 text-base leading-relaxed text-slate-300 md:text-lg">
          <p>
            At LAZ Parking I built and maintain the daily pipelines that carry files
            from 11 external partners into downstream systems, lead the architecture
            of a modular enterprise platform used by hundreds of employees, and have
            engineered 50+ Azure Data Factory pipelines moving revenue and
            operational data into reporting.
          </p>
          <p>
            On my own time I build and run Atlas Openings, a live product that reads
            about two million job postings straight from employers&apos; own career
            pages. It is where I work in Python and PostgreSQL, and where I build
            with the Claude API and Claude Code every day.
          </p>
          <p>
            I&apos;m actively seeking backend or full-stack roles and am open to
            relocation.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className={sectionClass}>
        <h2 className={headingClass}>Projects</h2>
        <div className="space-y-8">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className={sectionClass}>
        <h2 className={headingClass}>Professional Experience</h2>
        <div className="space-y-8">
          {jobs.map((job) => (
            <JobCard key={job.company} job={job} />
          ))}
          <Expandable
            id="earlier-roles"
            variant="block"
            showLabel={`Show ${earlierJobs.length} earlier roles`}
            hideLabel="Hide earlier roles"
          >
            <div className="space-y-8 pb-8">
              {earlierJobs.map((job) => (
                <JobCard key={job.company} job={job} />
              ))}
            </div>
          </Expandable>
        </div>
      </section>

      {/* Skills and education */}
      <section id="skills" className={sectionClass}>
        <h2 className={headingClass}>Technical Skills</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.label} className={cardClass}>
              <h3 className="mb-4 text-base font-semibold text-white md:text-lg">
                {group.label}
              </h3>
              <TagList tags={group.items} />
            </div>
          ))}
        </div>

        <h2 className={`${headingClass} mt-12`}>Education</h2>
        <div className={cardClass}>
          <h3 className="text-lg font-bold text-white md:text-xl">
            {education.school}
          </h3>
          <p className="mt-1 text-slate-300">{education.degree}</p>
          <p className="mt-1 text-sm text-slate-400">{education.detail}</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={sectionClass}>
        <div className={`${cardClass} text-center`}>
          <h2 className="text-2xl font-semibold text-white md:text-3xl">Contact</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            I&apos;m open to backend and full-stack roles. Email is the fastest way
            to reach me.
          </p>
          <p className="mt-3">
            <a
              href={`mailto:${site.email}`}
              className="text-lg font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
            >
              {site.email}
            </a>
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              <Linkedin aria-hidden="true" className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              <Github aria-hidden="true" className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className={buttonVariants({ variant: "outline" })}
            >
              Download resume
            </a>
            <a
              href={flagship.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              {flagship.title}
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
