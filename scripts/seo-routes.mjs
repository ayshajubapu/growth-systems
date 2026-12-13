// Per-route SEO route registry for prerendering and sitemap generation.
// Note: actual <title>, <meta>, <link rel="canonical">, and JSON-LD are rendered
// by each React route via react-helmet-async during SSR prerendering.

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = "https://smartpixel.in";

function blogRoutes() {
  const file = resolve(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "posts.ts");
  const src = readFileSync(file, "utf8");
  const re = /slug:\s*"([^"]+)"/g;
  const out = [];
  const seen = new Set();
  let m;
  while ((m = re.exec(src))) {
    const slug = m[1];
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push({ path: `/blog/${slug}` });
  }
  if (!out.length) throw new Error("[seo-routes] no blog posts parsed from src/data/posts.ts");
  return out;
}

function caseStudyRoutes() {
  const file = resolve(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "caseStudies.ts");
  const src = readFileSync(file, "utf8");
  const re = /slug:\s*"([^"]+)"/g;
  const out = [];
  const seen = new Set();
  let m;
  while ((m = re.exec(src))) {
    const slug = m[1];
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push({ path: `/case-studies/${slug}` });
  }
  if (!out.length) throw new Error("[seo-routes] no case studies parsed from src/data/caseStudies.ts");
  return out;
}

const AREAS = [
  "pallavaram",
  "tambaram",
  "chrompet",
  "guindy",
  "t-nagar",
  "saidapet",
  "nungambakkam",
  "chitlapakkam",
];

/** @type {Array<{path:string, indexable?:boolean, inSitemap?:boolean}>} */
export const routes = [
  { path: "/" },
  { path: "/services" },
  { path: "/our-work" },
  { path: "/about" },
  { path: "/contact" },
  { path: "/blog" },
  { path: "/privacy-policy", inSitemap: false },
  { path: "/terms", inSitemap: false },
  { path: "/backlinks", indexable: false, inSitemap: false },
  { path: "/seo-checklist", indexable: false, inSitemap: false },
  { path: "/case-studies" },
  ...caseStudyRoutes(),

  // Service pages
  { path: "/seo-services-chennai" },
  { path: "/local-seo-services-chennai" },
  { path: "/ecommerce-website-chennai" },
  { path: "/whatsapp-automation-chennai" },
  { path: "/services/web-design-chennai" },
  { path: "/services/web-app-development" },
  { path: "/services/mobile-app-development" },
  { path: "/services/digital-marketing-chennai" },

  // Web Design location pages
  ...AREAS.map((slug) => ({ path: `/web-design-${slug}` })),

  // SEO location pages
  ...AREAS.map((slug) => ({ path: `/seo-services-${slug}` })),

  // Ecommerce location pages
  ...AREAS.map((slug) => ({ path: `/ecommerce-website-${slug}` })),

  // Blog posts
  ...blogRoutes(),
];
