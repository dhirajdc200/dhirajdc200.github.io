import { Link } from "react-router";
import type { ProjectCardData } from "../utils/content";
import { ContentImage } from "./ContentImage";
import { Diagram } from "./Diagram";
import { StatusLabel } from "./StatusLabel";

/** Large corner cuts, taken in turn so neighbouring pictures differ. */
const shapes = ["rounded-tl-[clamp(4rem,12vw,11rem)]", "rounded-br-[clamp(4rem,12vw,11rem)]", "rounded-tr-[clamp(4rem,12vw,11rem)]"];

interface Props {
  project: ProjectCardData;
  level?: 2 | 3;
  priority?: boolean;
  /** Position in the list, which decides the corner cut. */
  index?: number;
  className?: string;
  /** Shape of the picture frame. */
  frame?: string;
  sizes?: string;
}

export function ProjectCard({ project, level = 3, priority, index = 0, className = "", frame = "aspect-[4/3]", sizes = "(min-width: 640px) 46vw, 90vw" }: Props) {
  const Heading = `h${level}` as const;
  const zoom = "transition-transform duration-[900ms] ease-out group-hover:scale-105";
  return (
    <article className={`group relative ${className}`} data-cursor="Open">
      <div className={`frame relative flex items-center overflow-hidden bg-plate ring-1 ring-line ring-inset ${frame} ${shapes[index % 3]}`}>
        {"diagram" in project.cover ? (
          <Diagram name={project.cover.diagram} alt="" priority={priority} className={`p-[7%] ${zoom}`} />
        ) : (
          <ContentImage image={{ ...project.cover.image, alt: "" }} sizes={sizes} priority={priority} className={`parallax absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover object-top ${zoom}`} />
        )}
      </div>
      <Heading className="mt-6 font-heading text-[clamp(2.1rem,3.4vw,3.1rem)] leading-none font-normal tracking-[-0.025em]">
        {/* The link stretches over the whole card. */}
        <Link to={`/projects/${project.slug}/`} prefetch="intent" viewTransition className="decoration-1 underline-offset-[0.18em] group-hover:italic group-hover:underline after:absolute after:inset-0">{project.title}</Link>
      </Heading>
      <p className="mt-3 max-w-lg text-muted">{project.summary}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
        <StatusLabel status={project.status} />
        <span className="text-[0.9375rem] text-muted">{project.type}</span>
        {!project.published && <DraftBadge />}
      </div>
    </article>
  );
}

/** Appears only in development. */
export function DraftBadge() {
  return <span className="bg-signal px-3 py-0.5 text-sm font-semibold text-bg">Draft, not public</span>;
}
