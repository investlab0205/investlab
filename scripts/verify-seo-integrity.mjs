import fs from "node:fs";
import path from "node:path";

const START_MS = Date.now();
const OUT_DIR = path.resolve(process.cwd(), "out");
const SITE_ORIGIN = "https://myinvestlab.app";

const BARE_PATH_RE =
  /(?:"|\\")(\/(?:rankings|guides|compare|screener|tools|regression)(?:\/[^"\\<>\s]*)?)(?:"|\\")/g;
const INTERNAL_HREF_RE = /href="(\/(?:zh-hk|en)[^"#?]*)"/g;
const CANONICAL_RE = /<link\s+rel="canonical"\s+href="([^"]+)"/i;
const NOINDEX_RE = /<meta\s+name="robots"\s+content="[^"]*noindex/i;
const SITEMAP_LOC_RE = /<loc>([^<]+)<\/loc>/g;

function walkHtmlFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(fullPath, results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(fullPath);
    }
  }
  return results;
}

function routePathToFile(routePath) {
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  return clean === ""
    ? path.join(OUT_DIR, "index.html")
    : path.join(OUT_DIR, clean, "index.html");
}

function toRel(fullPath) {
  return path.relative(OUT_DIR, fullPath).replace(/\\/g, "/");
}

if (!fs.existsSync(OUT_DIR)) {
  console.error(`SEO integrity check FAILED: output directory not found (${OUT_DIR}).`);
  process.exit(1);
}

const errors = [];
const allHtmlFiles = walkHtmlFiles(OUT_DIR).filter((file) => {
  const base = path.basename(file);
  return base !== "404.html" && base !== "_not-found.html";
});

let internalLinksChecked = 0;
const existingCache = new Map();
function existsCached(filePath) {
  if (!existingCache.has(filePath)) {
    existingCache.set(filePath, fs.existsSync(filePath));
  }
  return existingCache.get(filePath);
}

// 1, 2 & 4: Scan every exported HTML page
for (const file of allHtmlFiles) {
  const rel = toRel(file);
  const html = fs.readFileSync(file, "utf8");

  // 1. Bare locale-less route leaks (attributes + reassembled Next.js RSC script payloads)
  const normalizedHtml = html.replace(
    /"\]\)<\/script><script>self\.__next_f\.push\(\[1,"/g,
    ""
  );
  BARE_PATH_RE.lastIndex = 0;
  let match;
  const leaked = new Set();
  while ((match = BARE_PATH_RE.exec(normalizedHtml)) !== null) {
    leaked.add(match[1]);
  }
  for (const barePath of leaked) {
    errors.push(`[bare-path-leak] ${rel} -> ${barePath}`);
  }

  // 2. Broken internal localized links
  INTERNAL_HREF_RE.lastIndex = 0;
  while ((match = INTERNAL_HREF_RE.exec(html)) !== null) {
    const href = match[1];
    internalLinksChecked++;
    const targetFile = routePathToFile(href);
    if (!existsCached(targetFile)) {
      errors.push(`[broken-link] ${rel} -> ${href}`);
    }
  }

  // 4. Canonical & noindex hygiene on localized pages
  if (rel.startsWith("zh-hk/") || rel.startsWith("en/")) {
    const canonMatch = CANONICAL_RE.exec(html);
    if (!canonMatch) {
      errors.push(`[missing-canonical] ${rel}`);
    } else if (!canonMatch[1].startsWith(`${SITE_ORIGIN}/`)) {
      errors.push(`[bad-canonical] ${rel} -> ${canonMatch[1]}`);
    }

    if (NOINDEX_RE.test(html)) {
      errors.push(`[unexpected-noindex] ${rel}`);
    }
  }
}

// 3. Sitemap integrity
const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
let sitemapUrlCount = 0;
if (!fs.existsSync(sitemapPath)) {
  errors.push("[sitemap-missing] out/sitemap.xml not found");
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
  SITEMAP_LOC_RE.lastIndex = 0;
  let match;
  while ((match = SITEMAP_LOC_RE.exec(sitemapXml)) !== null) {
    const url = match[1].trim();
    sitemapUrlCount++;
    if (url.startsWith("http://")) {
      errors.push(`[sitemap-http] ${url}`);
    } else if (!url.startsWith(`${SITE_ORIGIN}/`)) {
      errors.push(`[sitemap-bad-origin] ${url}`);
    } else {
      const routePath = url.slice(SITE_ORIGIN.length);
      const targetFile = routePathToFile(routePath);
      if (!existsCached(targetFile)) {
        errors.push(`[sitemap-404] ${url}`);
      }
    }
  }
  if (sitemapUrlCount === 0) {
    errors.push("[sitemap-empty] out/sitemap.xml has 0 <loc> URLs");
  }
}

// 5. Cloudflare _redirects check
const redirectsPath = path.join(OUT_DIR, "_redirects");
if (!fs.existsSync(redirectsPath)) {
  errors.push("[redirects-missing] out/_redirects not found");
} else {
  const redirectsText = fs.readFileSync(redirectsPath, "utf8");
  const requiredRules = [
    "/screener /zh-hk/screener/ 301",
    "/rankings/* /zh-hk/rankings/:splat 301",
    "/guides/* /zh-hk/guides/:splat 301",
    "/compare/* /zh-hk/compare/:splat 301",
  ];
  for (const rule of requiredRules) {
    if (!redirectsText.includes(rule)) {
      errors.push(`[redirects-missing-rule] ${rule}`);
    }
  }
}

const elapsedSec = ((Date.now() - START_MS) / 1000).toFixed(2);

if (errors.length > 0) {
  console.error(`SEO integrity check FAILED with ${errors.length} issue(s) (${elapsedSec}s):`);
  for (const err of errors.slice(0, 40)) {
    console.error(`  - ${err}`);
  }
  if (errors.length > 40) {
    console.error(`  ... and ${errors.length - 40} more`);
  }
  process.exit(1);
}

console.log(
  `SEO integrity check PASSED: ${allHtmlFiles.length} HTML pages, ${internalLinksChecked} internal links, ${sitemapUrlCount} sitemap URLs, 0 leaked bare paths, 0 broken links (${elapsedSec}s)`
);
