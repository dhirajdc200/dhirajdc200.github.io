import { ContactBand } from "../components/ContactBand";
import { PageHeader } from "../components/PageHeader";
import { skillGroups, skillLevels } from "../content/skills";
import { seo } from "../utils/seo";

export const meta = () =>
  seo({
    title: "Technical skills",
    description: "IT support, systems, networking and programming skills, grouped by how the experience was gained: at work, hands-on practice, study or current learning.",
    path: "/skills/",
  });

export default function Skills() {
  return (
    <>
      <PageHeader title="What I *can do*" intro="A percentage bar can't tell you much, so these are grouped by where the experience comes from.">
        <dl className="mt-9 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {skillLevels.map((level) => (
            <div key={level.id}>
              <dt className="font-medium">{level.label}</dt>
              <dd className="mt-0.5 text-base text-muted">{level.description}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>
      <div className="wrap pb-20">
        {skillGroups.map((group) => (
          <section key={group.name} aria-label={group.name} className="grid gap-x-14 gap-y-7 tile lg:grid-cols-[18rem_1fr]">
            <div>
              <h2 className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">{group.name}</h2>
              <p className="mt-2.5 text-muted">{group.summary}</p>
            </div>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
              {skillLevels.filter((l) => group.skills[l.id]?.length).map((level) => (
                <div key={level.id}>
                  <h3 className={`text-lg ${level.id === "learning" ? "text-signal" : "text-accent"}`}>{level.label}</h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {group.skills[level.id]!.map((skill) => <li key={skill} className="leading-snug">{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <ContactBand />
    </>
  );
}
