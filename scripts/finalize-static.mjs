import { readFile, writeFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import { approvedProjects } from "../app/content/projects.ts";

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
