import type { Project } from "../../types/content";

export default {
  slug: "service-desk-simulation",
  title: "IT service desk simulation",
  summary:
    "Ongoing practice in working a support ticket from first contact to closure, with an emphasis on asking good questions and writing useful notes.",
  category: "Home lab",
  type: "Practical exercise",
  status: "Ongoing",
  period: "2026",
  published: true,
  featured: true,
  tech: ["Ticket intake", "Troubleshooting", "Documentation", "Escalation"],
  cover: { diagram: "service-desk-workflow", alt: "Workflow of a support ticket from intake to closure" },
  objective:
    "At the repair counter, the customer and the device were both in front of me. On a service desk, the ticket has to carry all of that. These exercises practise the structure around a fix: what to ask, what to record, and when to pass it on.",
  architecture: {
    diagram: "service-desk-workflow",
    alt: "A ticket moves from intake to identifying the problem, gathering information and troubleshooting. If resolved, the resolution is documented and the ticket is closed. If not, it is escalated with full notes.",
    caption: "The workflow I practise. Escalation is a normal outcome, as long as the next person gets everything already learned.",
  },
  steps: [
    { title: "Take in the ticket", detail: "Record who is affected and what they are trying to do, in their own words." },
    { title: "Identify the problem", detail: "Separate the symptom that was reported from the fault that might be causing it." },
    { title: "Gather information", detail: "Ask what changed, when it started and who else is affected." },
    { title: "Troubleshoot", detail: "Test one thing at a time, starting with the simplest explanation." },
    { title: "Document the resolution", detail: "Write down what was tried and what worked, so it can be repeated." },
    { title: "Escalate or close", detail: "Escalate with full notes when it is beyond scope. Otherwise, resolve and close the ticket." },
  ],
  future: ["Publish anonymized examples of completed practice tickets"],
} satisfies Project;
