import type { Project } from "../../types/content";

export default {
  slug: "vivobook-oled-replacement",
  title: "ASUS VivoBook OLED screen replacement",
  summary:
    "Replacing a damaged OLED display, from researching a compatible part to sorting out an external monitor fault.",
  category: "Hardware",
  type: "Personal repair",
  status: "Completed",
  period: "October 2026",
  published: true,
  tech: ["Laptop repair", "Parts research", "Display troubleshooting"],
  cover: { diagram: "laptop-display-path", alt: "Diagram of the display path inside a laptop" },
  objective:
    "The OLED panel on an ASUS VivoBook was damaged. The goal was to find a part that would actually fit, replace it, and get the laptop's displays working again.",
  architecture: {
    diagram: "laptop-display-path",
    alt: "The laptop's graphics output feeds two separate paths: a display cable to the internal OLED panel, and an external port to a monitor.",
    caption: "The internal panel and an external monitor take separate paths from the graphics hardware, so each has to be checked on its own.",
  },
  steps: [
    { title: "Research the part", detail: "Looked into compatible OLED panels before ordering." },
    { title: "Replace the panel", detail: "Removed the damaged display and fitted the replacement." },
    { title: "Troubleshoot the external display", detail: "Worked through an issue with the laptop's external monitor output." },
  ],
  results: ["The damaged OLED display was replaced."],
  lessons: ["Time spent on part compatibility is part of the repair."],
} satisfies Project;
