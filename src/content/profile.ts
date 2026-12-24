/** Who you are. Change a value here and it updates everywhere on the site. */
export const profile = {
  name: "Dhiraj DC",
  title: "IT Support & Technology Professional",
  tagline: "Solving technical problems. Building practical solutions. Always learning.",
  location: "Toronto, Ontario, Canada",
  origin: "Ghorahi, Dang, Nepal",
  languages: ["English", "Nepali", "Hindi"],

  /** Shown on the homepage. Set `show` to false when you are not looking. */
  availability: {
    show: true,
    text: "Open to IT support roles in Toronto and across Canada",
  },

  /** Words between *asterisks* are shown in italics. */
  intro:
    "I spent *nearly four years* at a repair counter in Nepal, fixing computers and *explaining the fix* to the person who needed it back. Now I'm based in Toronto with a Computer Programming diploma, building hands-on skills in *IT infrastructure* and system administration.",

  /**
   * Your public email. Used for the email links, the copy button and the
   * resume. Set it to null to remove it from the whole site.
   */
  email: "dhirajdc200@gmail.com" as string | null,

  links: {
    linkedin: "https://www.linkedin.com/in/dhirajdc200/",
    github: "https://github.com/dhirajdc200",
  },

  /** Roles you are looking for now. */
  targetRoles: [
    "IT Support Technician",
    "Technical Support Specialist",
    "Help Desk or Service Desk Analyst",
    "Desktop Support Technician",
    "Junior IT Analyst",
    "Junior Systems Administrator",
    "Application Support Specialist",
  ],

  /** Longer-term directions. Always shown separately from current skills. */
  futureInterests: [
    "System administration",
    "Cloud computing",
    "IT automation",
    "Python development",
    "Data analytics and business intelligence",
    "AI and machine learning",
  ],

  resume: {
    file: "/resume/Dhiraj-DC-Resume.pdf",
    summary:
      "IT support candidate with nearly four years of hands-on hardware repair, Windows troubleshooting and customer-facing technical support. Computer Programming graduate (Dean's List, all four semesters) with a Windows Server and Active Directory home lab, currently training in NPower Canada's Junior IT Analyst Program.",
  },
};
