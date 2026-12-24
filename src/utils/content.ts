/**
 * Decides what is public. Pages read content through these functions inside
 * their `loader`, which runs only at build time, so drafts never reach the
 * published files.
 */
import matter from "gray-matter";
import { marked } from "marked";
import { allProjects } from "../content/projects";
import type { Article, Project } from "../types/content";

const showDrafts = import.meta.env.DEV;

export function publicOnly<T extends { published: boolean }>(items: T[]): T[] {
  return items.filter((item) => showDrafts || item.published).map(withoutNote);
}

/** Review notes are private, so they are removed from anything sent to a page. */
function withoutNote<T extends object>(item: T): T {
  if (showDrafts) return item;
  const copy = { ...item } as T & { reviewNote?: string };
  delete copy.reviewNote;
  return copy;
}

export const getProjects = (): Project[] => publicOnly(allProjects);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

export type ProjectCardData = Pick<
  Project,
  "slug" | "title" | "summary" | "category" | "type" | "status" | "tech" | "cover" | "published"
>;

/** Just what a card needs, to keep list pages small. */
export function toCard(p: Project): ProjectCardData {
  const { slug, title, summary, category, type, status, tech, cover, published } = p;
  return { slug, title, summary, category, type, status, tech, cover, published };
}

const files = import.meta.glob<string>("../content/journal/[!_]*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export function getArticles(): Article[] {
  return Object.entries(files)
    .map(([file, source]) => ({ slug: file.split("/").pop()!.replace(/\.md$/, ""), ...matter(source) }))
    .filter(({ data }) => showDrafts || data.published === true)
    .map(({ slug, data, content }) => ({
      slug,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ""),
      date: new Date(data.date).toISOString().slice(0, 10),
      tags: (data.tags as string[]) ?? [],
      html: marked.parse(content, { async: false }),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
