import type { Config } from "@react-router/dev/config";
import { approvedProjects } from "./app/content/projects.ts";

export default {
  ssr: false,
  prerender: ["/", "/contact", "/services", "/projects", "/about", "/our-process", "/404", ...approvedProjects.map(({ href }) => href)],
} satisfies Config;
