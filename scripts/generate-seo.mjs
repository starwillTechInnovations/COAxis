import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { products, productCategories } from "../src/data/products.js";
import { applications } from "../src/data/applications.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const SITE_URL = (process.env.VITE_SITE_URL || "https://www.gccworld.com").replace(/\/$/, "");
const TODAY = new Date().toISOString().split("T")[0];

const staticRoutes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/products", changefreq: "weekly", priority: "0.95" },
  { path: "/applications", changefreq: "weekly", priority: "0.90" },
  { path: "/showcase", changefreq: "monthly", priority: "0.85" },
  { path: "/showcase-videos", changefreq: "monthly", priority: "0.80" },
  { path: "/success-stories", changefreq: "monthly", priority: "0.80" },
  { path: "/technology", changefreq: "monthly", priority: "0.85" },
  { path: "/knowledge-base", changefreq: "weekly", priority: "0.85" },
  { path: "/support", changefreq: "monthly", priority: "0.80" },
  { path: "/downloads", changefreq: "weekly", priority: "0.80" },
  { path: "/about", changefreq: "monthly", priority: "0.80" },
  { path: "/news", changefreq: "weekly", priority: "0.80" },
  { path: "/contact", changefreq: "monthly", priority: "0.85" },
  { path: "/product-enquiry", changefreq: "monthly", priority: "0.85" },
  { path: "/distributor-registration", changefreq: "monthly", priority: "0.75" },
];

const categoryRoutes = productCategories.map((cat) => ({
  path: `/products/${cat.slug}`,
  changefreq: "weekly",
  priority: "0.90",
}));

const productRoutes = products.map((p) => ({
  path: `/products/${p.categorySlug}/${p.slug}`,
  changefreq: "monthly",
  priority: "0.85",
}));

const applicationRoutes = applications.map((a) => ({
  path: `/applications/${a.slug}`,
  changefreq: "monthly",
  priority: "0.85",
}));

const allRoutes = [
  ...staticRoutes,
  ...categoryRoutes,
  ...productRoutes,
  ...applicationRoutes,
];

const urlEntries = allRoutes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

const robotsTxt = `# robots.txt for GCC World
User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf8");

console.log(`Generated sitemap.xml (${allRoutes.length} URLs) and robots.txt for ${SITE_URL}`);
