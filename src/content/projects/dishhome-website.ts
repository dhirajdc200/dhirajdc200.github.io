import type { Project } from "../../types/content";

export default {
  slug: "dishhome-website",
  title: "DishHome website concept",
  summary:
    "A responsive team project that reimagines how a television and internet provider could present its packages and services.",
  category: "Software",
  type: "Academic team project",
  status: "Completed",
  period: "March 2025",
  published: true,
  featured: true,
  tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "GitHub Pages"],
  cover: {
    image: {
      name: "dishhome-packages",
      alt: "Internet packages at three speeds, shown as cards with a tab for each type of service",
      width: 1440,
      height: 900,
    },
  },
  objective:
    "Design a customer-facing website where someone can compare internet and television packages, find answers and get in touch, on a phone as easily as on a desktop.",
  role: ["Developed as part of a collaborative student team."],
  environment: [
    ["Framework", "Bootstrap"],
    ["Starting point", "Selecao template by BootstrapMade"],
    ["Hosting", "GitHub Pages"],
  ],
  steps: [
    { title: "Packages", detail: "Internet, television and combined plans are grouped behind tabs, so visitors compare like with like." },
    { title: "Services and support", detail: "Services, company information and frequently asked questions each have their own section." },
    { title: "Feedback", detail: "Forms let visitors submit a review or get in touch." },
    { title: "Responsive layout", detail: "Navigation, tabs and package cards restack for small screens." },
  ],
  results: ["A complete responsive site, published on GitHub Pages."],
  screenshots: [
    { name: "dishhome-home", alt: "DishHome concept homepage with a red welcome banner and navigation", caption: "Homepage", width: 1440, height: 900 },
    { name: "dishhome-packages", alt: "Three internet packages with speeds and monthly prices", caption: "Package comparison", width: 1440, height: 900 },
    { name: "dishhome-mobile", alt: "The package section on a phone, with tabs stacked above the cards", caption: "The same section on a phone", width: 780, height: 1688 },
  ],
  lessons: ["Responsive design is a content decision first: what someone needs to see when there is only room for one thing."],
  disclaimer:
    "This is a student project for learning purposes. It is not affiliated with, commissioned by or endorsed by DishHome, whose name and logo belong to their owner.",
  links: {
    repo: "https://github.com/dhirajdc200/dishhome-website",
    live: "https://dhirajdc200.github.io/dishhome-website/",
  },
} satisfies Project;
