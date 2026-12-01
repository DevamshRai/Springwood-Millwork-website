import { createReadStream } from "node:fs";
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

const contactPreview: Plugin = {
  name: "springwood-contact-preview",
  configurePreviewServer(server) {
    server.middlewares.use((request, _response, next) => {
      // The static build writes contact/index.html. Preserve the public URL in preview.
      request.url = request.url?.replace(/^\/contact(?=\?|$)/, "/contact/");
      next();
    });
  },
};

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), contactPreview, demoImages],
  preview: { host: "127.0.0.1" },
});
