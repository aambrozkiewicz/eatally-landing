import { resolve } from "node:path";
import { defineConfig } from "vite";
import { blogPages, renderBlog } from "./src/blog/render.js";
import { contactDialog } from "./src/contact-dialog.js";

export default defineConfig({
  plugins: [{
    name: "eatally-blog",
    transformIndexHtml: {
      order: "pre",
      handler(html, context) {
        html = html.replace("<!-- contact:dialog -->", contactDialog());
        const page = blogPages.find(page => context.filename === resolve(import.meta.dirname, page.file));
        if (!page) return html;
        const rendered = renderBlog(page);
        return html.replace("<!-- blog:head -->", rendered.head).replace("<!-- blog:page -->", rendered.body);
      },
    },
  }],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        ...Object.fromEntries(blogPages.map((page, index) => [`blog-${index}`, resolve(import.meta.dirname, page.file)])),
      },
    },
  },
});
