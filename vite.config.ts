import { createReadStream, existsSync } from "node:fs";
import { extname } from "node:path";
import { approvedProjects } from "./app/content/projects.ts";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin, type PreviewServer } from "vite";

function installDemoImages(server: Pick<PreviewServer, "middlewares">) {
  server.middlewares.use((request, response, next) => {
    const asset = request.url?.match(/^\/__demo\/((?:kitchen|reception|built-ins)-(?:800|1600)\.webp)(?:\?.*)?$/)?.[1];
    if (!asset || !["GET", "HEAD"].includes(request.method ?? "")) return next();

    // Keep illustrative photos outside the static production output.
    const file = createReadStream(new URL(`./docs/demo-images/${asset}`, import.meta.url));
    file.once("error", next);
    file.once("open", () => {
      response.setHeader("Content-Type", "image/webp");
      response.setHeader("Cache-Control", "public, max-age=3600");
      if (request.method === "HEAD") {
        file.destroy();
        response.end();
      } else {
        file.pipe(response);
      }
    });
  });
}

const demoImages: Plugin = {
  name: "springwood-local-demo-images",
  configureServer: installDemoImages,
  configurePreviewServer: installDemoImages,
};

const staticPreview: Plugin = {
  name: "springwood-static-preview",
  configurePreviewServer(server) {
    const routes = new Set(["/", "/contact", "/services", "/projects", "/about", "/our-process", ...approvedProjects.map(({ href }) => href)]);
    server.middlewares.use((request, response, next) => {
      if (!["GET", "HEAD"].includes(request.method ?? "")) return next();
      // React Router also creates a preview server while prerendering, before the error file exists.
      if (!existsSync(new URL("./build/client/404.html", import.meta.url))) return next();
      const url = new URL(request.url ?? "/", "http://localhost");
      const path = url.pathname.replace(/\/$/, "") || "/";
      if (path.startsWith("/assets/") || path.startsWith("/__demo/") || (extname(path) && path !== "/404.html" && !request.headers.accept?.includes("text/html"))) return next();
      if (routes.has(path)) {
        request.url = path === "/" ? `/${url.search}` : `${path}/${url.search}`;
        return next();
      }
      const file = createReadStream(new URL("./build/client/404.html", import.meta.url));
      file.once("error", next);
      file.once("open", () => {
        response.statusCode = 404;
        response.setHeader("Content-Type", "text/html; charset=utf-8");
        if (request.method === "HEAD") {
          file.destroy();
          response.end();
        } else {
          file.pipe(response);
        }
      });
    });
  },
};

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), staticPreview, demoImages],
  server: { headers: { "X-Robots-Tag": "noindex" } },
  preview: { host: "127.0.0.1", headers: { "X-Robots-Tag": "noindex" } },
});
