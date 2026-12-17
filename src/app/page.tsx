'use client'; 
import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Brain, BrainCircuit, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";


export default function HomePage() {
  const [showAllExperience, setShowAllExperience] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-t from-purple-900 via-indigo-800 to-black text-white">
      {/* Main Section */}
      <section id="hero" className="flex flex-col items-center justify-center text-center py-8 px-4 space-y-4 md:py-10 md:space-y-6">
        {/* Profile Photo */}
        <img
          src="/davepic.png"
          alt="David Maguire"
          className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg"
        />
        {/* Name and Titles */}
        <div>
          <h1 className="text-3xl md:text-6xl font-bold">David Maguire</h1>
          <p className="text-base md:text-2xl mt-2 leading-relaxed">
            Software Engineer | Backend Developer | Full Stack Developer
          </p>
        </div>
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:space-x-4 mt-4">
          <a href="/api/resume" download="David_Maguire_Resume.pdf">
            <Button variant="outline">Download Resume</Button>
          </a>
          <a href="https://github.com/dmaguire15" target="_blank" rel="noopener noreferrer">
            <Button variant="outline">GitHub</Button>
          </a>
        </div>
      </section>


    <section id="about" className="max-w-6xl mx-auto py-8 px-4 md:py-12 scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-12 text-center">About Me</h2>
      
      <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main About Content */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="space-y-3 md:space-y-4 text-gray-300 leading-relaxed">
              <p className="text-base md:text-lg">
                I&apos;m a full-stack software engineer with 4+ years building applications,
                data pipelines, and integrations across C#/.NET, Python, and TypeScript,
                mostly on Azure and SQL Server.
              </p>

              <p className="text-base md:text-lg">
                At LAZ Parking I built and maintain the daily pipelines that carry files from
                11 external partners into downstream systems, lead the architecture of a modular
                enterprise platform used by hundreds of employees, and have engineered 50+
                Azure Data Factory pipelines moving revenue and operational data into reporting.
              </p>

              <p className="text-base md:text-lg">
                On my own time I build and run Atlas Openings, a live product that reads about
                two million job postings straight from employers&apos; own career pages. It is
                where I work in Python and PostgreSQL, and where I build with the Claude API
                and Claude Code every day.
              </p>

              <p className="text-base md:text-lg">
                I&apos;m actively seeking backend or full-stack roles and am open to relocation.
              </p>
            </div>
          </div> 
        </div>

        {/* Side panels */}
        <div className="space-y-6 md:space-y-8">
          {/* Experience */}
          <div className="bg-gray-800/50 rounded-xl p-2 backdrop-blur-sm border border-gray-700/50 hover:border-green-500/50 transition-all duration-300">
            <h3 className="text-lg md:text-xl font-bold text-green-300 mb-2 text-center">Experience</h3>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400">4+</div>
            </div>
          </div>

          {/* Languages */}
          <div className="bg-gray-800/50 rounded-xl p-4 md:p-6 backdrop-blur-sm border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
            <h3 className="text-lg md:text-xl font-bold text-blue-300 mb-4 text-center">Languages / Frameworks</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2 md:flex md:flex-wrap md:gap-4 md:justify-center">
                <span title="React" className="devicon-react-original text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
                <span title="C#" className="devicon-csharp-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
                <span title="JavaScript" className="devicon-javascript-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
                <span title="SQL" className="devicon-azuresqldatabase-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
                <span title="AngularJS" className="devicon-angularjs-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
                <span title="Node.js" className="devicon-nodejs-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Experience */}
    <section id="experience" className="max-w-6xl mx-auto py-4 px-4 scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-12 text-center">Professional Experience</h2>
      
      <div className="relative">
        {/* Experience Cards */}
        <div className="space-y-8 md:space-y-12">
          
          {/* LAZ Parking */}
          <div className="relative">
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-blue-300 mb-1">App Developer</h3>
                  <h4 className="text-lg md:text-xl text-gray-300 mb-2">LAZ Parking</h4>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2">
                  <span className="bg-green-600/20 text-green-300 px-3 py-1 rounded-full text-sm font-medium mb-2 sm:mb-0">Current</span>
                  <span className="text-gray-400 text-sm">Aug 2023 – Present</span>
                </div>
              </div>
              
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built and maintain the daily bank data integration pipelines behind the company&apos;s financial close: BAI2 statement files from <span className="text-blue-300 font-medium">9 banking partners</span> plus <span className="text-blue-300 font-medium">2 lockbox remittance feeds</span>, retrieved over SFTP, GPG-decrypted by a <span className="text-purple-300 font-medium">C# Azure Function</span>, transformed, and delivered to BlackLine&apos;s SFTP for account reconciliation. This replaced manual per-bank retrieval and file handling with an automated feed that the finance team depends on daily.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built a <span className="text-purple-300 font-medium">.NET 8 Azure Functions</span> service that posts BlackLine lockbox payments into Zuora and Business Central. It runs about <span className="text-blue-300 font-medium">2,400 customer accounts</span> as parallel tasks bounded by SemaphoreSlim and Task.WhenAll, keeps each account serial to avoid Zuora lock contention, and uses idempotency keys, retries with backoff and jitter, and a shared resilient HttpClient. A file that needed 30+ minutes and timed out at Azure&apos;s 230-second limit now finishes in <span className="text-blue-300 font-medium">about two minutes</span>.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Lead architect and developer of a modular enterprise platform (<span className="text-blue-300 font-medium">Next.js</span> front end, <span className="text-purple-300 font-medium">C#/.NET</span> REST APIs, SQL Server) that consolidated multiple internal systems, including 3+ legacy Angular and .NET applications, into a single solution used by <span className="text-blue-300 font-medium">hundreds of employees</span> across the business. Designed its n-tier structure and role-based permission model, with sign-in through Microsoft Entra ID (OpenID Connect) and messaging over Azure Service Bus. It replaced duplicated entry and cross-system reconciliation with one authoritative source of data.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Engineered <span className="text-blue-300 font-medium">50+ Azure Data Factory</span> pipelines automating SFTP ingestion, file transformation, routing into SQL Server databases, hybrid file-plus-API workflows, and scheduled ETL operations, including revenue data feeds that flow into internal financial reporting.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built <span className="text-purple-300 font-medium">3+ C# Azure Function Apps</span> for encrypted file decryption, API-driven data transmission, and automated background processing on scheduled and event-driven triggers.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Developed full-stack applications in <span className="text-blue-300 font-medium">React/TypeScript</span>, <span className="text-purple-300 font-medium">Blazor</span> and <span className="text-purple-300 font-medium">ASP.NET Core MVC</span> with OAuth authentication, dynamic form-driven data collection, structured SQL storage, and role-based user dashboards.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Developer and operational owner of the company&apos;s <span className="text-blue-300 font-medium">hotel revenue platform</span>, monitoring daily data flow, investigating discrepancies, and resolving issues affecting revenue reporting for hospitality accounts.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Use <span className="text-blue-300 font-medium">SQL Server</span> daily across nearly every project, writing stored procedures and views, designing schemas and indexes, and tuning queries for performance. Built <span className="text-blue-300 font-medium">Power BI</span> financial reports over SQL-sourced data to visualize spend, variance, and trend metrics for business stakeholders.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Work directly with business stakeholders across finance, operations, and regional teams to scope requirements, size the work, and prioritize a rotating queue of concurrent projects, translating operational problems into technical designs and demoing working software back to non-technical users.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Use <span className="text-orange-300 font-medium">Claude Code and Codex</span> to accelerate implementation and catch issues in review. Built an agent on Claude Code, run headless as a GitHub Action, that runs platform tests whenever certain repos are pushed to main and creates GitHub issues from the results.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Write unit tests for .NET projects, deploy applications and Azure Function Apps into Azure environments, and use <span className="text-green-300 font-medium">Azure Application Insights</span> for performance investigations, alert rules and dashboards.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built a deployable <span className="text-purple-300 font-medium">C# WinForms</span> utility that aggregates multi-format files from internal servers into structured PDF packages, replacing a manual assembly process.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Maintained and extended legacy enterprise web applications built with <span className="text-purple-300 font-medium">Angular and TypeScript</span>.</p>
                </div>
              </div>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">C# / .NET</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Azure Functions</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Azure Data Factory</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">SQL Server</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Next.js</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">React</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">TypeScript</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Blazor</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Angular</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Power BI</span>
                <span className="bg-orange-600/20 text-orange-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Claude Code</span>
              </div>
            </div>
          </div>

          {/* Ivy Biomedical Systems */}
          <div className="relative">
            
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-purple-300 mb-1">Software Engineer / IT Manager</h3>
                  <h4 className="text-lg md:text-xl text-gray-300 mb-2">Ivy Biomedical Systems</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-400 text-sm">June 2022 – Aug 2023</span>
                </div>
              </div>
              
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base"><span className="text-green-300 font-medium">Sole developer and IT resource</span> at an FDA-regulated medical device manufacturer. Built production applications from scratch that remain in daily use today, while owning all infrastructure including servers, databases, email, and security tooling.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Independently <span className="text-red-300 font-medium">contained a ransomware attack</span> as the only IT staff on-site, restoring all company data from <span className="text-green-300 font-medium">Datto</span> backups with zero permanent loss, then replaced legacy McAfee endpoint protection with <span className="text-red-300 font-medium">CrowdStrike</span>.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built an <span className="text-purple-300 font-medium">ASP.NET/C#</span> application automating end-to-end product labeling: it queried the <span className="text-blue-300 font-medium">Macola ERP</span> for each order&apos;s required labels, fed the parameters into matching SSRS reports, and auto-routed every label to the correct printer (of 8–10) by dimension.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Reproduced <span className="text-blue-300 font-medium">50+ label types</span> as parameterized SSRS reports backed by SQL datasets, replacing a fully manual workflow and enforcing consistent formatting across departments.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Digitized a paper-based <span className="text-blue-300 font-medium">Engineering Change Order (ECO)</span> process into a C#/SQL web application, gathering requirements from the engineering and quality users themselves and giving them structured input, editing, history, and reporting in place of physical filing.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Executed a zero-downtime, company-wide email migration from <span className="text-green-300 font-medium">Intermedia to Microsoft 365</span>.</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">C#</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">ASP.NET</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">SSRS</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">SQL</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Macola ERP</span>
                <span className="bg-red-600/20 text-red-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Incident Response</span>
                <span className="bg-red-600/20 text-red-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">CrowdStrike</span>
                <span className="bg-green-600/20 text-green-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Microsoft 365</span>
                <span className="bg-green-600/20 text-green-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">IT Infrastructure</span>
              </div>
            </div>
          </div>

          {/* Expandable Additional Experience */}
          <div className={`transition-all duration-500 ease-in-out ${
            showAllExperience 
              ? 'max-h-none opacity-100' 
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="space-y-8 md:space-y-12">
              
              {/* CyberArk */}
              <div className="relative">

                <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-blue-200 mb-1">Enterprise Support Intern</h3>
                      <h4 className="text-lg md:text-xl text-gray-300 mb-2">CyberArk</h4>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">July 2021 – Jan 2022</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-gray-300">
                    <div className="flex items-start space-x-3">
                      <span className="text-blue-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Assisted in large-scale <span className="text-green-300 font-medium">support case close and account reconciliation</span> project.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-blue-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Provided Tier 1 <span className="text-green-300 font-medium">enterprise support</span> for clients using CyberArk Privileged Access Manager, assisting with account onboarding, password rotation, and vault connectivity issues.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-blue-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Gained hands-on experience with <span className="text-red-300 font-medium">enterprise identity security concepts</span> such as privileged access management, credential rotation, and session monitoring.
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                    <span className="bg-green-600/20 text-green-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Enterprise Support</span>
                    <span className="bg-red-600/20 text-red-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Cybersecurity</span>
                  </div>
                </div>
              </div>

              {/* Vineyard Vines */}
              <div className="relative">
                
                <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-pink-500/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-pink-300 mb-1">IT Intern</h3>
                      <h4 className="text-lg md:text-xl text-gray-300 mb-2">Vineyard Vines</h4>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">Jan 2020 – May 2020</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-gray-300">
                    <div className="flex items-start space-x-3">
                      <span className="text-pink-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Provided Tier 1 <span className="text-green-300 font-medium">IT support</span> to corporate and retail employees, resolving hardware, software, and network-related issues.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-pink-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Assisted in <span className="text-red-300 font-medium">diagnosing and troubleshooting</span> issues with desktop computers, laptops, printers, and mobile devices.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-pink-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Helped <span className="text-green-300 font-medium">set up and configure</span> user accounts, devices, and software for new hires and internal transfers.
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                    <span className="bg-green-600/20 text-green-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">IT Support</span>
                    <span className="bg-red-600/20 text-red-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Hardware Troubleshooting</span>
                  </div>
                </div>
              </div>

              {/* Sacred Heart University */}
              <div className="relative">
                
                <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-red-500/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-red-300 mb-1">Audio Visual Technician</h3>
                      <h4 className="text-lg md:text-xl text-gray-300 mb-2">Sacred Heart University</h4>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-sm">Jan 2019 – May 2021</span>
                    </div>
                  </div>
                  <div className="space-y-3 text-gray-300">
                    <div className="flex items-start space-x-3">
                      <span className="text-red-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        <span className="text-red-300 font-medium">Monitored and repaired</span> audio, video, control systems, and video conferencing equipment in classrooms and conference rooms across campus.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-red-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Conducted <span className="text-green-300 font-medium">routine maintenance, repairs, and inventory checks</span> on A/V equipment to ensure reliability.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-red-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Adhered to <span className="text-red-300 font-medium">safety protocols</span> while installing projectors, displays, and speakers.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-red-400 mt-1">▸</span>
                      <p className="text-sm md:text-base">
                        Implemented efficient <span className="text-red-300 font-medium">cable management</span> to maintain organized and hazard-free setups.
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                    <span className="bg-green-600/20 text-green-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">System Maintenance</span>
                    <span className="bg-red-600/20 text-red-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Equipment Repair</span>
                    <span className="bg-red-600/20 text-red-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Cable Management</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Show More/Less Button */}
          <div className="flex justify-center mt-6 md:mt-8">
            <button
              onClick={() => setShowAllExperience(!showAllExperience)}
              className="group flex items-center gap-2 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600/50 hover:border-blue-500/50 text-gray-300 hover:text-white px-6 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm"
            >
              <span className="text-sm md:text-base font-medium">
                {showAllExperience ? 'Show Less' : 'Show More'}
              </span>
              {showAllExperience ? (
                <ChevronUp className="w-4 h-4 group-hover:scale-110 transition-transform" />
              ) : (
                <ChevronDown className="w-4 h-4 group-hover:scale-110 transition-transform" />
              )}
            </button>
          </div>

        </div>
      </div>
    </section>

    {/* Projects */}
    <section id="projects" className="max-w-6xl mx-auto py-4 px-4 scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-12 text-center">Projects</h2>

      <div className="space-y-8 md:space-y-12">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>

    {/* Technical Skills */}
    <section id="skills" className="max-w-6xl mx-auto py-6 px-4 md:py-8 scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6 md:mb-8 text-center">Technical Skills</h2>

      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {/* Languages */}
        <div className="bg-gray-800/50 rounded-xl p-4 md:p-6 backdrop-blur-sm">
          <h3 className="text-lg md:text-xl font-bold mb-4 text-center text-purple-300">Languages</h3>
          <div className="grid grid-cols-3 gap-2 md:flex md:flex-wrap md:gap-4 md:justify-center">
            <div className="flex flex-col items-center group">
              <span title="C#" className="devicon-csharp-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">C#</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Python" className="devicon-python-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Python</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="JavaScript" className="devicon-javascript-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">JavaScript</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="TypeScript" className="devicon-typescript-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">TypeScript</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="SQL" className="devicon-azuresqldatabase-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">SQL</span>
            </div>
          </div>
        </div>

        {/* Frameworks */}
        <div className="bg-gray-800/50 rounded-xl p-4 md:p-6 backdrop-blur-sm">
          <h3 className="text-lg md:text-xl font-bold mb-4 text-center text-blue-300">Frameworks</h3>
          <div className="grid grid-cols-3 gap-2 md:flex md:flex-wrap md:gap-4 md:justify-center">
            <div className="flex flex-col items-center group">
              <span title="React" className="devicon-react-original text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">React</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Next.js" className="devicon-nextjs-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Next.js</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Node.js" className="devicon-nodejs-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Node.js</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Angular" className="devicon-angularjs-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Angular</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title=".NET" className="devicon-dotnetcore-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">.NET</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Blazor" className="devicon-blazor-original text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Blazor</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Flask" className="devicon-flask-original text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Flask</span>
            </div>
          </div>
        </div>

        {/* Tools and Cloud */}
        <div className="bg-gray-800/50 rounded-xl p-4 md:p-6 backdrop-blur-sm">
          <h3 className="text-lg md:text-xl font-bold mb-4 text-center text-green-300">Tools & Cloud</h3>
          <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-4 md:justify-center">
            <div className="flex flex-col items-center group">
              <span title="Azure" className="devicon-azure-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Azure</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="SQL Server" className="devicon-azuresqldatabase-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">SQL Server</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="PostgreSQL" className="devicon-postgresql-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">PostgreSQL</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Git" className="devicon-git-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">Git</span>
            </div>
            <div className="flex flex-col items-center group">
              <span title="Visual Studio" className="devicon-visualstudio-plain text-2xl md:text-4xl mb-2 group-hover:scale-110 transition-transform"></span>
              <span className="text-xs md:text-sm">VS</span>
            </div>
          </div>
        </div>

        {/* AI & LLMs */}
        <div className="bg-gray-800/50 rounded-xl p-4 md:p-6 backdrop-blur-sm">
          <h3 className="text-lg md:text-xl font-bold mb-4 text-center text-orange-300">AI & LLMs</h3>
          <div className="grid grid-cols-3 gap-2 md:flex md:flex-wrap md:gap-4 md:justify-center">
            <div className="flex flex-col items-center group">
              <BrainCircuit className="w-7 h-7 md:w-10 md:h-10 mb-2 text-orange-400 group-hover:scale-110 transition-transform" />
              <span className="text-xs md:text-sm">Claude</span>
            </div>
            <div className="flex flex-col items-center group">
              <Brain className="w-7 h-7 md:w-10 md:h-10 mb-2 text-green-400 group-hover:scale-110 transition-transform" />
              <span className="text-xs md:text-sm">GPT</span>
            </div>
            <div className="flex flex-col items-center group">
              <Sparkles className="w-7 h-7 md:w-10 md:h-10 mb-2 text-purple-400 group-hover:scale-110 transition-transform" />
              <span className="text-xs md:text-sm">Gemini</span>
            </div>
          </div>
        </div>
      </div>
    </section>


    {/* Contact */}
    <section id="contact" className="text-center py-12 px-4 md:py-16 bg-gray-900 scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">Contact</h2>
      <p className="mb-6 max-w-4xl mx-auto text-sm md:text-base leading-relaxed">Whether you&apos;re interested in collaborating on a project, have a question about my work, or just want to talk tech, feel free to reach out! 
        I&apos;m always open to new opportunities and conversations in the world of software engineering.</p>
      <div className="flex flex-col sm:flex-row gap-4 sm:space-x-4 justify-center items-center">
        <a href="mailto:drmaguire15@gmail.com">
          <Button>Email Me</Button>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/drmaguire/">
          <Button variant="outline">LinkedIn</Button>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://github.com/dmaguire15">
          <Button variant="outline">GitHub</Button>
        </a>
      </div>
    </section>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} David Maguire · Built with Next.js & Tailwind
      </footer>
    </main>
  );
}
