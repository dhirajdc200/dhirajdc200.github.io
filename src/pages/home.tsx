import { Link, useLoaderData } from "react-router";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { CareerRoute } from "../components/CareerRoute";
import { ContactBand } from "../components/ContactBand";
import { LabSimulator } from "../components/LabSimulator";
import { Diagram } from "../components/Diagram";
import { ProjectCard } from "../components/ProjectCard";
import { Rich } from "../components/Rich";
import { SkillWall } from "../components/SkillWall";
import { profile } from "../content/profile";
import { experience } from "../content/experience";
import { site } from "../content/site";
import { getProjects, toCard } from "../utils/content";
import { homeData, seo } from "../utils/seo";

export function loader() {
  const featured = getProjects().filter((p) => p.featured).map(toCard);
  const labs = featured.filter((p) => p.category === "Home lab");
  return { mainLab: labs[0], otherLabs: labs.slice(1, 3), software: featured.filter((p) => p.category === "Software").slice(0, 3), counter: experience[0].facts ?? [] };
}

export const meta = () =>
  seo({ title: `${profile.name} | ${profile.title} in Toronto`, description: site.description, path: "/", type: "profile", structuredData: homeData });

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** One letter of the name, so each can react to the cursor. */
const letters = (word: string, from: number) =>
  [...word].map((letter, i) => <span key={i} className="letter" style={{ "--i": from + i } as React.CSSProperties}>{letter}</span>);

export default function Home() {
  const { mainLab, otherLabs, software, counter } = useLoaderData<typeof loader>();
  const [first, ...last] = profile.name.split(" ");
  return (
    <>
      <div className="curtain" aria-hidden="true"><p>{first} <em>{last.join(" ")}</em></p></div>
      <section className="hero">
        <picture className="hero-portrait">
          <source type="image/avif" srcSet="/images/portrait-320.avif" />
          <source type="image/webp" srcSet="/images/portrait-320.webp" />
          <img src="/images/portrait-320.jpg" alt={`Portrait of ${profile.name}, wearing a navy suit and tie`} width={320} height={320} fetchPriority="high" />
        </picture>
        <div className="hero-plate" aria-hidden="true"><Diagram name="active-directory-lab" alt="" priority /></div>
        <h1 className="hero-name">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true">{letters(first, 0)} <em>{letters(last.join(" "), first.length)}</em></span>
        </h1>
        <div className="hero-text">
          <p className="enter font-heading text-[clamp(1.75rem,2.6vw,2.4rem)] leading-tight tracking-[-0.02em]" style={delay(80)}>{profile.title}</p>
          {profile.availability.show && <p className="enter mt-3 max-w-sm text-muted" style={delay(140)}>{profile.availability.text}</p>}
          <div className="enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-3" style={delay(200)}>
            <Link to="/projects/" prefetch="intent" viewTransition className="btn btn-primary">View my projects</Link>
            <a href={profile.resume.file} download className="btn">Download resume</a>
            <Link to="/contact/" prefetch="intent" viewTransition className="btn">Contact me</Link>
          </div>
        </div>
      </section>

      <section className="statement" aria-label="Introduction">
        <div className="wrap text-center">
        <p className="mx-auto max-w-[62rem] font-heading text-[clamp(2rem,4.5vw,4.1rem)] leading-[1.12] font-light tracking-[-0.03em] text-balance"><Rich text={profile.intro} /></p>
        <div className="mt-12 flex justify-center gap-9">
          <a href={profile.links.linkedin} className="btn"><LinkedInIcon /> LinkedIn</a>
          <a href={profile.links.github} className="btn"><GitHubIcon /> GitHub</a>
        </div>
        </div>
      </section>

      <section className="wrap pb-[clamp(6rem,13vw,13rem)]" aria-labelledby="counter">
        <h2 id="counter" className="h2 max-w-3xl"><Rich text="Four years *at the counter*" /></h2>
        <dl className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-6 lg:mt-20">
          {counter.map((f, i) => (
            <div key={f.label} data-reveal className={`figure flex flex-col-reverse justify-end ${["", "sm:mt-24", "sm:mt-48"][i] ?? ""}`}>
              <dt className="mt-4 max-w-64 text-muted">{f.label}</dt>
              <dd className="font-heading whitespace-nowrap text-[6rem] sm:text-[clamp(4rem,10vw,10rem)] leading-[0.8] font-light tracking-[-0.06em] [font-feature-settings:'lnum']">{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 text-muted">Approximate figures from Everest Mobile and Electronics, 2020 to 2024. <Link to="/experience/" viewTransition className="link">See my work experience</Link></p>
      </section>

      {mainLab && (
        <section className="ink relative overflow-x-clip" aria-labelledby="home-lab">
          <div className="wrap section">
            <h2 id="home-lab" className="h1 max-w-5xl"><Rich text="I built a *Windows domain* to understand the tickets it causes" /></h2>
            <div className="mt-14 lg:ml-[50%]">
              <p className="text-lg text-muted">
                Sign-in failures, missing servers, expired passwords: many of them lead back to Active Directory and DNS. So I set up both from scratch on Windows Server 2025 Core, and wrote down each fault I ran into and how I fixed it.
              </p>
              <Link to={`/projects/${mainLab.slug}/`} prefetch="intent" viewTransition className="btn btn-primary mt-9">Read the case study</Link>
            </div>
            <div className="mt-20 lg:mt-28"><LabSimulator /></div>
            <div className="mt-24 grid gap-x-[8%] gap-y-20 sm:grid-cols-[1fr_1.25fr]">
              {otherLabs.map((p, i) => <ProjectCard key={p.slug} project={p} index={i + 1} className={i % 2 ? "sm:mt-32" : ""} />)}
            </div>
            <Link to="/lab/" viewTransition className="btn mt-16">See the whole home lab</Link>
          </div>
        </section>
      )}

      <section className="wrap section" aria-labelledby="software">
        <h2 id="software" className="h1 text-right"><Rich text="I read the code *behind the problem,* too" /></h2>
        <div className="mt-16 grid gap-x-[7%] gap-y-20 sm:grid-cols-12 lg:mt-24">
          {software.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              className={["sm:col-span-7", "sm:col-span-5 sm:mt-56", "sm:col-span-8 sm:col-start-2 sm:-mt-10"][i]}
              frame={["aspect-[4/3]", "aspect-[5/4]", "aspect-[16/10]"][i]}
            />
          ))}
        </div>
        <Link to="/projects/" viewTransition className="btn mt-20">See all projects</Link>
      </section>

      <section className="pb-[clamp(6rem,13vw,13rem)]" aria-labelledby="route">
        <div className="ride">
          <div className="ride-view">
            <h2 id="route" className="wrap h2"><Rich text="From Ghorahi *to Toronto*" /></h2>
            <div className="wrap ride-track mt-16"><CareerRoute /></div>
            <div className="wrap"><Link to="/about/" viewTransition className="btn mt-12">Read my story</Link></div>
          </div>
        </div>
      </section>

      <section className="wrap pb-[clamp(6rem,13vw,13rem)] text-center" aria-labelledby="skills">
        <h2 id="skills" className="h2"><Rich text="What I *work with*" /></h2>
        <SkillWall />
        <Link to="/skills/" viewTransition className="btn mt-12">See skills by experience</Link>
      </section>

      <ContactBand />
    </>
  );
}
