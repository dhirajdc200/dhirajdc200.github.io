/** Lists the pages to build. Used by the build itself, never sent to the browser. */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { allProjects } from "../content/projects/index";

/** Drafts get a page while running `npm run dev`, and never in the public build. */
const isDev = process.env.NODE_ENV === "development";

export function articlePaths(): string[] {
  const dir = path.resolve("src/content/journal");
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .filter((file) => isDev || matter(readFileSync(path.join(dir, file), "utf8")).data.published === true)
    .map((file) => `/journal/${file.replace(/\.md$/, "")}/`);
}

export const hasJournal = () => articlePaths().length > 0;

export function publicPaths(): string[] {
  return [
    "/",
    "/lab/",
    "/projects/",
    ...allProjects.filter((p) => isDev || p.published).map((p) => `/projects/${p.slug}/`),
    "/experience/",
    "/skills/",
    "/education/",
    "/about/",
    "/beyond/",
    "/resume/",
    "/contact/",
    ...(hasJournal() ? ["/journal/", ...articlePaths()] : []),
  ];
}
