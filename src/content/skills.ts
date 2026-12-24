import type { SkillGroup, SkillLevel } from "../types/content";

/** Order and wording of the four evidence levels. */
export const skillLevels: { id: SkillLevel; label: string; description: string }[] = [
  { id: "work", label: "Used at work", description: "Done for real customers, day to day." },
  { id: "practice", label: "Practised hands-on", description: "Built or configured in my home lab and projects." },
  { id: "coursework", label: "Studied", description: "Covered in my programming diploma." },
  { id: "learning", label: "Learning now", description: "Part of my current training or self-study." },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "IT support",
    summary: "Finding the fault, fixing it, and explaining it clearly.",
    skills: {
      work: [
        "Hardware and software troubleshooting",
        "Windows 10 and Windows 11",
        "Computer installation and configuration",
        "Component replacement",
        "Antivirus installation and updates",
        "Customer technical support",
        "Plain-language technical communication",
      ],
      practice: ["Incident troubleshooting", "Ticket documentation"],
      learning: ["Remote support fundamentals", "Escalation workflows"],
    },
  },
  {
    name: "Systems and infrastructure",
    summary: "The server side of a sign-in problem.",
    skills: {
      practice: [
        "Windows Server 2025",
        "Active Directory Domain Services",
        "User account management",
        "DNS",
        "Ubuntu Linux",
        "VirtualBox",
        "PowerShell basics",
        "Command-line tools",
      ],
      learning: ["Microsoft 365 fundamentals", "Microsoft Entra ID", "Group Policy"],
    },
  },
  {
    name: "Networking",
    summary: "Working through a connection one layer at a time.",
    skills: {
      work: ["Wi-Fi and connectivity troubleshooting", "Networking hardware"],
      practice: ["TCP/IP", "IPv4 addressing", "Static network configuration", "SSH"],
      learning: ["DHCP", "RDP fundamentals"],
    },
  },
  {
    name: "Programming and development",
    summary: "Enough to build tools, and to understand the software I support.",
    skills: {
      practice: [
        "JavaScript",
        "HTML5 and CSS3",
        "Bootstrap",
        "Node.js and Express.js",
        "REST APIs",
        "Python and Flask",
        "Java",
        "SQL",
        "PostgreSQL and SQLite",
        "Git and GitHub",
      ],
      coursework: ["C#", "ASP.NET Core MVC", "Kotlin"],
    },
  },
  {
    name: "Cloud and automation",
    summary: "Early, deliberate steps.",
    skills: {
      practice: ["ARM template training exercises", "AI-assisted development"],
      coursework: ["Cloud computing concepts"],
      learning: ["Microsoft Azure fundamentals", "Scripting and automation"],
    },
  },
];

/** The short list on the homepage: the skill, where it was used, and the page that shows it. */
export const highlightedSkills = [
  { name: "Windows 10/11 support", proof: "Installed, repaired and explained for customers at Everest Mobile and Electronics.", to: "/experience/" },
  { name: "Hardware repair", proof: "Replaced the OLED screen in a VivoBook laptop.", to: "/projects/vivobook-oled-replacement/" },
  { name: "Windows Server 2025", proof: "Built a Server Core domain controller in my home lab.", to: "/projects/active-directory-home-lab/" },
  { name: "Active Directory", proof: "Created the dhirajlab.local forest and its user accounts.", to: "/projects/active-directory-home-lab/" },
  { name: "DNS and TCP/IP", proof: "Set up DNS and static addressing for the lab network.", to: "/projects/active-directory-home-lab/" },
  { name: "PowerShell basics", proof: "Checked the lab's domain configuration.", to: "/projects/active-directory-home-lab/" },
  { name: "Linux and SSH", proof: "Connected Windows to Ubuntu with SSH keys.", to: "/projects/windows-linux-ssh/" },
  { name: "VirtualBox", proof: "Fixed a virtual machine that wouldn't start.", to: "/projects/active-directory-home-lab/" },
  { name: "Python", proof: "Introduced beginners to it at Megha Computer Institute.", to: "/experience/" },
  { name: "JavaScript", proof: "Wrote a REST API with Node.js and Express.", to: "/projects/movie-rest-api/" },
  { name: "SQL", proof: "Wrote the MySQL data layer for a Java grading application.", to: "/projects/student-grading-system/" },
  { name: "Git", proof: "Published a team website with GitHub Pages.", to: "/projects/dishhome-website/" },
];
