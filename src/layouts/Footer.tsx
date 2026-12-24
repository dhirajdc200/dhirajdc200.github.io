import { Link } from "react-router";
import { profile } from "../content/profile";
import { journalNav, navigation } from "../content/site";

export function Footer({ hasJournal, year }: { hasJournal: boolean; year: number }) {
  const pages = [
    ...navigation.flatMap((item) => item.group ?? [item]),
    ...(hasJournal ? [journalNav] : []),
    { label: "Resume", to: "/resume/" },
  ];
  const link = "inline-flex min-h-11 items-center hover:text-text hover:underline underline-offset-4 sm:min-h-9";
  return (
    <footer className="site bg-tint">
      <div className="wrap grid gap-10 pt-14 pb-6 md:grid-cols-[1.3fr_1.5fr_0.7fr]">
        <div>
          <p className="font-heading text-[2.2rem] leading-none tracking-[-0.03em]">{profile.name}</p>
          <p className="mt-4 max-w-xs">{profile.tagline}</p>
          <p className="mt-4">{profile.location}</p>
        </div>
        <nav aria-label="All pages">
          <ul className="gap-x-8 sm:columns-2">
            {pages.map((page) => (
              <li key={page.to}><Link to={page.to} viewTransition className={link}>{page.label}</Link></li>
            ))}
          </ul>
        </nav>
        <ul>
          <li><a href={profile.links.linkedin} className={link}>LinkedIn</a></li>
          <li><a href={profile.links.github} className={link}>GitHub</a></li>
          {profile.email && <li><a href={`mailto:${profile.email}`} className={link}>Email</a></li>}
        </ul>
      </div>
      <p className="wrap pt-12 pb-10 text-[0.9375rem]">© {year} {profile.name}</p>
    </footer>
  );
}
