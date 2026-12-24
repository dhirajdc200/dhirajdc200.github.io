import { Link, useLoaderData } from "react-router";
import { ContactBand } from "../components/ContactBand";
import { Diagram } from "../components/Diagram";
import { LabSimulator } from "../components/LabSimulator";
import { PageHeader } from "../components/PageHeader";
import { ProjectCard } from "../components/ProjectCard";
import { Rich } from "../components/Rich";
import { StatusLabel } from "../components/StatusLabel";
import { plannedLabs } from "../content/projects";
import { getProjects, toCard } from "../utils/content";
import { seo } from "../utils/seo";

export function loader() {
  const labs = getProjects().filter((p) => p.category === "Home lab");
  const main = labs[0];
  return {
    main: { ...toCard(main), environment: main.environment ?? [], objective: main.objective },
    others: labs.slice(1).map(toCard),
    planned: plannedLabs,
  };
}

export const meta = () =>
  seo({
    title: "IT home lab",
    description: "Dhiraj DC's IT home lab: a Windows Server 2025 Active Directory domain, SSH between Windows and Linux, service desk practice and Azure training.",
    path: "/lab/",
  });

export default function Lab() {
  const { main, others, planned } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader title="IT *home lab*" intro="A safe place to build enterprise systems, break them, and learn how to put them right. Finished work and future plans are kept clearly apart." />

      <section className="wrap pb-32" aria-labelledby="main-lab">
        <div className="frame overflow-hidden rounded-tr-[clamp(4rem,18vw,18rem)] bg-plate">
          {"diagram" in main.cover && <Diagram name={main.cover.diagram} alt="Architecture of the Active Directory home lab: a Windows 10 client and domain controller DC01 on an isolated network" priority className="max-w-5xl p-[4%]" />}
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <StatusLabel status={main.status} />
            <h2 id="main-lab" className="h2 mt-4"><Rich text={main.title} /></h2>
            <p className="mt-5 text-muted">{main.objective}</p>
            <Link to={`/projects/${main.slug}/`} prefetch="intent" className="btn btn-primary mt-7">Read the case study</Link>
          </div>
          <dl>
            {main.environment.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-2.5 text-base">
                <dt className="text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ink" aria-labelledby="try-it">
        <div className="wrap section">
          <h2 id="try-it" className="h2 max-w-4xl"><Rich text="Break it, *then find the fault*" /></h2>
          <div className="mt-14"><LabSimulator /></div>
        </div>
      </section>

      <section className="wrap pb-32" aria-labelledby="more-labs">
        <h2 id="more-labs" className="h2"><Rich text="More *practice*" /></h2>
        <div className="mt-10 grid gap-x-[7%] gap-y-20 sm:grid-cols-2">
          {others.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} className={i % 2 ? "sm:mt-32" : ""} />)}
        </div>
      </section>

      <section className="ink" aria-labelledby="planned">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="planned" className="h2"><Rich text="Planned *next*" /></h2>
            <p className="mt-4 text-muted">Not started yet. Each one gets its own case study once it's done.</p>
          </div>
          <ul className="sm:columns-2 sm:gap-x-10">
            {planned.map((topic) => (
              <li key={topic} className="break-inside-avoid border-b border-line py-4 font-heading text-[1.7rem] leading-tight">{topic}</li>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
