/** Website settings: address, search text and navigation. */
export const site = {
  /** Your live address, with no slash at the end. Change it if you add a custom domain. */
  url: "https://dhirajdc200.github.io",
  name: "Dhiraj DC",
  language: "en-CA",
  description:
    "Dhiraj DC is an IT support and technology professional in Toronto. Hands-on troubleshooting experience, a Windows Server and Active Directory home lab, and software projects.",
  /** Theme for first-time visitors: "dark" or "light". */
  defaultTheme: "light" as "dark" | "light",
};

export interface NavItem {
  label: string;
  to: string;
  /** Related pages, shown as tabs at the top of each page in the group. */
  group?: { label: string; to: string }[];
}

export const navigation: NavItem[] = [
  { label: "Home lab", to: "/lab/" },
  { label: "Projects", to: "/projects/" },
  {
    label: "Experience",
    to: "/experience/",
    group: [
      { label: "Work experience", to: "/experience/" },
      { label: "Skills", to: "/skills/" },
      { label: "Education and certifications", to: "/education/" },
    ],
  },
  {
    label: "About",
    to: "/about/",
    group: [
      { label: "About me", to: "/about/" },
      { label: "Beyond technology", to: "/beyond/" },
    ],
  },
  { label: "Contact", to: "/contact/" },
];

/** Joins the menu by itself once the first journal article is published. */
export const journalNav: NavItem = { label: "Journal", to: "/journal/" };
