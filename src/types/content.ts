/** Shapes of everything in src/content. TypeScript will flag a missing or misspelled field. */

export type ProjectCategory = "Home lab" | "Software" | "Hardware";
export type ProjectStatus = "Completed" | "Ongoing" | "Planned";

export interface ImageAsset {
  /** Base name in public/images/projects, without size or extension (see docs/MAINTENANCE.md). */
  name: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface Project {
  /** Used in the URL: /projects/<slug>/ */
  slug: string;
  title: string;
  /** One or two sentences for cards and search results. */
  summary: string;
  category: ProjectCategory;
  /** For example "Personal home lab" or "Academic team project". */
  type: string;
  status: ProjectStatus;
  period?: string;
  /** false = visible only while running `npm run dev`, never in the public build. */
  published: boolean;
  /** Private note about what still needs checking. Never shown publicly. */
  reviewNote?: string;
  featured?: boolean;
  tech: string[];
  /** Either a screenshot or a diagram from /diagrams (file name without .svg). */
  cover: { image: ImageAsset } | { diagram: string; alt: string };
  objective: string;
  role?: string[];
  environment?: [label: string, value: string][];
  architecture?: { diagram: string; alt: string; caption: string };
  steps?: { title: string; detail: string }[];
  challenges?: { title: string; problem: string; action: string; result: string }[];
  results?: string[];
  code?: { title: string; code: string; note?: string }[];
  screenshots?: ImageAsset[];
  /** YouTube/Vimeo embed URL, or a file in /public. */
  videos?: { title: string; src: string }[];
  lessons?: string[];
  future?: string[];
  disclaimer?: string;
  links?: { repo?: string; live?: string; credential?: string };
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or "present" */
  end: string;
  /** "core" roles open by default; "additional" ones are shown more quietly. */
  weight: "core" | "additional";
  summary: string;
  facts?: { value: string; label: string }[];
  points: string[];
  published: boolean;
  reviewNote?: string;
}

export interface Education {
  program: string;
  institution?: string;
  location: string;
  dates: string;
  status: "Completed" | "In progress";
  highlight?: string;
  summary: string;
  topics: string[];
  published: boolean;
  reviewNote?: string;
}

export type CertificationStatus = "Completed" | "In progress" | "Planned";

export interface Certification {
  name: string;
  issuer: string;
  status: CertificationStatus;
  /** Date earned, for completed items. */
  date?: string;
  note?: string;
  /** Public verification link, or a file such as /certificates/name.pdf */
  url?: string;
  published: boolean;
  reviewNote?: string;
}

/** Where a skill comes from. This replaces percentage bars. */
export type SkillLevel = "work" | "practice" | "coursework" | "learning";

export interface SkillGroup {
  name: string;
  summary: string;
  skills: Partial<Record<SkillLevel, string[]>>;
}

export interface JourneyStop {
  when: string;
  place: "Nepal" | "Canada";
  title: string;
  detail: string;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  html: string;
}
