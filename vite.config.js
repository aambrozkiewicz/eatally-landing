import { resolve } from "node:path";
import { defineConfig } from "vite";
import { blogPages, renderBlog } from "./src/blog/render.js";
import { contactDialog } from "./src/contact-dialog.js";
import { productPages } from "./src/product/pages.js";
import { productDirectory, renderProduct } from "./src/product/render.js";
import { footer, header, pageMetadata, pricingPath } from "./src/site.js";

const pricingFile = "cennik/index.html";
const pricingMetadata = {
  path: pricingPath,
  title: "Cennik Eatally – abonament dla cateringu i restauracji",
  description: "Sprawdź cenę abonamentu Eatally, jego zakres, spotkanie wdrożeniowe oraz koszt podłączenia własnej domeny.",
};

const pages = [
  ...blogPages.map(page => ({ ...page, marker: "blog", render: renderBlog })),
  ...productPages.map(page => ({ ...page, marker: "product", render: renderProduct })),
];
const entryFile = file => resolve(import.meta.dirname, file);
const entries = new Map(pages.map(page => [entryFile(page.file), page]));

const canonicalPaths = new Map([...pages.map(page => page.path), pricingPath].map(path => [path.slice(0, -1), path]));

function redirectToCanonical(server) {
  server.middlewares.use((request, response, next) => {
    const url = new URL(request.url, "http://localhost");
    const path = canonicalPaths.get(url.pathname);
    if (!path) return next();

    response.writeHead(308, { Location: path + url.search });
    response.end();
  });
}

export default defineConfig({
  plugins: [{
    name: "eatally-static-pages",
    configureServer: redirectToCanonical,
    configurePreviewServer: redirectToCanonical,
    transformIndexHtml: {
      order: "pre",
      handler(html, context) {
        const page = entries.get(context.filename);
        if (page) {
          const { head, body } = page.render(page);
          return html.replace(`<!-- ${page.marker}:head -->`, () => head)
            .replace(`<!-- ${page.marker}:page -->`, () => body);
        }
        if (context.filename === entryFile(pricingFile)) {
          return html.replace("<!-- pricing:head -->", () => pageMetadata(pricingMetadata))
            .replace("<!-- site:header -->", () => header(pricingPath))
            .replace("<!-- site:footer -->", () => footer(pricingPath))
            .replace("<!-- contact:dialog -->", () => contactDialog());
        }
        if (context.filename !== entryFile("index.html")) return html;
        return html.replace("<!-- contact:dialog -->", () => contactDialog())
          .replace("<!-- site:header -->", () => header("/"))
          .replace("<!-- site:footer -->", () => footer("/"))
          .replace("<!-- product:directory -->", () => productDirectory());
      },
    },
  }],
  build: {
    rollupOptions: {
      input: {
        main: entryFile("index.html"),
        pricing: entryFile(pricingFile),
        ...Object.fromEntries(pages.map(page => [page.path.slice(1, -1), entryFile(page.file)])),
      },
    },
  },
});
