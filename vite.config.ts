import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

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
  plugins: [tailwindcss(), reactRouter(), contactPreview],
  preview: { host: "127.0.0.1" },
});
