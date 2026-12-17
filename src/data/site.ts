/** Facts about the site and its owner that more than one page needs. */
export const site = {
  url: "https://david-maguire.com",
  name: "David Maguire",
  title: "David Maguire | Full-Stack Software Engineer",
  description:
    "Full-stack software engineer with 4+ years in C#/.NET, Azure and SQL Server, and the builder of Atlas Openings, a live product that reads about two million job postings straight from employers.",
  email: "drmaguire15@gmail.com",
  github: "https://github.com/dmaguire15",
  linkedin: "https://www.linkedin.com/in/drmaguire/",
  resumePath: "/resume.pdf",
  /** The name the browser saves the resume under. */
  resumeFileName: "David Maguire Resume.pdf",
} as const;

/** Home page sections, in page order. The nav bar is built from this list. */
export const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
