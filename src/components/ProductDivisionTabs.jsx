import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { productCategories } from "../data/products";

export default function ProductDivisionTabs({
  activeSlug = "all",
  title,
  description,
  bannerImage,
}) {
  const navigate = useNavigate();

  const activeCategory =
    productCategories.find((cat) => cat.slug === activeSlug) || null;

  const headingTitle =
    title || (activeCategory ? activeCategory.name : "All GCC Products");
  const headingDescription =
    description ||
    (activeCategory
      ? activeCategory.shortDescription
      : "Explore the complete GCC portfolio across cutting plotters, CO2 & fiber laser engravers, laser cutters, industrial galvo markers, UV-LED inkjet printers, and digital finishing systems.");

  const backdropSrc =
    bannerImage || "/images/banners/products-banner-bg.jpg";

  const handleCategoryJump = (event) => {
    const val = event.target.value;
    if (!val || val === "all") {
      navigate("/products");
    } else {
      navigate(`/products/${val}`);
    }
  };

  return (
    <div className="gcc-products-header-wrap">
      {/* Banner with overlapping GCC Light-Blue & White Division Tab Bar */}
      <section className="gcc-products-banner" aria-label="Product divisions">
        <div className="gcc-products-banner__bg" aria-hidden="true">
          <img src={backdropSrc} alt="" loading="eager" />
          <div className="gcc-products-banner__scrim" />
        </div>

        <div className="container gcc-products-banner__inner">
          <h1 className="gcc-products-banner__heading">Products</h1>
        </div>

        <nav
          className="gcc-division-tabs-strip"
          aria-label="Product division navigation"
        >
          <div className="container">
            <ul className="gcc-division-tabs-list">
              <li className="gcc-division-tabs-item">
                <Link
                  to="/products"
                  className={`gcc-division-tab ${
                    activeSlug === "all" ? "is-active" : ""
                  }`}
                  aria-current={activeSlug === "all" ? "page" : undefined}
                >
                  All Products
                </Link>
              </li>

              {productCategories.map((cat) => {
                const isActive = activeSlug === cat.slug;
                return (
                  <li key={cat.id} className="gcc-division-tabs-item">
                    <Link
                      to={`/products/${cat.slug}`}
                      className={`gcc-division-tab ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {cat.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </section>

      {/* Active Category Indicator + Category Quick-Jump Dropdown */}
      <div className="gcc-category-intro-band">
        <div className="container">
          <div className="gcc-category-intro-top">
            <div className="gcc-category-bar-title">
              <span className="gcc-category-bar-title__accent" aria-hidden="true" />
              <h2>{headingTitle}</h2>
            </div>

            <div className="gcc-category-jump">
              <label htmlFor="gcc-division-jump" className="visually-hidden">
                Select Product Category
              </label>
              <select
                id="gcc-division-jump"
                className="gcc-category-jump__select"
                value={activeSlug || "all"}
                onChange={handleCategoryJump}
              >
                <option value="all">Category (All Products)</option>
                {productCategories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="gcc-category-intro-desc">{headingDescription}</p>
        </div>
      </div>
    </div>
  );
}
