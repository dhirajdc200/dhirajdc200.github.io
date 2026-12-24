import { Rich } from "../components/Rich";
import { ArrowLeft } from "lucide-react";
import { data, Link, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from "react-router";
import { site } from "../content/site";
import { getArticles } from "../utils/content";
import { formatDay } from "../utils/dates";
import { seo } from "../utils/seo";

export function loader({ params }: LoaderFunctionArgs) {
  const article = getArticles().find((a) => a.slug === params.slug);
  if (!article) throw data(null, { status: 404 });
  return article;
}

export const meta: MetaFunction<typeof loader> = ({ loaderData: a }) => {
  if (!a) return [{ title: `Page not found | ${site.name}` }];
  const path = `/journal/${a.slug}/`;
  return seo({
    title: a.title, description: a.summary, path, type: "article",
    structuredData: {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title, description: a.summary,
      datePublished: a.date, url: site.url + path, author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
    },
  });
};

export default function ArticlePage() {
  const a = useLoaderData<typeof loader>();
  return (
    <article className="wrap max-w-[52rem] py-14 sm:py-20">
      <Link to="/journal/" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-text"><ArrowLeft size={18} aria-hidden="true" /> Learning journal</Link>
      <h1 className="h1 words-in mt-4"><Rich text={a.title} /></h1>
      <p className="mt-5 text-muted"><time dateTime={a.date}>{formatDay(a.date)}</time></p>
      {/* This HTML comes from your own Markdown files at build time, never from visitors. */}
      <div className="prose mt-12" dangerouslySetInnerHTML={{ __html: a.html }} />
    </article>
  );
}
