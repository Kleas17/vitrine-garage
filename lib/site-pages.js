const fs = require("fs");
const path = require("path");

const SITE_URL = "https://www.garagemartinlyon.fr";
const SITE_SOURCE_DIR = path.join(process.cwd(), "data");

const PAGE_DEFS = [
  { slug: "", file: "index.html" },
  { slug: "nos-services", file: "nos-services.html" },
  { slug: "reparation-diagnostic", file: "reparation-diagnostic.html" },
  { slug: "devis-tarifs", file: "devis-tarifs.html" },
  { slug: "le-garage", file: "le-garage.html" },
  { slug: "blog", file: "blog.html" },
  { slug: "blog-article", file: "blog-article.html" },
  { slug: "contact", file: "contact.html" },
  { slug: "mentions-legales", file: "mentions-legales.html" },
  { slug: "politique-confidentialite", file: "politique-confidentialite.html" },
  { slug: "404", file: "404.html" }
];

function getRoute(slug) {
  return slug ? `/${slug}` : "/";
}

function getPageDefBySlug(slug) {
  return PAGE_DEFS.find((page) => page.slug === slug) || null;
}

function extractFirst(input, regex) {
  return input.match(regex)?.[1]?.trim() || "";
}

function extractAll(input, regex) {
  return [...input.matchAll(regex)].map((match) => match[1].trim());
}

function rewriteHtmlRoutes(html) {
  return html
    .replace(
      /(href|src)=(["'])\/blog\/controle-technique-2026\.html\2/gi,
      '$1="/blog-article"'
    )
    .replace(/(href|src)=(["'])\.?\/?index\.html\2/gi, '$1="/"')
    .replace(
      /(href|src)=(["'])(?:\.\.\/|\.\/)?([a-z0-9-]+)\.html\2/gi,
      (_, attr, quote, slug) => `${attr}=${quote}/${slug}${quote}`
    );
}

function sanitizeBody(bodyHtml) {
  return rewriteHtmlRoutes(bodyHtml)
    .replace(/<script\b[^>]*src=["'][^"']*main\.js["'][^>]*>\s*<\/script>/gi, "")
    .replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, "");
}

function loadPageData(slug) {
  const pageDef = getPageDefBySlug(slug);

  if (!pageDef) {
    return null;
  }

  const filePath = path.join(SITE_SOURCE_DIR, pageDef.file);
  const html = fs.readFileSync(filePath, "utf8");
  const title = extractFirst(html, /<title>([\s\S]*?)<\/title>/i);
  const description = extractFirst(
    html,
    /<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const robots = extractFirst(
    html,
    /<meta\s+name=["']robots["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const ogTitle = extractFirst(
    html,
    /<meta\s+property=["']og:title["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const ogDescription = extractFirst(
    html,
    /<meta\s+property=["']og:description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const ogType = extractFirst(
    html,
    /<meta\s+property=["']og:type["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const ogImage = extractFirst(
    html,
    /<meta\s+property=["']og:image["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const twitterCard = extractFirst(
    html,
    /<meta\s+name=["']twitter:card["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const jsonLd = extractAll(
    html,
    /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  );
  const bodyHtml = sanitizeBody(extractFirst(html, /<body[^>]*>([\s\S]*?)<\/body>/i));
  const route = getRoute(slug);

  return {
    slug,
    route,
    title,
    description,
    robots,
    ogTitle,
    ogDescription,
    ogType,
    ogImage,
    twitterCard,
    jsonLd,
    canonical: `${SITE_URL}${route}`,
    bodyHtml
  };
}

module.exports = {
  PAGE_DEFS,
  SITE_URL,
  getPageDefBySlug,
  getRoute,
  loadPageData
};
