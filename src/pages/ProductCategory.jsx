import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Download, FileText } from "lucide-react";
import { productCategories, products } from "../data/products";
import { trackEvent } from "../utils/analytics";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";
import NotFound from "./NotFound";

const NEW_MODEL_SLUGS = new Set(["piolas", "spirit-gls-hybrid-pro", "spirit-ls-pro", "e200s", "jaguar-6", "asc-350"]);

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
          <div className="section-heading" style={{ marginBlockEnd: "1.35rem" }}>
            <div>
              <div className="section-eyebrow">Official Lineup &amp; Specifications</div>
              <h2 className="section-title">{catObj.name} Models</h2>
              <p className="section-subtitle">
                Representative GCC configurations in the {catObj.name} division. Select any machine
                to inspect full capabilities or request regional pricing.
              </p>
            </div>
          </div>

          <div className="gcc-spec-list">
            {categoryModels.map((model) => {
              const isNew = NEW_MODEL_SLUGS.has(model.slug);
              return (
                <article key={model.id} className="gcc-spec-row">
                  <Link
                    to={`/products/${model.categorySlug}/${model.slug}`}
                    className="gcc-spec-row__media"
                    aria-label={`View ${model.name} specifications`}
                  >
                    {isNew && <span className="gcc-spec-row__new">NEW</span>}
                    <OptimizedImage
                      src={model.image}
                      alt={`${model.name} — ${model.categoryName} by GCC`}
                      loading="lazy"
                      width={520}
                      height={360}
                    />
                  </Link>

                  <div className="gcc-spec-row__info">
                    <div className="gcc-spec-row__top">
                      <div className="gcc-spec-row__head">
                        <span className="badge badge--blue">{model.series}</span>
                        <Link
                          to={`/products/${model.categorySlug}/${model.slug}`}
                          className="gcc-spec-row__title-link"
                        >
                          <h3>{model.name}</h3>
                        </Link>
                      </div>
                      <p className="gcc-spec-row__summary">{model.shortDesc}</p>
                    </div>

                    <div className="gcc-spec-row__main">
                      <div className="gcc-spec-row__spec-label">Specification</div>
                      <div className="gcc-spec-row__grid">
                        {model.specs.map((spec) => (
                          <div key={spec.label} className="gcc-spec-row__cell">
                            <div className="gcc-spec-row__txt">{spec.label}</div>
                            <div className="gcc-spec-row__val">{spec.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="gcc-spec-row__actions">
                      <Button
                        to={`/products/${model.categorySlug}/${model.slug}`}
                        variant="navy"
                        size="sm"
                      >
                        View Details
                        <ArrowRight size={14} style={{ color: "var(--orange)" }} aria-hidden="true" />
                      </Button>
                      <Button
                        to={`/contact?category=${encodeURIComponent(model.categoryName)}&model=${encodeURIComponent(model.name)}`}
                        variant="outline"
                        size="sm"
                      >
                        <FileText size={14} aria-hidden="true" />
                        Request Quote
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
