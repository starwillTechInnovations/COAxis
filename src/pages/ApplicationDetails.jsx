import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Play } from "lucide-react";
import { applications } from "../data/applications";
import { productCategories, products } from "../data/products";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import VideoModal from "../components/VideoModal";
import OptimizedImage from "../components/OptimizedImage";
import NotFound from "./NotFound";

export default function ApplicationDetails() {
  const { applicationSlug } = useParams();
  const app = applications.find((a) => a.slug === applicationSlug);
  const [activeVideo, setActiveVideo] = useState(null);

  if (!app) {
    return <NotFound />;
  }

  const suitableCats = productCategories.filter((c) => app.suitableCategories.includes(c.slug));
  const relatedMachines = products.filter((p) => app.relatedProductSlugs.includes(p.slug));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.gccworld.com/" },
      { "@type": "ListItem", position: 2, name: "Applications", item: "https://www.gccworld.com/applications" },
      { "@type": "ListItem", position: 3, name: app.name, item: `https://www.gccworld.com/applications/${app.slug}` },
    ],
  };

  return (
    <>
      <SeoMeta
        title={`${app.name} — Industrial Laser &amp; Cutting Applications`}
        description={`${app.name}: ${app.tagline} ${app.description}`}
        image={app.image}
        schemas={[breadcrumbSchema]}
      />

      <PageBanner
        eyebrow="Application Solution"
        title={app.name}
        description={app.tagline}
        breadcrumbs={[
          { label: "Applications", path: "/applications" },
          { label: app.name },
        ]}
      />

      <section className="section">
        <div className="container detail-split">
          <div>
            <div className="gallery-main" style={{ marginBlockEnd: "1.5rem" }}>
              <OptimizedImage src={app.image} alt={app.name} loading="eager" width={960} height={600} />
            </div>
            <h2 className="section-title" style={{ marginBlockEnd: "0.8rem" }}>
              Application Overview
            </h2>
            <p style={{ color: "var(--muted-text)", fontSize: "1.02rem", marginBlockEnd: "1.5rem" }}>
              {app.description}
            </p>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", marginBlockEnd: "0.75rem" }}>
              Finished Product Highlights
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginBlockEnd: "1.75rem" }}>
              {app.gallery.map((g) => (
                <div key={g.title} style={{ padding: "1.1rem", borderRadius: "10px", background: "var(--light-grey)", border: "1px solid var(--border-light)" }}>
                  <strong style={{ display: "block", color: "var(--navy)", marginBlockEnd: "0.25rem" }}>
                    {g.title}
                  </strong>
                  <span style={{ fontSize: "0.88rem", color: "var(--muted-text)" }}>{g.caption}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Button to={`/contact?application=${encodeURIComponent(app.name)}`} variant="primary">
                Request a Quote for {app.name}
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button
                variant="orange"
                onClick={() =>
                  setActiveVideo({
                    title: app.videoTitle,
                    category: `${app.name} Workflow`,
                    machine: suitableCats.map((c) => c.name).join(" · "),
                    thumbnail: app.image,
                    summary: app.description,
                  })
                }
              >
                <Play size={16} aria-hidden="true" />
                Watch Process Video
              </Button>
              <Button to="/applications" variant="outline">
                <ArrowLeft size={16} aria-hidden="true" />
                All Applications
              </Button>
            </div>
          </div>

          <aside className="sidebar-card">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", color: "var(--navy)" }}>
              Compatible Materials
            </h3>
            <ul style={{ display: "grid", gap: "0.55rem" }}>
              {app.materials.map((m) => (
                <li key={m} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.92rem" }}>
                  <CheckCircle2 size={17} style={{ color: "var(--electric)", flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", color: "var(--navy)", marginBlockStart: "0.5rem" }}>
              Suitable GCC Machine Categories
            </h3>
            <div style={{ display: "grid", gap: "0.55rem" }}>
              {suitableCats.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products/${cat.slug}`}
                  style={{
                    padding: "0.75rem 0.9rem",
                    background: "var(--white)",
                    border: "1px solid var(--border-light)",
                    borderRadius: "8px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                  }}
                >
                  <span>{cat.name}</span>
                  <ArrowRight size={15} style={{ color: "var(--electric)" }} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <h2 className="section-title" style={{ marginBlockEnd: "1.5rem" }}>
            Recommended Machine Models for {app.name}
          </h2>
          <div className="products-grid">
            {relatedMachines.map((machine) => (
              <ProductCard key={machine.id} product={machine} />
            ))}
          </div>
        </div>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
