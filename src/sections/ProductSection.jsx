import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productCategories } from "../data/products";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

const BENTO_TIERS = {
  "laser-engraver": { tier: "large", badge: "Featured Division", cta: "Explore Products" },
  "laser-cutter": { tier: "medium", badge: "Sheet & Metal", cta: "View Details" },
  "cutting-plotter": { tier: "medium", badge: "AAS II Contour", cta: "View Details" },
  "laser-marker": { tier: "small", badge: "Galvo Marking", cta: "View Details" },
  "uv-curable-inkjet-printers": { tier: "small", badge: "UV-LED Direct", cta: "View Details" },
  "digital-finishing-equipment": { tier: "small", badge: "Auto Sheet", cta: "View Details" },
};

const BENTO_ORDER = [
  "laser-engraver",
  "laser-cutter",
  "cutting-plotter",
  "laser-marker",
  "uv-curable-inkjet-printers",
  "digital-finishing-equipment",
];

export default function ProductSection() {
  const orderedCategories = BENTO_ORDER.map((slug) =>
    productCategories.find((c) => c.slug === slug)
  ).filter(Boolean);

  return (
    <section className="section section--grey" id="product-divisions">
      <div className="container">
        <SectionHeading
          eyebrow="Our Products"
          title="Industrial Laser Machines, Cutting Plotters &amp; Finishing"
          subtitle="Six specialized equipment divisions arranged by core processing capability—engineered for precision manufacturing worldwide."
          action={
            <Button to="/products" variant="navy" size="sm">
              View All Products
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          }
        />

        <div className="products-bento-grid">
          {orderedCategories.map((cat) => {
            const meta = BENTO_TIERS[cat.slug] || {
              tier: "small",
              badge: "Equipment Division",
              cta: "View Details",
            };
            const isLarge = meta.tier === "large";
            return (
              <article
                key={cat.id}
                className={`products-bento-card products-bento-card--${meta.tier}`}
              >
                <div className="products-bento-card__media">
                  <OptimizedImage
                    src={cat.image}
                    alt={`GCC ${cat.name} — ${cat.purpose}`}
                    loading="lazy"
                    width={isLarge ? 900 : 640}
                    height={isLarge ? 560 : 400}
                  />
                  <div className="products-bento-card__media-overlay" aria-hidden="true" />
                </div>

                <div className="products-bento-card__body">
                  <div className="products-bento-card__meta">
                    <span className={`badge ${isLarge ? "badge--orange" : "badge--blue"}`}>
                      {meta.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="products-bento-card__title">{cat.name}</h3>
                    <p className="products-bento-card__desc">
                      {isLarge ? cat.shortDescription : cat.purpose}
                    </p>
                  </div>

                  <Link to={`/products/${cat.slug}`} className="products-bento-card__link">
                    <span>{meta.cta}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
