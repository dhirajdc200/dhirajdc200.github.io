import type { Project } from "../../types/content";

export default {
  slug: "student-grading-system",
  title: "Student Grading System",
  summary:
    "A JavaFX desktop application for recording student grades and seeing them as charts, with a MySQL data layer written in JDBC.",
  category: "Software",
  type: "Academic project",
  status: "Completed",
  period: "March 2025",
  published: true,
  featured: true,
  tech: ["Java", "JavaFX", "SceneBuilder", "JDBC", "MySQL"],
  cover: {
    image: {
      name: "student-grading-dashboard",
      alt: "Dashboard with forms for adding students and grades, a student list, a bar chart and a pie chart",
      width: 766,
      height: 722,
    },
  },
  objective:
    "Build a desktop application with more than one screen, where entering data updates what the user sees straight away.",
  environment: [
    ["Language", "Java"],
    ["Interface", "JavaFX with FXML, laid out in SceneBuilder"],
    ["Database", "MySQL through JDBC"],
    ["Build tool", "Maven"],
  ],
  steps: [
    { title: "Screens", detail: "Separate FXML files describe the login and dashboard screens, and a shared method switches between them." },
    { title: "Dashboard", detail: "Adding a grade refreshes the table, the bar chart and the pie chart together." },
    { title: "Input checks", detail: "Empty fields and grades that are not numbers produce a clear message instead of a crash." },
    { title: "Data layer", detail: "Data access classes read and write students and grades in MySQL using prepared statements, which guard against SQL injection." },
  ],
  results: [
    "A working two-screen desktop application with live charts.",
    "A two-table schema that links each grade to its student and removes grades when a student is deleted.",
  ],
  screenshots: [
    {
      name: "student-grading-dashboard",
      alt: "Student Grading System dashboard with entry forms, a student list, a bar chart and a pie chart",
      caption: "The dashboard, with sample data.",
      width: 766,
      height: 722,
    },
  ],
  future: [
    "Connect the dashboard to the MySQL data layer, since it currently works with sample data in memory",
    "Replace the fixed demo login with stored, hashed credentials",
  ],
  links: { repo: "https://github.com/dhirajdc200/StudentGradingSystem" },
} satisfies Project;
