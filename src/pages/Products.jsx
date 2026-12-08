import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productCategories, products } from "../data/products";
import SeoMeta from "../components/SeoMeta";
import ProductDivisionTabs from "../components/ProductDivisionTabs";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import OptimizedImage from "../components/OptimizedImage";

export default function Products() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = selectedCategory === "all" || p.categorySlug === selectedCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.supportedMaterials.some((m) => m.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SeoMeta
        title="Industrial Machinery Catalog — Laser, Plotter, UV & Digital Finishing"
        description="Browse GCC World's six machinery divisions: Cutting Plotter, Laser Engraver, Laser Cutter, Laser Marker, UV-Curable Inkjet Printers, and Digital Finishing Equipment."
      />

      <ProductDivisionTabs
        activeSlug={selectedCategory}
        title={
          selectedCategory === "all"
            ? "GCC Industrial Equipment Portfolio"
            : productCategories.find((c) => c.slug === selectedCategory)?.name
        }
        description={
          selectedCategory === "all"
            ? "Six core divisions spanning vinyl cutting plotters, CO2 & fiber laser engravers/cutters, industrial laser markers, UV-LED printers, and digital finishing systems."
            : productCategories.find((c) => c.slug === selectedCategory)?.shortDescription
        }
      />

      {/* Category Quick Jump Cards */}
      <section className="section section--grey">
        <div className="container">
          <h2 className="section-title" style={{ marginBlockEnd: "1.5rem" }}>
            Browse by Product Division
          </h2>
          <div className="categories-grid">
            {productCategories.map((cat) => (
              <article key={cat.id} className="category-card">
                <div className="category-card__media">
                  <OptimizedImage src={cat.image} alt={cat.name} loading="lazy" width={800} height={500} />
                </div>
                <div className="category-card__body">
                  <h3 className="category-card__title">{cat.name}</h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--muted-text)", flex: 1 }}>
                    {cat.purpose}
                  </p>
                  <Link
                    to={`/products/${cat.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      color: "var(--electric)",
                    }}
                  >
                    Open {cat.name} Page
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable & Filterable Product Catalog */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gap: "1.15rem",
              marginBlockEnd: "2rem",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
              <h2 className="section-title">Configurable Machine Examples ({filteredProducts.length})</h2>
              <div style={{ minInlineSize: "min(100%, 360px)" }}>
                <SearchBar
                  id="products-catalog-search"
                  value={query}
                  onChange={setQuery}
                  placeholder="Search models, categories, or materials..."
                />
              </div>
            </div>

            <div className="filter-pills" role="group" aria-label="Filter by product category">
              <button
                type="button"
                className={`filter-pill ${selectedCategory === "all" ? "is-active" : ""}`}
                onClick={() => setSelectedCategory("all")}
              >
                All Divisions ({products.length})
              </button>
              {productCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat.slug ? "is-active" : ""}`}
                  onClick={() => setSelectedCategory(cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div style={{ padding: "2.5rem", background: "var(--light-grey)", borderRadius: "12px", textAlign: "center" }}>
              <p style={{ color: "var(--muted-text)", marginBlockEnd: "1rem" }}>
                No models matched &ldquo;{query}&rdquo;. Clear filters to view all available GCC divisions.
              </p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                }}
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div className="products-grid-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
