// Full-HTML SSR postbuild prerenderer:
// Uses Vite's SSR bundle (dist-ssr/entry-server.js) to render every route's
// full React DOM + react-helmet-async <head> tags into static HTML files,
// plus dist/404.html and a clean sitemap.xml.

import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { routes, SITE } from "./seo-routes.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = join(ROOT, "dist");
const SSR_ENTRY = join(ROOT, "dist-ssr", "entry-server.js");
const TEMPLATE_PATH = join(DIST, "index.html");

if (!existsSync(TEMPLATE_PATH)) {
  console.error("[prerender] dist/index.html not found — did vite build run?");
  process.exit(1);
}
if (!existsSync(SSR_ENTRY)) {
  console.error("[prerender] dist-ssr/entry-server.js not found — did vite build --ssr run?");
  process.exit(1);
}

const template = readFileSync(TEMPLATE_PATH, "utf8");
const { render } = await import(pathToFileURL(SSR_ENTRY).href);

function stripDefaultHeadTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/i, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/i, "")
    .replace(/<meta\s+property="og:(type|url|title|description)"[^>]*>\s*/gi, "")
    .replace(/<meta\s+name="twitter:(url|title|description)"[^>]*>\s*/gi, "");
}

function injectRoute(appHtml, helmet, routePath) {
  const canonical = `${SITE}${routePath === "/" ? "/" : routePath.replace(/\/+$/, "")}`;
  let headBase = stripDefaultHeadTags(template);

  const helmetTitle = helmet.title.toString();
  const helmetMeta = helmet.meta.toString();
  let helmetLink = helmet.link.toString();
  const helmetScript = helmet.script.toString();

  // Ensure every non-404 route has a self-referencing canonical if Helmet didn't emit one
  if (routePath !== "/404" && !/rel="canonical"/i.test(helmetLink)) {
    helmetLink += `<link rel="canonical" href="${canonical}" />`;
  }

  // If Helmet emitted its own robots meta, strip the template's default robots meta
  if (/name="robots"/i.test(helmetMeta)) {
    headBase = headBase.replace(/<meta\s+name="robots"[^>]*>\s*/i, "");
  }

  const headInject = [helmetTitle, helmetMeta, helmetLink, helmetScript]
    .filter(Boolean)
    .join("\n    ");

  let out = headBase.replace("</head>", `    ${headInject}\n  </head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return out;
}

let count = 0;
const seen = new Set();
const sitemapUrls = [];
const today = new Date().toISOString().slice(0, 10);

for (const route of routes) {
  if (seen.has(route.path)) continue;
  seen.add(route.path);

  const { html: appHtml, helmet } = await render(route.path);
  const fullHtml = injectRoute(appHtml, helmet, route.path);

  if (route.path === "/") {
    writeFileSync(TEMPLATE_PATH, fullHtml, "utf8");
  } else {
    const outDir = join(DIST, route.path.replace(/^\//, ""));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "index.html"), fullHtml, "utf8");
  }

  const isNoindex = route.indexable === false || /noindex/i.test(helmet.meta.toString());
  if (!isNoindex && route.inSitemap !== false) {
    const loc = `${SITE}${route.path === "/" ? "/" : route.path.replace(/\/+$/, "")}`;
    sitemapUrls.push(loc);
  }
  count++;
}

// Emit real 404.html for unknown routes
const notFound = await render("/__not_found__");
const notFoundHtml = injectRoute(notFound.html, notFound.helmet, "/404");
writeFileSync(join(DIST, "404.html"), notFoundHtml, "utf8");

// Generate clean sitemap.xml (only indexable, canonical, 200-status URLs)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;
writeFileSync(join(DIST, "sitemap.xml"), sitemapXml, "utf8");
writeFileSync(join(ROOT, "public", "sitemap.xml"), sitemapXml, "utf8");

// Clean up temporary SSR build folder
rmSync(join(ROOT, "dist-ssr"), { recursive: true, force: true });

console.log(`[prerender] wrote ${count} full-HTML static pages + 404.html + sitemap.xml (${sitemapUrls.length} URLs)`);
