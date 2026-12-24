import type { Project } from "../../types/content";

export default {
  slug: "biweekly-pay-tracker",
  title: "Biweekly Pay Tracker",
  summary: "A web application for recording work hours, organizing pay periods and calculating earnings.",
  category: "Software",
  type: "Personal project",
  status: "Completed",
  published: false,
  tech: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "SQLite", "Jinja2", "Bootstrap", "Render"],
  cover: { diagram: "movie-api-layers", alt: "Placeholder diagram" },
  objective: "Keep a reliable record of hours worked, and check that each pay period adds up.",
  steps: [
    { title: "Record hours", detail: "Work hours are entered and grouped into biweekly pay periods." },
    { title: "Calculate earnings", detail: "Each period shows a summary of hours and calculated earnings." },
    { title: "Track payments", detail: "Payments are recorded against each period." },
    { title: "Sign in", detail: "User authentication keeps each person's records separate." },
    { title: "Move to production", detail: "The database was migrated for deployment on Render." },
  ],
} satisfies Project;
