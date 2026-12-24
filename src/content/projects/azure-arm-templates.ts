import type { Project } from "../../types/content";

export default {
  slug: "azure-arm-templates",
  title: "Azure deployment with ARM templates",
  summary:
    "Microsoft Learn training in describing Azure infrastructure as a JSON file, so that a deployment can be repeated instead of clicked through.",
  category: "Home lab",
  type: "Guided training",
  status: "Completed",
  period: "October 2026",
  published: true,
  tech: ["Microsoft Azure", "ARM templates", "JSON"],
  cover: { diagram: "arm-template-deployment", alt: "Diagram of a JSON template being deployed to an Azure resource group" },
  objective:
    "Setting up cloud resources by hand is slow and hard to repeat. I took this Microsoft Learn module to understand infrastructure as code at its simplest: a file that describes what should exist, which Azure then creates.",
  architecture: {
    diagram: "arm-template-deployment",
    alt: "A JSON ARM template and its parameters are submitted to Azure Resource Manager, which validates them and creates the described resources in a resource group.",
    caption: "How an ARM template deployment works in general. This shows the concept covered in the module, not a production environment.",
  },
  results: ["Completed the Microsoft Learn module \"Deploy Azure infrastructure by using JSON ARM templates\" in October 2026."],
  lessons: [
    "A template describes the end result, not the steps to get there.",
    "Parameters let one template serve several deployments.",
  ],
  disclaimer: "This was guided training, and I am still learning Azure. It is not presented as production cloud experience.",
} satisfies Project;
