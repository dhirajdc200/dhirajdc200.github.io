import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { CopyEmail } from "../components/CopyEmail";
import { PageHeader } from "../components/PageHeader";
import { profile } from "../content/profile";
import { seo } from "../utils/seo";

export const meta = () =>
  seo({ title: "Contact", description: "Get in touch with Dhiraj DC about IT support roles, professional networking, technology projects or collaborations.", path: "/contact/" });

const topics = [
  ["Employment", "IT support, help desk, service desk, desktop support and junior systems roles. I'm open to relocating within Canada."],
  ["Networking", "I'm happy to meet people working in IT in Toronto and beyond, and to learn how they got there."],
  ["Projects and collaboration", "Questions about something in my lab, or an idea for a practical project we could build."],
];

export default function Contact() {
  const row = "group flex min-h-20 items-center gap-5 border-b border-line py-5";
  return (
    <>
      <PageHeader title="Let's *talk*" intro={profile.email ? "Email is the quickest way to reach me." : "A LinkedIn message is the quickest way to reach me."} />
      <div className="wrap grid gap-x-[8%] gap-y-10 pb-24 lg:grid-cols-2">
        <section aria-label="Ways to reach me" className="tile">
          {profile.email && (
            <div className="border-b border-line pb-8">
              <a href={`mailto:${profile.email}`} className="group flex items-center gap-5 text-[clamp(1.1rem,2vw,1.7rem)] leading-tight tracking-[-0.02em]">
                <Mail aria-hidden="true" className="shrink-0 text-accent" />
                <span className="min-w-0 break-words underline-offset-8 group-hover:underline">{profile.email}</span>
              </a>
              <div className="mt-5"><CopyEmail email={profile.email} /></div>
            </div>
          )}
          {([["LinkedIn", profile.links.linkedin, LinkedInIcon], ["GitHub", profile.links.github, GitHubIcon]] as const).map(([label, url, Icon]) => (
            <a key={label} href={url} className={row}>
              <span className="text-accent"><Icon size={28} /></span>
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[2rem] leading-tight underline-offset-8 group-hover:underline">{label}</span>
                <span className="block text-base break-words text-muted">{url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="text-muted" />
            </a>
          ))}
          <p className="mt-8 text-muted">Based in {profile.location}. My background is on the <Link to="/resume/" className="link">resume page</Link>.</p>
        </section>
        <section aria-labelledby="topics" className="tile">
          <h2 id="topics" className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">Good reasons to write</h2>
          <dl className="mt-4">
            {topics.map(([title, text]) => (
              <div key={title} className="py-4">
                <dt className="font-heading text-[1.7rem] leading-tight font-medium">{title}</dt>
                <dd className="mt-1.5 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
