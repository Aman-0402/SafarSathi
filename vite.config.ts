import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import { recover } from "./recover";

// Content Security Policy, added to the built page only (the dev server needs inline scripts).
const csp: Plugin = {
  name: "csp",
  apply: "build",
  transformIndexHtml: () => [{
    tag: "meta",
    injectTo: "head-prepend",
    attrs: {
      "http-equiv": "Content-Security-Policy",
      content: "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'",
    },
  }],
};

// Preload the main font file, and each page's hero photo, so neither waits for the script to run.
const heroes: Record<string, string> = { home: "hero", main: "s3", about: "s4", gallery: "s6", contact: "s6" };
const preload: Plugin = {
  name: "preload",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler(html, ctx) {
      const tags: { tag: string; injectTo: "head"; attrs: Record<string, string | boolean> }[] = [];
      const font = Object.keys(ctx.bundle ?? {}).find((f) => /sora-latin-wght-normal.*\.woff2$/.test(f));
      if (font) tags.push({ tag: "link", injectTo: "head", attrs: { rel: "preload", as: "font", type: "font/woff2", href: `/SafarSathi/${font}`, crossorigin: "" } });
      const pageName = /data-page="(\w+)"/.exec(html)?.[1] ?? "home";
      const hero = heroes[pageName];
      // Home has a phone-sized hero photo, so each size is preloaded only where it is used.
      const sized: [string, string?][] = pageName === "home" ? [["hero-m", "(max-width: 47.99rem)"], ["hero", "(min-width: 48rem)"]] : [[hero]];
      for (const [name, media] of sized) tags.push({ tag: "link", injectTo: "head", attrs: { rel: "preload", as: "image", type: "image/webp", href: `/SafarSathi/photos/${name}.webp`, fetchpriority: "high", ...(media ? { media } : {}) } });
      return tags;
    },
  },
};

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /SafarSathi/.
  base: command === "build" ? "/SafarSathi/" : "/",
  plugins: [recover(), react(), tailwindcss(), csp, preload],
  // One HTML file per page. All of them load the same script, which picks the page from data-page.
  build: {
    rollupOptions: {
      input: {
      home: fileURLToPath(new URL("./index.html", import.meta.url)),
      rides: fileURLToPath(new URL("./rides/index.html", import.meta.url)),
      about: fileURLToPath(new URL("./about/index.html", import.meta.url)),
      gallery: fileURLToPath(new URL("./gallery/index.html", import.meta.url)),
      contact: fileURLToPath(new URL("./contact/index.html", import.meta.url)),
      },
    },
  },
  server: { port: 5186 },
}));
