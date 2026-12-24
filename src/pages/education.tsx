import { ExternalLink } from "lucide-react";
import { useLoaderData } from "react-router";
import { ContactBand } from "../components/ContactBand";
import { Rich } from "../components/Rich";
import { PageHeader } from "../components/PageHeader";
import { StatusLabel } from "../components/StatusLabel";
import { certifications } from "../content/certifications";
import { education } from "../content/education";
import type { CertificationStatus } from "../types/content";
import { publicOnly } from "../utils/content";
import { seo } from "../utils/seo";

export const loader = () => ({ schools: publicOnly(education), certs: publicOnly(certifications) });

export const meta = () =>
  seo({
    title: "Education and certifications",
    description: "Computer Programming diploma from Georgian College at ILAC with Dean's List in all four semesters, NPower Canada training, and certification progress.",
    path: "/education/",
  });

const statuses: CertificationStatus[] = ["Completed", "In progress", "Planned"];

export default function Education() {
  const { schools, certs } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader title="Education *and certifications*" intro="A programming diploma, current IT support training, and certifications listed by where they really stand." />
      <section className="wrap" aria-label="Education">
        {schools.map((s) => (
          <article key={s.program} className="grid gap-x-14 gap-y-4 tile lg:grid-cols-[18rem_1fr]">
            <div>
              <StatusLabel status={s.status} />
              <p className="mt-2 text-muted">{s.dates}</p>
            </div>
            <div>
              <h2 className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">{s.program}</h2>
              <p className="mt-1.5">{[s.institution, s.location].filter(Boolean).join(", ")}</p>
              {s.highlight && <p className="mt-4 font-heading text-[1.9rem] leading-tight text-accent italic">{s.highlight}</p>}
              <p className="mt-4 max-w-2xl text-muted">{s.summary}</p>
              {s.topics.length > 0 && (
                <ul className="mt-6 gap-x-10 sm:columns-2">
                  {s.topics.map((t) => <li key={t} className="break-inside-avoid py-1">{t}</li>)}
                </ul>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="wrap section" aria-labelledby="certifications">
        <h2 id="certifications" className="h2"><Rich text="Certifications *and training*" /></h2>
        <div className="mt-12 grid items-start gap-x-12 lg:grid-cols-3">
          {statuses.map((status) => {
            const items = certs.filter((c) => c.status === status);
            return items.length > 0 && (
              <div key={status} className="tile">
                <h3><StatusLabel status={status} /></h3>
                <ul className="mt-3">
                  {items.map((c) => (
                    <li key={c.name} className="border-t border-line py-5">
                      <p className="font-heading text-[1.6rem] leading-tight font-medium">{c.name}</p>
                      <p className="mt-1 text-base text-muted">{[c.issuer, c.date].filter(Boolean).join(", ")}</p>
                      {c.note && <p className="mt-2 text-base">{c.note}</p>}
                      {c.url && <a href={c.url} className="link mt-1 inline-flex min-h-11 items-center gap-1.5">View credential <ExternalLink size={16} aria-hidden="true" /></a>}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
