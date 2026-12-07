import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "../utils/analytics";

const SITE_ORIGIN = "https://www.gccworld.com";

function upsertMeta(selector, createAttrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    Object.entries(createAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Manages unique page titles, meta descriptions, robots directives, canonical URLs,
 * Open Graph + Twitter Card tags, JSON-LD structured data, and GA4 page_view tracking.
 */
export default function SeoMeta({
  title,
  description,
  image = "/images/hero/hero-laser-operation.jpg",
  type = "website",
  noindex = false,
  schemas = [],
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;
    const fullTitle = title ? `${title} | GCC World` : "GCC World — Industrial Laser Systems";
    const resolvedImage = image.startsWith("http") ? image : `${SITE_ORIGIN}${image}`;

    document.title = fullTitle;

    // Robots
    upsertMeta(
      'meta[name="robots"]',
      { name: "robots" },
      noindex ? "noindex, follow" : "index, follow"
    );

    // Canonical URL
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    if (description) {
      upsertMeta('meta[name="description"]', { name: "description" }, description);
      upsertMeta('meta[property="og:description"]', { property: "og:description" }, description);
      upsertMeta('meta[name="twitter:description"]', { name: "twitter:description" }, description);
    }

    // Open Graph
    upsertMeta('meta[property="og:type"]', { property: "og:type" }, type);
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name" }, "GCC World");
    upsertMeta('meta[property="og:title"]', { property: "og:title" }, fullTitle);
    upsertMeta('meta[property="og:url"]', { property: "og:url" }, canonicalUrl);
    upsertMeta('meta[property="og:image"]', { property: "og:image" }, resolvedImage);

    // Twitter Cards
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card" }, "summary_large_image");
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, fullTitle);
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, resolvedImage);

    // Remove previous route JSON-LD schemas
    document.head
      .querySelectorAll('script[data-gcc-schema="true"]')
      .forEach((node) => node.remove());

    // Inject route-specific JSON-LD schemas
    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "GCC World (Great Computer Corporation)",
      url: SITE_ORIGIN,
      logo: `${SITE_ORIGIN}/logo/gcc-mark.svg`,
      foundingDate: "1989-04",
      address: {
        "@type": "PostalAddress",
        addressRegion: "New Taipei City",
        addressCountry: "TW",
      },
    };

    const allSchemas = [orgSchema, ...schemas];
    allSchemas.forEach((schemaObj) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-gcc-schema", "true");
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });

    trackPageView(cleanPath, fullTitle);
  }, [title, description, image, type, noindex, pathname, schemas]);

  return null;
}
