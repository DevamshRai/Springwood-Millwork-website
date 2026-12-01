import { useLocation } from "react-router";
import { approvedProjects } from "../content/projects";
import { publicRoutePaths, serializeJsonLd, verifiedBusinessData } from "../seo";

export function SiteSeo() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  if (![...publicRoutePaths, ...approvedProjects.map((project) => project.href)].some((publicPath) => publicPath === path)) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(verifiedBusinessData()) }} />;
}
