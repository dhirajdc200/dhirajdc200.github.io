import type { Certification } from "../types/content";

/**
 * To add a certification, copy one block and edit it.
 * Only use status "Completed" for something you have actually earned.
 */
export const certifications: Certification[] = [
  {
    name: "Google IT Support Certificate",
    issuer: "Google, on Coursera",
    status: "Completed",
    date: "December 2026",
    published: true,
  },
  { name: "CompTIA A+", issuer: "CompTIA", status: "In progress", published: true },
  { name: "Google AI Essentials", issuer: "Google, on Coursera", status: "In progress", published: true },
];
