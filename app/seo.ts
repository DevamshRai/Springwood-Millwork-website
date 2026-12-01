import type { MetaDescriptor } from "react-router";
import { release } from "./config/release.ts";

export type SeoReleaseConfig = typeof release;
export type SeoPage = {
  title: string;
  description: string;
  path: string;
  unavailable?: boolean;
};

export const publicRoutePaths = ["/", "/services", "/projects", "/about", "/our-process", "/contact"] as const;

export function canonicalUrl(path: string, config: SeoReleaseConfig = release): string | null {
  if (!config.origin) return null;
  const origin = new URL(config.origin);
  if (origin.protocol !== "https:" || origin.origin !== config.origin) throw new Error("SEO requires a validated HTTPS origin.");
  if (!/^\/(?!\/)[^?#\\]*$/.test(path) || path.split("/").some((part) => part === "." || part === "..")) {
    throw new Error("SEO requires a local route path without query, fragment or traversal.");
  }
  return `${origin.origin}${path === "/" ? "/" : path.replace(/\/+$/, "")}`;
}

export function createSeoMeta(page: SeoPage, config: SeoReleaseConfig = release): MetaDescriptor[] {
  const canonical = page.unavailable ? null : canonicalUrl(page.path, config);
  const image = config.socialImage && canonical ? canonicalUrl(config.socialImage, config) : null;
  const indexable = config.environment === "production" && !!config.origin && config.indexingEnabled && !page.unavailable;
  return [
    { title: page.title },
    { name: "description", content: page.description },
    { name: "robots", content: indexable ? "index, follow" : "noindex" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.description },
    { property: "og:site_name", content: "Springwood Millwork" },
    { property: "og:locale", content: "en_CA" },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
    { name: "twitter:title", content: page.title },
    { name: "twitter:description", content: page.description },
    ...(canonical ? [
      { tagName: "link" as const, rel: "canonical", href: canonical },
      { property: "og:url", content: canonical },
    ] : []),
    ...(image ? [
      { property: "og:image", content: image },
      { name: "twitter:image", content: image },
    ] : []),
  ];
}

export function verifiedBusinessData(config: SeoReleaseConfig = release) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Springwood Millwork",
    address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "Ontario", addressCountry: "CA" },
    areaServed: { "@type": "Place", name: "Greater Toronto Area" },
    ...(config.origin ? { url: canonicalUrl("/", config) } : {}),
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function createRobotsTxt(config: SeoReleaseConfig = release): string {
  if (config.environment !== "production" || !config.indexingEnabled || !config.origin) return "User-agent: *\nDisallow: /\n";
  return `User-agent: *\nAllow: /\nDisallow: /404\nDisallow: /form-definition.html\nSitemap: ${canonicalUrl("/sitemap.xml", config)}\n`;
}

export function createSitemapXml(paths: readonly string[], config: SeoReleaseConfig = release): string {
  const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  const urls = config.environment === "production" && config.indexingEnabled && config.origin
    ? [...new Set(paths)].filter((path) => path !== "/404").map((path) => `<url><loc>${escapeXml(canonicalUrl(path, config)!)}</loc></url>`).join("")
    : "";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`;
}
