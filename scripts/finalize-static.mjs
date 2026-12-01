import { readFile, writeFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import { approvedProjects } from "../app/content/projects.ts";
import { loadEnv } from "vite";
import { resolveReleaseConfig } from "../app/config/release.ts";
import { createRobotsTxt, createSitemapXml, publicRoutePaths } from "../app/seo.ts";
import { inquiryFields, inquiryFormName, honeypotName } from "../app/features/inquiry/estimate-transport.ts";

// The package build uses Vite's production mode for local, staging and production releases.
const config = resolveReleaseConfig(loadEnv("production", process.cwd(), "VITE_"));

for (const project of approvedProjects) {
  for (const image of [project.image, ...project.gallery]) {
    const source = resolve("public", image.src.slice(1));
    if (!source.startsWith(resolve("public") + "/") && !source.startsWith(resolve("public") + "\\")) {
      throw new Error(`Project image escapes public directory: ${image.src}`);
    }
    await access(source);
  }
}

// A static error document must work at any URL without hydrating a different route's payload.
const errorPage = await readFile("build/client/404/index.html", "utf8");
const staticError = errorPage.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, "")
  .replace("<body>", '<body class="static-error">');
await writeFile("build/client/404.html", staticError);
console.log("Static 404 document generated with native navigation and no route-specific script payload.");

if (config.socialImage) {
  const imagePath = resolve("public", config.socialImage.slice(1));
  if (!imagePath.startsWith(resolve("public") + "/") && !imagePath.startsWith(resolve("public") + "\\")) throw new Error("Social image must remain inside public.");
  await access(imagePath);
}

let definition = await readFile("app/features/inquiry/static-form.html", "utf8");
const names = [...definition.matchAll(/<(?:input|textarea|select)\b[^>]*\bname="([^"]+)"/g)].map((match) => match[1]).sort();
const expected = ["form-name", honeypotName, ...inquiryFields].sort();
if (JSON.stringify(names) !== JSON.stringify(expected) || !definition.includes(`name="${inquiryFormName}"`)) throw new Error("Static inquiry fields do not match the transport contract.");
if (config.inquiryMode === "local") definition = definition.replace(' data-netlify="true"', "");
await writeFile("build/client/form-definition.html", `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Inquiry form definition</title></head><body>${definition}</body></html>`);
await writeFile("build/client/robots.txt", createRobotsTxt(config));
await writeFile("build/client/sitemap.xml", createSitemapXml([...publicRoutePaths, ...approvedProjects.map(({ href }) => href)], config));
const noindexHeader = config.indexingEnabled ? "" : "  X-Robots-Tag: noindex\n";
await writeFile("build/client/_headers", `/*\n${noindexHeader}  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/form-definition.html\n  X-Robots-Tag: noindex\n/404.html\n  X-Robots-Tag: noindex\n`);
console.log(`Release output prepared: ${config.environment}, indexing ${config.indexingEnabled ? "approved" : "disabled"}, inquiries ${config.inquiryMode}.`);
