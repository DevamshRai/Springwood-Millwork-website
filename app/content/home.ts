import type { PublishedProject } from "../components/project-gallery";

export const estimateHref = "/contact";

export const siteNav = [
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Our process" },
];

export const publishedProjects: readonly PublishedProject[] = [];

export const processSteps = [
  { title: "Tell us about the space", description: "Share the project type, location and what you need." },
  { title: "Manufacturing", description: "We make the cabinetry or millwork for your project." },
  { title: "Installation", description: "We fit the finished pieces on site." },
];

export const services = [
  {
    title: "Custom cabinetry",
    description: "Cabinetry sized for the room and what you need to store.",
    illustration: { name: "built-ins", height: 1067 },
  },
  {
    title: "Architectural millwork",
    description: "Custom woodwork fitted to the surrounding interior.",
  },
  {
    title: "Installation",
    description: "On-site fitting for cabinetry and millwork.",
  },
  {
    title: "Residential kitchens",
    description: "Kitchen cabinetry planned around everyday use.",
    illustration: { name: "kitchen", height: 2400 },
  },
  {
    title: "Reception desks and counters",
    description: "Custom desks and counters for commercial interiors.",
    illustration: { name: "reception", height: 900 },
  },
];
