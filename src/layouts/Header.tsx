import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { ThemeToggle } from "../components/ThemeToggle";
import { profile } from "../content/profile";
import { journalNav, navigation, type NavItem } from "../content/site";

const [first, ...last] = profile.name.split(" ");

/** A round menu button that stays in reach, and the full-screen menu it opens. */
export function Header({ hasJournal }: { hasJournal: boolean }) {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = hasJournal ? [...navigation.slice(0, 2), journalNav, ...navigation.slice(2)] : navigation;
  const close = () => menu.current?.close();

  useEffect(close, [pathname]);

  // Moves the button away while scrolling down on narrow screens, and back on the way up.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - last) < 8) return;
      button.current?.toggleAttribute("data-away", scrollY > last && scrollY > 120);
      last = scrollY;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const isCurrent = (item: NavItem) => [item, ...(item.group ?? [])].some((i) => pathname.startsWith(i.to.replace(/\/$/, "")));
  const round = "menu-button fixed top-3 right-3 z-40 grid size-16 place-items-center rounded-full bg-accent text-[0.8125rem] font-semibold tracking-[0.08em] text-on-accent uppercase transition-transform duration-300 hover:scale-110 sm:top-6 sm:right-6 sm:size-[4.75rem]";

  return (
    <header className="site relative z-30">
      <div className="wrap flex h-[5.5rem] items-center justify-between gap-6 !pr-24 sm:h-28 sm:!pr-32">
        <Link to="/" viewTransition onClick={close} className="font-heading text-[1.9rem] leading-none font-medium tracking-[-0.03em]">{first} <em>{last.join(" ")}</em></Link>
        <div className="flex items-center gap-7">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-8">
              {items.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} prefetch="intent" viewTransition aria-current={isCurrent(item) ? "true" : undefined} className="tab">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>

      <button ref={button} type="button" data-needs-js aria-haspopup="dialog" aria-label="Open menu" onClick={() => menu.current?.showModal()} className={round}>Menu</button>

      <dialog ref={menu} id="menu" aria-label="Menu" className="menu ink">
        <button type="button" aria-label="Close menu" onClick={close} className={round}>Close</button>
        <div className="wrap grid min-h-full content-center gap-x-16 gap-y-12 py-24 lg:grid-cols-[1.7fr_1fr]">
          <nav aria-label="Menu">
            <ul className="space-y-3 sm:space-y-4">
              {[...items, { label: "Resume", to: "/resume/" } as NavItem].map((item) => (
                <li key={item.to} className="flex flex-wrap items-baseline gap-x-8">
                  <Link to={item.to} viewTransition onClick={close} className="font-heading text-[clamp(2.9rem,min(8vw,11.5svh),6.25rem)] leading-[0.95] tracking-[-0.03em] transition-colors hover:text-accent hover:italic">{item.label}</Link>
                  {item.group && (
                    <ul className="flex flex-wrap gap-x-6">
                      {item.group.slice(1).map((sub) => (
                        <li key={sub.to}><Link to={sub.to} viewTransition onClick={close} className="tab">{sub.label}</Link></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="self-end text-muted">
            <p className="max-w-xs">{profile.availability.show ? profile.availability.text : profile.location}</p>
            <ul className="mt-5">
              {profile.email && <li><a href={`mailto:${profile.email}`} className="tab">{profile.email}</a></li>}
              <li><a href={profile.links.linkedin} className="tab">LinkedIn</a></li>
              <li><a href={profile.links.github} className="tab">GitHub</a></li>
            </ul>
          </div>
        </div>
      </dialog>
      <div aria-hidden="true" className="progress"><span /></div>
    </header>
  );
}
