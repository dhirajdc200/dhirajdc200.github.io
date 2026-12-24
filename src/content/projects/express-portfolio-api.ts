import type { Project } from "../../types/content";

export default {
  slug: "express-portfolio-api",
  title: "Express.js Portfolio API",
  summary: "A backend API that serves portfolio data as structured JSON.",
  category: "Software",
  type: "Personal project",
  status: "Completed",
  published: false,
  tech: ["Node.js", "Express.js", "JavaScript", "REST"],
  cover: { diagram: "movie-api-layers", alt: "Diagram of an API request" },
  objective: "Practise server-side programming, REST architecture, routing and structured data delivery.",
} satisfies Project;
