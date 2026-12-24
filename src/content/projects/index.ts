import type { Project } from "../../types/content";
import activeDirectory from "./active-directory-home-lab";
import ssh from "./windows-linux-ssh";
import serviceDesk from "./service-desk-simulation";
import azure from "./azure-arm-templates";
import vivobook from "./vivobook-oled-replacement";
import movieApi from "./movie-rest-api";
import grading from "./student-grading-system";
import dishhome from "./dishhome-website";
import payTracker from "./biweekly-pay-tracker";
import portfolioApi from "./express-portfolio-api";

/** Every project, in the order it appears on the site. */
export const allProjects: Project[] = [
  activeDirectory,
  ssh,
  serviceDesk,
  azure,
  payTracker,
  movieApi,
  dishhome,
  grading,
  portfolioApi,
  vivobook,
];

/** Lab topics to explore next. Shown as planned, never as finished work. */
export const plannedLabs = [
  "Group Policy and Organizational Units",
  "Microsoft Entra ID",
  "Microsoft 365 administration",
  "PowerShell automation",
  "Network troubleshooting scenarios",
  "Linux administration",
];
