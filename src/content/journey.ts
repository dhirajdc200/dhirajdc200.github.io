import type { JourneyStop } from "../types/content";

/** The route on the homepage and About page, in order. */
export const journey: JourneyStop[] = [
  { when: "2020", place: "Nepal", title: "The repair counter", detail: "Joined Everest Mobile and Electronics in Ghorahi and learned support by doing it." },
  { when: "2022", place: "Nepal", title: "IT diploma", detail: "Studied computing fundamentals, programming and databases while working." },
  { when: "2023", place: "Nepal", title: "Teaching beginners", detail: "Volunteered as a computer instructor for classes of about 30 to 35 students." },
  { when: "2024", place: "Canada", title: "Moved to Canada", detail: "Arrived in April and started the Computer Programming diploma in Toronto." },
  { when: "2025", place: "Canada", title: "Finished the diploma", detail: "Completed Georgian College at ILAC on the Dean's List every semester." },
  { when: "2026", place: "Canada", title: "Training for IT support", detail: "Built an Active Directory lab and joined NPower Canada's Junior IT Analyst Program." },
];

export const nextStop = { when: "Next", title: "An IT support role", detail: "Help desk, service desk or desktop support, in Toronto or anywhere in Canada." };
