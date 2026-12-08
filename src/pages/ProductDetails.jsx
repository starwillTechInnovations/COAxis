import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Download, FileText, Play } from "lucide-react";
import { products } from "../data/products";
import { trackEvent } from "../utils/analytics";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import EnquiryForm from "../components/EnquiryForm";
import VideoModal from "../components/VideoModal";
import OptimizedImage from "../components/OptimizedImage";
import NotFound from "./NotFound";

export default function ProductDetails() {
  const { category, productSlug } = useParams();
  const product = products.find(
    (p) => p.slug === productSlug && (!category || p.categorySlug === category)
  );

  const [activeImage, setActiveImage] = useState(
    product ? product.gallery?.[0] || product.image : ""
  );
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (product) {
      setActiveImage(product.gallery?.[0] || product.image);
      trackEvent("view_item", {
        item_id: product.id,
        item_name: product.name,
        item_category: product.categoryName,
      });
    }
  }, [product]);

  if (!product) {
    return <NotFound />;
  }

  const related = products
    .filter((p) => p.slug !== product.slug && p.categorySlug === product.categorySlug)
    .slice(0, 3);
  const fallbackRelated =
    related.length > 0 ? related : products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `GCC ${product.name}`,
    category: product.categoryName,
    description: product.overview,
    image: `https://www.gccworld.com${product.image}`,
    brand: { "@type": "Brand", name: "GCC" },
    manufacturer: { "@type": "Organization", name: "GCC World (Great Computer Corporation)" },
    url: `https://www.gccworld.com/products/${product.categorySlug}/${product.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.gccworld.com/" },
      { "@type": "ListItem", position: 2, name: "Products", item: "https://www.gccworld.com/products" },
      { "@type": "ListItem", position: 3, name: product.categoryName, item: `https://www.gccworld.com/products/${product.categorySlug}` },
      { "@type": "ListItem", position: 4, name: product.name, item: `https://www.gccworld.com/products/${product.categorySlug}/${product.slug}` },
    ],
  };

  const faqSchema =
    product.faqs && product.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: product.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <>
      <SeoMeta
        title={`${product.name} — ${product.categoryName}`}
        description={`${product.name} (${product.series}): ${product.shortDesc}`}
        image={product.image}
        schemas={[productSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])]}
      />

      <PageBanner
        eyebrow={product.series}
        title={product.name}
        description={product.shortDesc}
        breadcrumbs={[
          { label: "Products", path: "/products" },
          { label: product.categoryName, path: `/products/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <section className="section">
        <div className="container product-detail-hero">
          <div className="product-detail-sticky">
            <div className="gallery-main">
              <OptimizedImage
                src={activeImage}
                alt={`${product.name} ${product.categoryName} view`}
                loading="eager"
                width={800}
                height={500}
              />
            </div>
            {product.gallery && product.gallery.length > 1 && (
              <div className="gallery-thumbs" role="group" aria-label="Product image gallery">
                {product.gallery.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    className={`gallery-thumb ${activeImage === img ? "is-active" : ""}`}
                    onClick={() => setActiveImage(img)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <OptimizedImage src={img} alt="" width={88} height={58} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="badge badge--blue" style={{ marginBlockEnd: "0.75rem" }}>
              {product.categoryName}
            </span>
            <h2 className="section-title" style={{ marginBlockEnd: "0.85rem" }}>
              Product Overview
            </h2>
            <p style={{ color: "var(--muted-text)", fontSize: "1.02rem", marginBlockEnd: "1.4rem" }}>
              {product.overview}
            </p>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBlockEnd: "0.75rem" }}>
              Key Features
            </h3>
            <ul style={{ display: "grid", gap: "0.6rem", marginBlockEnd: "1.65rem" }}>
              {product.keyFeatures.map((feat) => (
                <li key={feat} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.95rem" }}>
                  <CheckCircle2 size={18} style={{ color: "var(--electric)", flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Button href="#product-quote-form" variant="primary" size="md">
                <FileText size={16} aria-hidden="true" />
                Request a Quote
              </Button>
              <Button
                variant="orange"
                size="md"
                onClick={() =>
                  setActiveVideo({
                    title: product.videoTitle || `${product.name} Demonstration`,
                    category: product.categoryName,
                    machine: product.name,
                    thumbnail: product.image,
                    summary: product.overview,
                  })
                }
              >
                <Play size={16} aria-hidden="true" />
                Demonstration Video
              </Button>
              <Button
                href={product.brochureUrl}
                download
                variant="outline"
                size="md"
                onClick={() => trackEvent("file_download", { file_name: product.brochureUrl, product: product.name })}
              >
                <Download size={16} aria-hidden="true" />
                Brochure (PDF)
              </Button>
              <Button
                href={product.manualUrl}
                download
                variant="outline"
                size="md"
                onClick={() => trackEvent("file_download", { file_name: product.manualUrl, product: product.name })}
              >
                <Download size={16} aria-hidden="true" />
                Manual / Guide (PDF)
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container detail-split">
          <div>
            <h2 className="section-title" style={{ marginBlockEnd: "1.1rem" }}>
              Technical Specifications &amp; Architecture
            </h2>
            <table className="spec-table">
              <caption className="visually-hidden">{product.name} Specifications</caption>
              <tbody>
                {product.specs.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="sidebar-card">
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBlockEnd: "0.5rem" }}>
                Supported Materials
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {product.supportedMaterials.map((m) => (
                  <span key={m} className="badge badge--blue">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBlockEnd: "0.5rem" }}>
                Target Applications
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {product.applications.map((a) => (
                  <span key={a} className="badge badge--orange">
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <Button to={`/products/${product.categorySlug}`} variant="outline" size="sm">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to {product.categoryName}
            </Button>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ marginBlockEnd: "1.25rem" }}>
            Frequently Asked Questions
          </h2>
          <div className="faq-list">
            {product.faqs.map((faq) => (
              <article key={faq.q} className="faq-item">
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <h2 className="section-title" style={{ marginBlockEnd: "1.5rem" }}>
            Related GCC Systems
          </h2>
          <div className="products-grid">
            {fallbackRelated.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="product-quote-form">
        <div className="container">
          <div className="enquiry-grid">
            <div className="enquiry-aside">
              <div>
                <span className="badge badge--orange" style={{ marginBlockEnd: "0.75rem" }}>
                  Product Quote Request
                </span>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.55rem", color: "var(--dark-text)", marginBlockEnd: "0.6rem" }}>
                  Configure {product.name} for Your Facility
                </h2>
                <p style={{ color: "var(--muted-text)", fontSize: "0.94rem" }}>
                  Request regional pricing, official full specification sheets, rotary/exhaust
                  accessories, or material sample testing.
                </p>
              </div>
              <div style={{ fontSize: "0.86rem", color: "var(--muted-text)" }}>
                Selected Model: <strong>{product.name}</strong> ({product.categoryName})
              </div>
            </div>

            <div>
              <h3 id="product-enquiry-heading" style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", marginBlockEnd: "1.1rem" }}>
                Request Quote — {product.name}
              </h3>
              <EnquiryForm
                defaultCategory={product.categoryName}
                defaultModel={product.name}
                headingId="product-enquiry-heading"
              />
            </div>
          </div>
        </div>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
