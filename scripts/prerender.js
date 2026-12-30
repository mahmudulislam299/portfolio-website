// Runs after `vite build` and the SSR build of src/entry-server.jsx: renders
// the app to HTML and puts it inside <div id="root"> in dist/index.html, so the
// page's text is there before JavaScript runs (search engines, link previews).
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const { render } = await import(pathToFileURL("dist-ssr/entry-server.js").href);
const file = "dist/index.html";
const html = readFileSync(file, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in ${file}`);
const app = render();
writeFileSync(file, html.replace(marker, () => `<div id="root">${app}</div>`));
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerender: wrote ${(app.length / 1024).toFixed(0)} KB of HTML into ${file}`);
