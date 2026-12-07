import React from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Download } from "lucide-react";
import { productCategories, products } from "../data/products";
import { trackEvent } from "../utils/analytics";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import OptimizedImage from "../components/OptimizedImage";
import NotFound from "./NotFound";

export default function ProductCategory() {
  const { category } = useParams();
  const catObj = productCategories.find((c) => c.slug === category);

  if (!catObj) {
    return <NotFound />;
  }

  const categoryModels = products.filter((p) => p.categorySlug === catObj.slug);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.gccworld.com/" },
      { "@type": "ListItem", position: 2, name: "Products", item: "https://www.gccworld.com/products" },
      { "@type": "ListItem", position: 3, name: catObj.name, item: `https://www.gccworld.com/products/${catObj.slug}` },
    ],
  };

  return (
    <>
      <SeoMeta
        title={`${catObj.name} — Industrial Laser &amp; Cutting Systems`}
        description={`${catObj.name}: ${catObj.purpose} ${catObj.shortDescription}`}
        image={catObj.image}
        schemas={[breadcrumbSchema]}
      />

      <PageBanner
        eyebrow="Product Division"
        title={catObj.name}
        description={catObj.purpose}
        breadcrumbs={[
          { label: "Products", path: "/products" },
          { label: catObj.name },
        ]}
      />

      <section className="section">
        <div className="container detail-split">
          <div>
            <div className="gallery-main" style={{ marginBlockEnd: "1.5rem" }}>
              <OptimizedImage src={catObj.image} alt={catObj.name} loading="eager" width={960} height={600} />
            </div>
            <h2 className="section-title" style={{ marginBlockEnd: "0.75rem" }}>
              Division Overview
            </h2>
            <p style={{ color: "var(--muted-text)", fontSize: "1.03rem" }}>
              {catObj.shortDescription}
            </p>
          </div>

          <aside className="sidebar-card">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--navy)" }}>
              Supported Materials
            </h3>
            <ul style={{ display: "grid", gap: "0.6rem" }}>
              {catObj.supportedMaterials.map((mat) => (
                <li key={mat} style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", fontSize: "0.92rem" }}>
                  <CheckCircle2 size={17} style={{ color: "var(--electric)", flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                  <span>{mat}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "grid", gap: "0.65rem", marginBlockStart: "0.5rem" }}>
              <Button
                href={catObj.brochureUrl}
                download
                variant="primary"
                size="md"
                onClick={() => trackEvent("file_download", { file_name: catObj.brochureUrl, category: catObj.name })}
              >
                <Download size={16} aria-hidden="true" />
                Download Division Overview (PDF)
              </Button>
              <Button
                to={`/contact?category=${encodeURIComponent(catObj.name)}`}
                variant="outline"
                size="md"
              >
                Request Division Pricing
              </Button>
              <Button to="/products" variant="ghost" size="sm">
                <ArrowLeft size={15} aria-hidden="true" />
                All Product Divisions
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <h2 className="section-title" style={{ marginBlockEnd: "0.5rem" }}>
            {catObj.name} Models
          </h2>
          <p style={{ color: "var(--muted-text)", marginBlockEnd: "2rem" }}>
            Representative GCC configurations in the {catObj.name} division. Additional regional
            models and bed sizes are configurable through GCC World.
          </p>

          <div className="products-grid-4">
            {categoryModels.map((model) => (
              <ProductCard key={model.id} product={model} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
