import { Link } from "react-router";
import { CareerRoute } from "../components/CareerRoute";
import { ContactBand } from "../components/ContactBand";
import { Rich } from "../components/Rich";
import { PageHeader } from "../components/PageHeader";
import { profile } from "../content/profile";
import { seo } from "../utils/seo";

export const meta = () =>
  seo({
    title: "About me",
    description: "How Dhiraj DC went from a repair counter in Ghorahi, Nepal, to IT support training in Toronto, and how they approach a technical problem.",
    path: "/about/",
    type: "profile",
  });

const approach = [
  ["Listen first", "The person describing the problem usually knows more than they think. I let them finish before I touch anything."],
  ["Narrow it down", "I check in order instead of guessing. For a network fault, that means IP settings, the adapter, DNS, then connectivity."],
  ["Fix it properly", "I test the repair the way the person will use it, not just until the error goes away."],
  ["Explain it", "I say what happened in plain language, and write it down so the next fix is quicker."],
];

export default function About() {
  return (
    <>
      <PageHeader title="I like finding out *why things don't work*" intro={`I'm ${profile.name}, an IT support professional in Toronto, originally from Ghorahi in Dang, Nepal.`} />

      <div className="wrap grid gap-14 pt-6 pb-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div className="max-w-2xl space-y-14 text-lg">
          <section className="space-y-5">
            <h2 className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">Where it started</h2>
            <p>
              I grew up in Nepal with an interest in computers, electronics and programming, and in working out what was wrong when something stopped working. In 2020 that became my job. I joined Everest Mobile and Electronics, a repair shop in Ghorahi, and stayed for nearly four years.
            </p>
            <p>
              The days were full of slow laptops, broken screens, failed Windows installations and Wi-Fi that wouldn't connect. I repaired the devices, but I also spent a lot of time explaining. People wanted to know what had happened, and whether it would happen again. That is where I learned what support really is.
            </p>
            <p>
              In 2023 I volunteered as a computer instructor, teaching typing, Microsoft Office and some basic Python to classes of 30 or more beginners. It taught me patience, and how to explain one thing in several different ways.
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">Starting again in Canada</h2>
            <p>
              I moved to Canada in April 2024 and started a Computer Programming diploma at Georgian College at ILAC the following month. I finished it with a place on the Dean's List in all four semesters. Since June 2025 I have also worked in a busy banquet kitchen, which is good training in staying calm when everything is due at once.
            </p>
            <p>
              The diploma taught me how software is built. What I kept coming back to was the systems underneath it. I put together a Windows Server and Active Directory lab at home, and in October 2026 I joined NPower Canada's Junior IT Analyst Program to learn how support works at enterprise scale.
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-[clamp(2.3rem,3.6vw,3.4rem)] leading-none">What matters to me</h2>
            <p>
              Being responsible with other people's devices and data. Being honest about what I know and what I still need to look up. Being patient, especially with someone who is having a bad day because of a computer. And staying curious, because this field doesn't stand still.
            </p>
          </section>
        </div>

        <aside className="space-y-10 self-start lg:sticky lg:top-28" aria-label="Goals and facts">
          <div>
            <h2 className="text-[1.9rem]">Looking for now</h2>
            <ul className="mt-3">{profile.targetRoles.map((r) => <li key={r} className="border-b border-line py-2">{r}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-[1.9rem]">Growing toward</h2>
            <p className="mt-1.5 text-base text-muted">Longer-term interests, not current expertise.</p>
            <ul className="mt-2">{profile.futureInterests.map((r) => <li key={r} className="border-b border-line py-2 text-muted">{r}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-[1.9rem]">Languages</h2>
            <p className="mt-2">{profile.languages.join(", ")}</p>
          </div>
        </aside>
      </div>

      <section className="ink" aria-labelledby="approach">
        <div className="wrap section">
          <h2 id="approach" className="h2"><Rich text="How I work *through a problem*" /></h2>
          <ol className="mt-12 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map(([title, text]) => (
              <li key={title} className="tile">
                <h3 className="font-heading text-[2.2rem] leading-none font-normal">{title}</h3>
                <p className="mt-4 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="journey">
        <h2 id="journey" className="h2 mb-12"><Rich text="The route *so far*" /></h2>
        <CareerRoute />
        <p className="mt-10">There is more to me than IT. <Link to="/beyond/" className="link">See what I do beyond technology</Link>.</p>
      </section>
      <ContactBand />
    </>
  );
}
