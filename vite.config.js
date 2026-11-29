import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        about: resolve(root, "about.html"),
        manufactures: resolve(root, "manufactures.html"),
        projects: resolve(root, "projects.html"),
        beneficiaries: resolve(root, "beneficiaries.html"),
        contact: resolve(root, "contact.html")
      }
    }
  }
});
