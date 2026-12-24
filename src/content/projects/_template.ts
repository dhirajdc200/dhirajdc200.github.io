/**
 * Copy this file, rename it, fill it in, then add it to index.ts.
 * Delete any optional field you don't need: empty sections never appear on the site.
 */
import type { Project } from "../../types/content";

export default {
  slug: "my-new-project",
  title: "My new project",
  summary: "One or two sentences: what it is and why it is useful.",
  category: "Home lab", // "Home lab" | "Software" | "Hardware"
  type: "Personal home lab",
  status: "Ongoing", // "Completed" | "Ongoing" | "Planned"
  period: "2027",
  published: false, // change to true when every fact below is checked
  featured: false, // true = also shown on the homepage
  tech: ["PowerShell"],
  cover: { diagram: "active-directory-lab", alt: "Describe the picture" },
  objective: "What problem were you solving?",
  role: ["What you personally did."],
  environment: [["Server", "Windows Server 2025"]],
  steps: [{ title: "First step", detail: "What you did and why." }],
  challenges: [{ title: "What went wrong", problem: "", action: "", result: "" }],
  results: ["What works now, and how you checked."],
  lessons: ["What you would tell someone else."],
  future: ["What comes next."],
  links: { repo: "https://github.com/dhirajdc200/..." },
} satisfies Project;
