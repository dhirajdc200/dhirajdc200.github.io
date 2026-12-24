import type { Education } from "../types/content";

export const education: Education[] = [
  {
    program: "Junior IT Analyst Program",
    institution: "NPower Canada",
    location: "Toronto, Canada",
    dates: "October 2026 – January 2027 (expected)",
    status: "In progress",
    summary:
      "Weekday training in the daily work of an IT support team, from operating systems and networking to tickets, escalation and documentation.",
    topics: [
      "IT support and troubleshooting",
      "Windows and Linux",
      "Computer hardware",
      "TCP/IP, DNS and DHCP",
      "Active Directory",
      "System administration",
      "Technical documentation",
      "Ticket management and escalation",
      "Remote technical support",
      "Professional communication",
      "Agile methods",
    ],
    published: true,
  },
  {
    program: "Computer Programming Diploma",
    institution: "Georgian College at ILAC",
    location: "Toronto, Canada",
    dates: "May 2024 – December 2025, graduated June 2026",
    status: "Completed",
    highlight: "Dean's List in all four semesters",
    summary:
      "A programming diploma covering object-oriented development, web applications, databases, cloud and systems analysis.",
    topics: [
      "Object-oriented programming",
      "Java",
      "Python",
      "JavaScript, HTML and CSS",
      "ASP.NET Core MVC and C#",
      "Relational databases and SQL",
      "Cloud computing",
      "Android development with Kotlin",
      "Systems analysis",
      "Project management",
      "Networking fundamentals",
    ],
    published: true,
  },
  {
    program: "Diploma in Information Technology",
    location: "Nepal",
    dates: "2022 – 2023",
    status: "Completed",
    summary:
      "My foundation in computing: computer fundamentals, introductory programming, web pages and databases.",
    topics: [],
    published: true,
  },
];
