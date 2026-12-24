import { Link, useLoaderData } from "react-router";
import { PageHeader } from "../components/PageHeader";
import { getArticles } from "../utils/content";
import { formatDay } from "../utils/dates";
import { seo } from "../utils/seo";

export const loader = () => ({ articles: getArticles().map(({ slug, title, summary, date, tags }) => ({ slug, title, summary, date, tags })) });

export const meta = () =>
  seo({ title: "Learning journal", description: "Notes by Dhiraj DC on what they are learning in IT support, systems administration and networking.", path: "/journal/" });

export default function Journal() {
  const { articles } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader title="Learning journal" intro="Notes from the lab, written while the details are still fresh." />
      <section className="wrap section !pt-6" aria-label="Articles">
        {articles.length === 0 && <p className="pt-8">No articles yet. In development, copy <code>src/content/journal/_template.md</code> to start one. This page stays private until an article is published.</p>}
        {articles.map((a) => (
          <article key={a.slug} className="group relative grid gap-x-14 gap-y-2 border-b border-line py-10 lg:grid-cols-[14rem_1fr]">
            <time dateTime={a.date} className="text-muted">{formatDay(a.date)}</time>
            <div>
              <h2 className="text-2xl"><Link to={`/journal/${a.slug}/`} className="decoration-accent underline-offset-4 after:absolute after:inset-0 group-hover:underline">{a.title}</Link></h2>
              <p className="mt-2.5 max-w-2xl text-muted">{a.summary}</p>
              <p className="mt-2 text-base">{a.tags.join(", ")}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
