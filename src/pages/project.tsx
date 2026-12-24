import { Rich } from "../components/Rich";
import type { ReactNode } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { data, Link, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from "react-router";
import { GitHubIcon } from "../components/BrandIcons";
import { ContentImage } from "../components/ContentImage";
import { Diagram } from "../components/Diagram";
import { Gallery } from "../components/Gallery";
import { DraftBadge } from "../components/ProjectCard";
import { StatusLabel } from "../components/StatusLabel";
import { Video } from "../components/Video";
import { site } from "../content/site";
import { getProject, getProjects } from "../utils/content";
import { seo } from "../utils/seo";

export function loader({ params }: LoaderFunctionArgs) {
  const project = getProject(params.slug!);
  if (!project) throw data(null, { status: 404 });
  const all = getProjects();
  const next = all[(all.findIndex((p) => p.slug === project.slug) + 1) % all.length];
  return { project, next: { slug: next.slug, title: next.title } };
}

export const meta: MetaFunction<typeof loader> = ({ loaderData }) => {
  if (!loaderData) return [{ title: `Page not found | ${site.name}` }];
  const { project } = loaderData;
  const path = `/projects/${project.slug}/`;
  return seo({
    title: project.title,
    description: project.summary,
    path,
    type: "article",
    image: project.slug,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.summary,
      url: site.url + path,
      keywords: project.tech.join(", "),
      author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
    },
  });
};

const id = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id(title)} className="border-t border-line pt-10 first:border-0 first:pt-0">
      <h2 id={id(title)} className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-2.5 pl-5 marker:text-accent">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default function ProjectPage() {
  const { project: p, next } = useLoaderData<typeof loader>();

  // Only sections with content are listed, so an unfinished case study never shows gaps.
  const sections: [string, ReactNode][] = [];
  const add = (title: string, content: unknown, render: () => ReactNode) => {
    if (Array.isArray(content) ? content.length : content) sections.push([title, render()]);
  };

  add("Objective", p.objective, () => <p>{p.objective}</p>);
  add("My part", p.role, () => (p.role!.length === 1 ? <p>{p.role![0]}</p> : <Bullets items={p.role!} />));
  add("Architecture", p.architecture, () => (
    <figure>
      <div className="overflow-x-auto bg-plate" tabIndex={0} role="group" aria-label="Architecture diagram, scrolls sideways on small screens">
        <Diagram name={p.architecture!.diagram} alt={p.architecture!.alt} className="min-w-[36rem]" priority />
      </div>
      <figcaption className="mt-3 text-base text-muted">{p.architecture!.caption}</figcaption>
    </figure>
  ));
  add("How it was built", p.steps, () => (
    <ol className="space-y-5">
      {p.steps!.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[2.25rem_1fr]">
          <span className="font-heading text-lg font-semibold text-accent" aria-hidden="true">{i + 1}</span>
          <div>
            <h3 className="text-lg">{step.title}</h3>
            <p className="mt-1 text-muted">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  ));
  add("Code", p.code, () => (
    <div className="space-y-8">
      {p.code!.map((c) => (
        <figure key={c.title}>
          <figcaption className="mb-2.5 font-medium">{c.title}</figcaption>
          <pre tabIndex={0} aria-label={`Code: ${c.title}`} className="overflow-x-auto bg-plate p-5 font-mono text-[0.9rem] leading-relaxed text-[#f1f5f9]"><code>{c.code}</code></pre>
          {c.note && <p className="mt-2.5 text-base text-muted">{c.note}</p>}
        </figure>
      ))}
    </div>
  ));
  add("Problems and fixes", p.challenges, () => (
    <div className="space-y-9">
      {p.challenges!.map((c) => (
        <article key={c.title}>
          <h3 className="text-xl">{c.title}</h3>
          <dl className="mt-3 space-y-2.5">
            {([["Problem", c.problem], ["Action", c.action], ["Result", c.result]] as const).map(([label, text]) => (
              <div key={label} className="grid gap-x-4 sm:grid-cols-[5.5rem_1fr]">
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  ));
  add("Results", p.results, () => <Bullets items={p.results!} />);
  add("Screenshots", p.screenshots, () => <Gallery images={p.screenshots!} />);
  add("Video", p.videos, () => <div className="space-y-6">{p.videos!.map((v) => <Video key={v.src} {...v} />)}</div>);
  add("What I learned", p.lessons, () => <Bullets items={p.lessons!} />);
  add(p.category === "Software" ? "What I would improve" : "Planned next", p.future, () => <Bullets items={p.future!} />);

  return (
    <article>
      <header>
        <div className="wrap pt-10 pb-6 sm:pt-16">
          <Link to="/projects/" viewTransition className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-text"><ArrowLeft size={18} aria-hidden="true" /> All projects</Link>
          <h1 className="h1 words-in mt-4 max-w-6xl"><Rich text={p.title} /></h1>
          <p className="lede mt-5">{p.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <StatusLabel status={p.status} />
            <span className="text-muted">{p.type}</span>
            {p.period && <span className="text-muted">{p.period}</span>}
            {!p.published && <DraftBadge />}
          </div>
          {import.meta.env.DEV && p.reviewNote && <p className="mt-6 max-w-3xl border border-signal p-4 text-base">To check (visible in development only): {p.reviewNote}</p>}
        </div>
      </header>

      <div className="wrap grid gap-14 py-14 sm:py-20 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <div className="order-2 min-w-0 max-w-3xl space-y-14 lg:order-1">
          {"image" in p.cover && (
            <div className="overflow-hidden border border-line bg-surface">
              <ContentImage image={p.cover.image} sizes="(min-width: 1024px) 768px, 92vw" priority className="mx-auto h-auto max-h-[34rem] w-auto max-w-full" />
            </div>
          )}
          {sections.map(([title, content]) => <Section key={title} title={title}>{content}</Section>)}
          {p.disclaimer && <p className="bg-surface p-6 text-base text-muted">{p.disclaimer}</p>}
        </div>

        <aside className="order-1 space-y-8 self-start lg:sticky lg:top-28 lg:order-2" aria-label="Project details">
          {p.links && (
            <div className="flex flex-wrap gap-3 lg:flex-col">
              {p.links.live && <a href={p.links.live} className="btn btn-primary"><ExternalLink size={18} aria-hidden="true" /> Open live site</a>}
              {p.links.repo && <a href={p.links.repo} className="btn"><GitHubIcon /> View source code</a>}
              {p.links.credential && <a href={p.links.credential} className="btn"><ExternalLink size={18} aria-hidden="true" /> View credential</a>}
            </div>
          )}
          <div>
            <h2 className="text-[1.7rem]">Built with</h2>
            <p className="mt-2 text-base text-muted">{p.tech.join(", ")}</p>
          </div>
          {p.environment && (
            <div>
              <h2 className="text-[1.7rem]">Environment</h2>
              <dl className="mt-2">
                {p.environment.map(([label, value]) => (
                  <div key={label} className="border-b border-line py-2 text-base">
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <nav aria-label="On this page" className="hidden lg:block">
            <h2 className="text-[1.7rem]">On this page</h2>
            <ul className="mt-2">
              {sections.map(([title]) => <li key={title}><a href={`#${id(title)}`} className="inline-flex min-h-8 items-center text-base text-muted underline-offset-4 hover:text-text hover:underline">{title}</a></li>)}
            </ul>
          </nav>
        </aside>
      </div>

      <nav aria-label="Next project" className="wrap pb-6">
        <Link to={`/projects/${next.slug}/`} viewTransition className="tile group block !pb-20">
          <span className="text-muted">Next project</span>
          <span className="h2 mt-1 block font-heading group-hover:italic">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
