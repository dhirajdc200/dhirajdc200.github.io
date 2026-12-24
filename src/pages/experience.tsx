import { ChevronDown } from "lucide-react";
import { useLoaderData } from "react-router";
import { ContactBand } from "../components/ContactBand";
import { Rich } from "../components/Rich";
import { PageHeader } from "../components/PageHeader";
import { DraftBadge } from "../components/ProjectCard";
import { experience } from "../content/experience";
import type { Experience as Role } from "../types/content";
import { publicOnly } from "../utils/content";
import { formatMonth } from "../utils/dates";
import { seo } from "../utils/seo";

export const loader = () => ({ roles: publicOnly(experience) });

export const meta = () =>
  seo({
    title: "Work experience",
    description: "Nearly four years of hands-on technical support and device repair, volunteer computer teaching, and Canadian work experience.",
    path: "/experience/",
  });

function RoleEntry({ role }: { role: Role }) {
  return (
    <details open={role.weight === "core"} className="role tile !py-0">
      <summary className="grid gap-x-10 gap-y-1 py-8 lg:grid-cols-[14rem_1fr_auto]">
        <span className="text-muted">{formatMonth(role.start)} – {formatMonth(role.end)}</span>
        <span>
          <span className="block font-heading text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none tracking-[-0.03em]">{role.role}</span>
          <span className="mt-1.5 block">{role.organization}, {role.location} {!role.published && <DraftBadge />}</span>
        </span>
        <ChevronDown className="chevron hidden text-muted lg:block" aria-hidden="true" />
      </summary>
      <div className="pb-12 lg:pl-[16.5rem]">
        <p className="max-w-2xl text-lg text-muted">{role.summary}</p>
        {role.facts && (
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
            {role.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="text-base text-muted">{f.label}</dt>
                <dd className="font-heading pb-2 text-[4.25rem] leading-none font-light tracking-[-0.05em]">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul className="mt-8 max-w-2xl list-disc space-y-2.5 pl-5 marker:text-accent">
          {role.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
    </details>
  );
}

export default function Experience() {
  const { roles } = useLoaderData<typeof loader>();
  const additional = roles.filter((r) => r.weight === "additional");
  return (
    <>
      <PageHeader title="Work *experience*" intro="Most of what I know about support, I learned with a customer waiting on the other side of the counter. Figures are approximate." />
      <section className="wrap pb-10" aria-label="Technical experience">
        {roles.filter((r) => r.weight === "core").map((r) => <RoleEntry key={r.organization + r.start} role={r} />)}
      </section>
      {additional.length > 0 && (
        <section className="wrap pt-8 pb-24" aria-labelledby="additional">
          <h2 id="additional" className="h2 mb-10"><Rich text="Additional experience" /></h2>
          {additional.map((r) => <RoleEntry key={r.organization + r.start} role={r} />)}
        </section>
      )}
      <ContactBand />
    </>
  );
}
