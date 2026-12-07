import React from "react";
import { ArrowRight, FileText } from "lucide-react";
import Button from "./Button";
import OptimizedImage from "./OptimizedImage";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__media">
        <OptimizedImage
          src={product.image}
          alt={`${product.name} — ${product.categoryName} by GCC`}
          loading="lazy"
          width={800}
          height={500}
        />
      </div>

      <div className="product-card__body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
          <span className="badge badge--blue">{product.categoryName}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--subtle-text)" }}>
            {product.series}
          </span>
        </div>

        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__desc">{product.shortDesc}</p>

        <div className="product-card__actions">
          <Button
            to={`/products/${product.categorySlug}/${product.slug}`}
            variant="primary"
            size="sm"
          >
            View Details
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
          <Button
            to={`/contact?category=${encodeURIComponent(product.categoryName)}&model=${encodeURIComponent(product.name)}`}
            variant="outline"
            size="sm"
          >
            <FileText size={15} aria-hidden="true" />
            Quote
          </Button>
        </div>
      </div>
    </article>
  );
}
