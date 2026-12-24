import type { ReactNode } from "react";
import { NavLink, useLocation } from "react-router";
import { navigation } from "../content/site";
import { Rich } from "./Rich";

/** Title area for inner pages, with tabs when the page belongs to a group. */
export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  const { pathname } = useLocation();
  const group = navigation.find((item) => item.group?.some((g) => g.to === pathname || g.to === `${pathname}/`))?.group;
  return (
    <div className="wrap pt-20 pb-16 sm:pt-32 sm:pb-24">
      <h1 className="h1 words-in max-w-6xl"><Rich text={title} /></h1>
      <div className="mt-10 lg:ml-[33%]">
        {intro && <p className="lede enter" style={{ "--d": "100ms" } as React.CSSProperties}>{intro}</p>}
        {group && (
          <nav aria-label="Related pages" className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
            {group.map((item) => <NavLink key={item.to} to={item.to} end viewTransition className="tab">{item.label}</NavLink>)}
          </nav>
        )}
        {children}
      </div>
    </div>
  );
}
