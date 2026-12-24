import { useLoaderData, useSearchParams } from "react-router";
import { ContactBand } from "../components/ContactBand";
import { PageHeader } from "../components/PageHeader";
import { ProjectCard } from "../components/ProjectCard";
import { getProjects, toCard } from "../utils/content";
import { seo } from "../utils/seo";

export const loader = () => ({ projects: getProjects().map(toCard) });

export const meta = () =>
  seo({
    title: "Projects",
    description: "Case studies by Dhiraj DC: Windows and Linux home labs, a Node.js REST API, a JavaFX application, a responsive website and laptop repair.",
    path: "/projects/",
  });

export default function Projects() {
  const { projects } = useLoaderData<typeof loader>();
  const [params, setParams] = useSearchParams();
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const requested = params.get("show") ?? "All";
  const active = categories.includes(requested) ? requested : "All";
  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <>
      <PageHeader title="Things I've built *and fixed*" intro="Home lab builds, software and repairs. Each case study covers what I set out to do, how I did it and what came of it.">
        <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-x-8 gap-y-1" data-needs-js>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setParams(c === "All" ? {} : { show: c }, { replace: true, preventScrollReset: true })}
              className="tab"
            >
              {c}
            </button>
          ))}
        </div>
      </PageHeader>
      <section className="wrap pb-32 sm:pb-64" aria-label="Project list">
        <p role="status" className="sr-only">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
        <div className="grid gap-x-[7%] gap-y-20 sm:grid-cols-2">
          {visible.map((p, i) => <ProjectCard key={p.slug} project={p} level={2} priority={i < 2} index={i} className={i % 2 ? "sm:mt-32 sm:-mb-32" : ""} />)}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
