import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { hasJournal } from "./utils/publicPaths";

export default [
  index("pages/home.tsx"),
  route("lab", "pages/lab.tsx"),
  route("projects", "pages/projects.tsx"),
  route("projects/:slug", "pages/project.tsx"),
  route("experience", "pages/experience.tsx"),
  route("skills", "pages/skills.tsx"),
  route("education", "pages/education.tsx"),
  route("about", "pages/about.tsx"),
  route("beyond", "pages/beyond.tsx"),
  // The journal exists only once there is an article to show.
  ...(hasJournal() ? [route("journal", "pages/journal.tsx"), route("journal/:slug", "pages/article.tsx")] : []),
  route("resume", "pages/resume.tsx"),
  route("contact", "pages/contact.tsx"),
  route("404", "pages/not-found.tsx", { id: "not-found" }),
  route("*", "pages/not-found.tsx", { id: "catch-all" }),
] satisfies RouteConfig;
