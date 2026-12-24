import { useState } from "react";
import { Link } from "react-router";
import { highlightedSkills } from "../content/skills";

/** Large skill names that each lead to where the skill was used. */
export function SkillWall() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <p className="mx-auto mt-5 flex min-h-14 max-w-xl items-center justify-center text-lg text-muted" aria-hidden="true">
        {active === null ? "Choose a skill to see where I've used it." : highlightedSkills[active].proof}
      </p>
      <ul className="skill-wall mx-auto mt-6 flex max-w-[72rem] flex-wrap justify-center gap-x-[0.5em] font-heading text-[clamp(2.3rem,6.4vw,5.6rem)] leading-[1.14] font-light tracking-[-0.03em]" onPointerLeave={() => setActive(null)}>
        {highlightedSkills.map((skill, i) => (
          <li key={skill.name}>
            <Link to={skill.to} viewTransition onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
              {skill.name}<span className="sr-only">: {skill.proof}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
