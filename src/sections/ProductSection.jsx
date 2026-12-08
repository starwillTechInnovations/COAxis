import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { productCategories, products } from "../data/products";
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
  const [expandedSlug, setExpandedSlug] = useState(null);
  const [isTouchLayout, setIsTouchLayout] = useState(false);
  const cardRefs = useRef({});

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (max-width: 1180px)");
    const updateMode = () => {
      setIsTouchLayout(mq.matches);
      if (!mq.matches) {
        setExpandedSlug(null);
      }
    };
    updateMode();
    mq.addEventListener("change", updateMode);
    return () => mq.removeEventListener("change", updateMode);
  }, []);

  useEffect(() => {
    if (!expandedSlug) return;
    const cardEl = cardRefs.current[expandedSlug];
    if (!cardEl) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const items = cardEl.querySelectorAll(
      ".products-bento-card__overview, .products-bento-card__block"
    );
    if (!items.length) return;

    gsap.fromTo(
      items,
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.28,
        stagger: 0.05,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform",
      }
    );
  }, [expandedSlug]);

  const orderedCategories = useMemo(
    () =>
      BENTO_ORDER.map((slug) =>
        productCategories.find((c) => c.slug === slug)
      ).filter(Boolean),
    []
  );

  // Derive key features & application areas directly from verified catalog data
  const categoryExtras = useMemo(() => {
    const map = {};
    for (const cat of productCategories) {
      const catModels = products.filter((p) => p.categorySlug === cat.slug);
      const appSet = new Set();
      catModels.forEach((m) => (m.applications || []).forEach((a) => appSet.add(a)));
      map[cat.slug] = {
        features: (cat.supportedMaterials || []).slice(0, 3),
        applications: Array.from(appSet).slice(0, 4),
        models: catModels.slice(0, 3).map((m) => m.name),
      };
    }
    return map;
  }, []);

  const handleCardToggle = (slug) => {
    if (!isTouchLayout) return;
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section className="section section--grey products-orange-theme" id="product-divisions">
      <div className="container">
        <div className="section-heading products-section-heading">
          <div>
            <div className="section-eyebrow">Our Products</div>
            <h2 className="section-title">
              Industrial{" "}
              <span className="products-heading-highlight">Laser Machines</span>, Cutting
              Plotters &amp; Finishing
            </h2>
            <p className="section-subtitle">
              Six specialized equipment divisions arranged by core processing capability—engineered
              for precision manufacturing worldwide.
            </p>
          </div>
          <div>
            <Button to="/products" variant="navy" size="sm">
              View All Products
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="products-bento-grid">
          {orderedCategories.map((cat) => {
            const meta = BENTO_TIERS[cat.slug] || {
              tier: "small",
              badge: "Equipment Division",
              cta: "View Details",
            };
            const isLarge = meta.tier === "large";
            const isExpanded = expandedSlug === cat.slug;
            const extras = categoryExtras[cat.slug] || {
              features: [],
              applications: [],
              models: [],
            };

            return (
              <article
                key={cat.id}
                ref={(el) => {
                  cardRefs.current[cat.slug] = el;
                }}
                className={`products-bento-card products-bento-card--${meta.tier} ${isExpanded ? "is-expanded" : ""}`}
                onMouseEnter={() => {
                  if (!isTouchLayout) setExpandedSlug(cat.slug);
                }}
                onMouseLeave={() => {
                  if (!isTouchLayout) setExpandedSlug(null);
                }}
                onFocus={() => {
                  if (!isTouchLayout) setExpandedSlug(cat.slug);
                }}
                onBlur={(e) => {
                  if (!isTouchLayout && !e.currentTarget.contains(e.relatedTarget)) {
                    setExpandedSlug(null);
                  }
                }}
                onClick={(e) => {
                  if (e.target.closest("a")) return;
                  handleCardToggle(cat.slug);
                }}
              >
                <span className="products-bento-card__corner" aria-hidden="true" />

                <div className="products-bento-card__media">
                  <OptimizedImage
                    src={cat.image}
                    alt={`GCC ${cat.name} — ${cat.purpose}`}
                    loading="lazy"
                    width={isLarge ? 900 : 640}
                    height={isLarge ? 560 : 400}
                  />
                </div>

                <div className="products-bento-card__body">
                  <div className="products-bento-card__meta">
                    <span className="badge badge--orange products-bento-card__badge">
                      <span className="products-bento-card__dot" aria-hidden="true" />
                      {meta.badge}
                    </span>
                    {isTouchLayout && (
                      <button
                        type="button"
                        className="products-bento-card__toggle"
                        aria-expanded={isExpanded}
                        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${cat.name} details`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardToggle(cat.slug);
                        }}
                      >
                        <span>{isExpanded ? "Less" : "Details"}</span>
                        <ChevronDown size={14} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div>
                    <h3 className="products-bento-card__title">{cat.name}</h3>
                    <p className="products-bento-card__desc">
                      {isLarge ? cat.shortDescription : cat.purpose}
                    </p>
                  </div>

                  {/* Smooth Expandable Details Drawer (Overview, Key Features & Applications) */}
                  <div className="products-bento-card__details" aria-hidden={!isExpanded}>
                    <div className="products-bento-card__details-inner">
                      {!isLarge && (
                        <p className="products-bento-card__overview">{cat.shortDescription}</p>
                      )}

                      {extras.features.length > 0 && (
                        <div className="products-bento-card__block">
                          <span className="products-bento-card__subhead">Key Materials &amp; Capabilities</span>
                          <ul className="products-bento-card__features">
                            {extras.features.map((feat) => (
                              <li key={feat}>
                                <CheckCircle2 size={13} aria-hidden="true" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {extras.applications.length > 0 && (
                        <div className="products-bento-card__block">
                          <span className="products-bento-card__subhead">Applications</span>
                          <div className="products-bento-card__apps">
                            {extras.applications.map((app) => (
                              <span key={app} className="products-bento-card__app-chip">
                                {app}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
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
