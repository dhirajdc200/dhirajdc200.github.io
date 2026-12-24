import type { Experience } from "../types/content";

/** Newest first within each weight. */
export const experience: Experience[] = [
  {
    role: "Technical Support & Customer Service Assistant",
    organization: "Everest Mobile and Electronics",
    location: "Ghorahi, Nepal",
    start: "2020-04",
    end: "2024-03",
    weight: "core",
    summary:
      "Front-line technical support in a retail electronics repair shop: diagnosing the problem with the customer in front of me, repairing the device, and making sure they understood what had happened.",
    facts: [
      { value: "30–40", label: "customers supported a day" },
      { value: "20–25", label: "devices repaired a week" },
      { value: "40–50", label: "transactions handled a day" },
    ],
    points: [
      "Diagnosed Windows, hardware, mobile device and connectivity problems on laptops, desktops and phones.",
      "Installed and reinstalled Windows, drivers, applications and antivirus software.",
      "Replaced components including screens, keyboards, batteries, speakers and RAM, and tested each device after the repair.",
      "Assembled desktop computers and set up monitors and peripherals.",
      "Resolved common Wi-Fi and network connectivity problems for customers.",
      "Explained technical problems and solutions in plain language to people without a technical background.",
      "Handled customer inquiries, product sales and payments alongside repair work.",
    ],
    published: true,
  },
  {
    role: "Volunteer Computer Instructor",
    organization: "Megha Computer Institute",
    location: "Ghorahi, Nepal",
    start: "2023-05",
    end: "2023-10",
    weight: "core",
    summary:
      "Taught beginners how to use a computer with confidence, which is much the same skill as walking someone through a fix over the phone.",
    facts: [{ value: "30–35", label: "students in a class" }],
    points: [
      "Taught computer fundamentals, Microsoft Office and typing.",
      "Introduced basic Python programming.",
      "Broke technical concepts and terminology into clear, step-by-step instructions.",
    ],
    published: true,
  },
  {
    role: "Cook, Banquet Operations",
    organization: "Palais Royale",
    location: "Toronto, Canada",
    start: "2025-06",
    end: "present",
    weight: "additional",
    summary:
      "My Canadian work experience: time-sensitive banquet service as part of a diverse kitchen team, where priorities change quickly and procedures matter.",
    points: [
      "Prioritize time-sensitive tasks under pressure during large events.",
      "Follow established procedures while keeping quality and detail consistent.",
      "Communicate clearly with team members and management to keep service on schedule.",
    ],
    published: true,
  },
];
