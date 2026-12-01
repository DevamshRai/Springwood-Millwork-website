import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("contact", "routes/contact.tsx"),
  route("services", "routes/services.tsx"),
  route("projects", "routes/projects.tsx"),
  route("projects/:slug", "routes/project-detail.tsx"),
  route("about", "routes/about.tsx"),
  route("our-process", "routes/our-process.tsx"),
  route("404", "routes/not-found.tsx", { id: "routes/explicit-not-found" }),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
