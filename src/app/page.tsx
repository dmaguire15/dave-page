'use client'; 
import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Brain, BrainCircuit, Sparkles, ChevronDown, ChevronUp } from "lucide-react";


export default function HomePage() {
  const [showAllExperience, setShowAllExperience] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-t from-purple-900 via-indigo-800 to-black text-white">
      <link rel="stylesheet" type='text/css' href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" /> 
      {/* Main Section */}
      <section className="flex flex-col items-center justify-center text-center py-8 px-4 space-y-4 md:py-10 md:space-y-6">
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


    <section className="max-w-6xl mx-auto py-8 px-4 md:py-12">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-12 text-center">About Me</h2>
      
      <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main About Content */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="space-y-3 md:space-y-4 text-gray-300 leading-relaxed">
              <p className="text-base md:text-lg">
                I&apos;m a software engineer with 3+ years of full-stack development experience,
                specializing in C#/.NET, Azure cloud services, and data pipeline engineering.
              </p>

              <p className="text-base md:text-lg">
                I have a proven track record designing modular enterprise platforms, building
                Azure Function Apps, and automating complex data workflows with Azure Data Factory.
              </p>

              <p className="text-base md:text-lg">
                What sets me apart is my commitment to continuous learning and embracing
                cutting-edge technologies. I&apos;m always eager to explore new frameworks, optimize
                existing systems, and leverage AI tools to enhance development workflows.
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
              <div className="text-3xl md:text-4xl font-bold text-green-400">3+</div>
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
    <section className="max-w-6xl mx-auto py-4 px-4">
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
                  <p className="text-sm md:text-base">Leading architecture and development of a large-scale modular platform that consolidates ERP systems and ancillary applications into a unified solution built with <span className="text-blue-300 font-medium">Next.js</span> and a <span className="text-purple-300 font-medium">C# backend</span>, reducing cross-system data fragmentation and improving operational consistency across business units.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Designed and built multiple <span className="text-purple-300 font-medium">C# Azure Function Apps</span> serving diverse operational needs, including encrypted GPG file decryption from SFTP sources, API-driven data transmission, and automated background processing tasks.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Engineered numerous <span className="text-blue-300 font-medium">Azure Data Factory</span> pipelines to automate complex data workflows — including SFTP file ingestion and transfer, file transformation and routing to SQL databases, hybrid pipeline logic combining file operations with API calls, and scheduled ETL processes.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Developed a full-stack <span className="text-blue-300 font-medium">React/TypeScript</span> application with OAuth authentication, dynamic form-based data collection, structured SQL storage, and personalized user dashboards.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built a deployable <span className="text-purple-300 font-medium">Windows Forms (C#)</span> tool that aggregates multi-format files from distributed server locations and compiles them into structured PDF packages.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built <span className="text-blue-300 font-medium">Power BI</span> financial reports leveraging SQL-sourced data to visualize spend, variance, and trend metrics for business stakeholders.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Maintained and extended legacy enterprise web applications built with <span className="text-purple-300 font-medium">Angular and TypeScript</span>.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Leveraged <span className="text-orange-300 font-medium">AI LLMs (primarily Claude)</span> to accelerate development, improve code documentation, and assist in architectural decision-making.</p>
                </div>
              </div>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Next.js</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">React</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Azure</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">TypeScript</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">C#</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Angular</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Power BI</span>
                <span className="bg-orange-600/20 text-orange-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Claude</span>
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
                  <p className="text-sm md:text-base">Designed an <span className="text-purple-300 font-medium">ASP.NET/C#</span> web application for generating and printing order labels from user-provided shipping numbers, integrated with a live SQL database.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built <span className="text-blue-300 font-medium">SSRS label reports</span> backed by parameterized SQL datasets, enforcing consistent formatting and printing standards across departments.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Developed a full <span className="text-blue-300 font-medium">database-driven</span> web application enabling employees to input, view, edit, and produce structured reports.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Executed a company-wide email server migration from <span className="text-green-300 font-medium">Intermedia to Microsoft 365</span>, coordinating a zero-downtime cutover.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Maintained critical <span className="text-green-300 font-medium">IT infrastructure</span> including servers, desktops, email systems, security tooling, and company databases.</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">C#</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">ASP.NET</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">SSRS</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">SQL</span>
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
    <section className="max-w-6xl mx-auto py-4 px-4">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-12 text-center">Projects</h2>

      <div className="relative">
        <div className="space-y-8 md:space-y-12">
          {/* Job Aggregator */}
          <div className="relative">
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 hover:border-green-500/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-green-300 mb-1">Job Aggregator Application</h3>
                  <h4 className="text-lg md:text-xl text-gray-300 mb-2">Python</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-600/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-medium">In Development</span>
                </div>
              </div>

              <div className="space-y-3 text-gray-300">
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Architected an async Python pipeline that scrapes and normalizes <span className="text-green-300 font-medium">700K+ job listings</span> from 18 ATS platforms (Workday, Greenhouse, Lever, etc.) using aiohttp with rate limiting, pagination, and per-job detail fetching.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built an automated company discovery system that queries Wikidata and the YC API, then scans over <span className="text-green-300 font-medium">50K company websites</span> for ATS career page links using regex pattern matching, growing the company database from 1,000 to <span className="text-green-300 font-medium">4,700+ companies</span>.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Designed salary extraction and location parsing modules that pull structured data from unstructured job descriptions, achieving <span className="text-green-300 font-medium">48-60% salary coverage</span> across major platforms.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 mt-1">▸</span>
                  <p className="text-sm md:text-base">Built a <span className="text-blue-300 font-medium">React/TypeScript</span> frontend with an Express.js API layer for searching and filtering results, backed by <span className="text-blue-300 font-medium">PostgreSQL</span> with deduplication.</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 md:gap-2 mt-6">
                <span className="bg-green-600/20 text-green-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Python</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">React</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">TypeScript</span>
                <span className="bg-blue-600/20 text-blue-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">Express.js</span>
                <span className="bg-purple-600/20 text-purple-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">PostgreSQL</span>
                <span className="bg-green-600/20 text-green-300 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm">aiohttp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Technical Skills */}
    <section className="max-w-6xl mx-auto py-6 px-4 md:py-8">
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
    <section className="text-center py-12 px-4 md:py-16 bg-gray-900">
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
