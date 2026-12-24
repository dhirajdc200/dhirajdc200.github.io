import type { ImageAsset } from "../types/content";

export interface Interest {
  title: string;
  detail: string;
}

/** Creative and future interests. Kept apart from professional skills on purpose. */
export const interests: { heading: string; items: Interest[] }[] = [
  {
    heading: "Making things",
    items: [
      { title: "Drone videography", detail: "Seeing familiar places from an angle you can't walk to." },
      { title: "Blender and 3D animation", detail: "Modelling and animating scenes from scratch." },
      { title: "Video production", detail: "Planning, shooting and editing digital content." },
    ],
  },
  {
    heading: "Following closely",
    items: [
      { title: "Practical AI", detail: "Where artificial intelligence helps with everyday work, and where it doesn't." },
      { title: "Workflow automation", detail: "Handing repetitive steps to a script." },
      { title: "AI-assisted development", detail: "Using AI tools to build software while understanding what they produce." },
      { title: "Data analytics and machine learning", detail: "A future learning interest, not a current skill." },
    ],
  },
];

/** Add your own drone stills, renders and so on. The gallery appears when this list has items. */
export const gallery: ImageAsset[] = [];

/** YouTube or Vimeo embed links, or files in /public. Appears when this list has items. */
export const videos: { title: string; src: string }[] = [];
