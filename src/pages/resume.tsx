import { Rich } from "../components/Rich";
import { Download, Printer } from "lucide-react";
import { useLoaderData } from "react-router";
import { certifications } from "../content/certifications";
import { education } from "../content/education";
import { experience } from "../content/experience";
import { profile } from "../content/profile";
import { site } from "../content/site";
import { skillGroups } from "../content/skills";
import { getProjects, publicOnly } from "../utils/content";
import { formatMonth } from "../utils/dates";
import { seo } from "../utils/seo";

export function loader() {
  return {
    roles: publicOnly(experience),
    schools: publicOnly(education),
    certs: publicOnly(certifications).filter((c) => c.status !== "Planned"),
    projects: getProjects().filter((p) => p.featured && p.published).slice(0, 5).map(({ slug, title, summary, type }) => ({ slug, title, summary, type })),
  };
}

export const meta = () =>
  seo({ title: "Resume", description: "Resume of Dhiraj DC, IT support professional in Toronto. Read it online or download the PDF.", path: "/resume/" });

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Built from the same content files as the rest of the site. `npm run resume` turns it into the PDF. */
export default function Resume() {
  const { roles, schools, certs, projects } = useLoaderData<typeof loader>();
  return (
    <div>
      <div className="wrap pt-16 pb-32 sm:pt-24">
        <div className="no-print mb-10 flex flex-wrap items-end justify-between gap-6">
          <h1 className="h1 words-in"><Rich text="Resume" /></h1>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href={profile.resume.file} download className="btn btn-primary"><Download size={18} aria-hidden="true" /> Download PDF</a>
            <button type="button" onClick={() => print()} className="btn" data-needs-js><Printer size={18} aria-hidden="true" /> Print</button>
          </div>
        </div>

        <div className="sheet">
          <h2>{profile.name}</h2>
          <p className="mt-1 font-semibold">{profile.title}</p>
          <p className="mt-1">
            Toronto, Ontario
            {profile.email && <> | <a href={`mailto:${profile.email}`}>{profile.email}</a></>}
            {" "}| <a href={profile.links.linkedin}>{bare(profile.links.linkedin)}</a> | <a href={profile.links.github}>{bare(profile.links.github)}</a> | <a href={`${site.url}/`}>{bare(site.url)}</a>
          </p>

          <h3>Summary</h3>
          <p>{profile.resume.summary}</p>

          <h3>Technical skills</h3>
          {skillGroups.map((g) => {
            const current = [...(g.skills.work ?? []), ...(g.skills.practice ?? []), ...(g.skills.coursework ?? [])];
            return <p key={g.name}><strong>{g.name}:</strong> {current.join(", ")}</p>;
          })}
          <p><strong>Currently learning:</strong> {skillGroups.flatMap((g) => g.skills.learning ?? []).join(", ")}</p>

          <h3>Experience</h3>
          {roles.map((r) => (
            <div key={r.organization + r.start} className="entry">
              <h4>{r.role}, {r.organization}</h4>
              <p>{r.location} | {formatMonth(r.start)} – {formatMonth(r.end)}</p>
              {r.facts && <p>Approximately {r.facts.map((f) => `${f.value} ${f.label}`).join(", ")}.</p>}
              <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}

          <h3>Projects</h3>
          {projects.map((p) => (
            <div key={p.slug} className="entry">
              <h4><a href={`${site.url}/projects/${p.slug}/`}>{p.title}</a> ({p.type.toLowerCase()})</h4>
              <p>{p.summary}</p>
            </div>
          ))}

          <h3>Education</h3>
          {schools.map((s) => (
            <div key={s.program} className="entry">
              <h4>{s.program}{s.institution && `, ${s.institution}`}</h4>
              <p>{s.location} | {s.dates}{s.highlight && ` | ${s.highlight}`}</p>
            </div>
          ))}

          <h3>Certifications and training</h3>
          <ul>{certs.map((c) => <li key={c.name}>{c.name}, {c.issuer} ({c.status === "Completed" ? c.date : "in progress"})</li>)}</ul>

          <h3>Languages</h3>
          <p>{profile.languages.join(", ")}</p>
        </div>
      </div>
    </div>
  );
}
