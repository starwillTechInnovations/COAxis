import React, { useMemo, useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { knowledgeArticles } from "../data/services";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import SearchBar from "../components/SearchBar";
import Button from "../components/Button";

export default function KnowledgeBase() {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = ["All", ...new Set(knowledgeArticles.map((k) => k.category))];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return knowledgeArticles.filter((k) => {
      const catOk = selectedCat === "All" || k.category === selectedCat;
      const qOk =
        !q ||
        k.title.toLowerCase().includes(q) ||
        k.summary.toLowerCase().includes(q) ||
        k.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCat]);

  const leadArticle = filtered[0];
  const restArticles = filtered.slice(1);

  return (
    <>
      <SeoMeta
        title="Knowledge Base — Laser Guides, Materials, Maintenance &amp; FAQs"
        description="Search GCC's magazine-style technical knowledge portal covering laser engraving fundamentals, operation guides, materials, maintenance, tutorials, and FAQs."
      />

      <PageBanner
        eyebrow="Technical Knowledge Portal"
        title="GCC Knowledge Base &amp; Educational Resources"
        description="Operation guides, material compatibility notes, optical maintenance checklists, software tutorials, and FAQs."
        breadcrumbs={[{ label: "Knowledge Base" }]}
      />

      <section className="section">
        <div className="container kb-magazine">
          <div>
            <div style={{ marginBlockEnd: "1.35rem" }}>
              <SearchBar
                id="kb-search-input"
                value={query}
                onChange={setQuery}
                placeholder="Search guides, materials, optics, SmartPIN..."
              />
            </div>

            {leadArticle && (
              <article className="kb-lead-article">
                <span className="badge badge--orange" style={{ marginBlockEnd: "0.65rem" }}>
                  Featured {leadArticle.category}
                </span>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--dark-text)", marginBlockEnd: "0.6rem" }}>
                  {leadArticle.title}
                </h2>
                <p style={{ color: "var(--muted-text)", marginBlockEnd: "1rem" }}>{leadArticle.summary}</p>
                <Button to="/technology" variant="primary" size="sm">
                  Explore Related Laser Technology
                  <ArrowRight size={14} aria-hidden="true" />
                </Button>
              </article>
            )}

            <div className="kb-preview-grid">
              {restArticles.map((art) => (
                <article key={art.id} className="kb-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="badge badge--blue">{art.category}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--subtle-text)" }}>
                      {art.readTime}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)" }}>
                    {art.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--muted-text)", flex: 1 }}>
                    {art.summary}
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", fontSize: "0.82rem", color: "var(--electric)" }}>
                    <BookOpen size={14} aria-hidden="true" />
                    <span>GCC Technical Resource</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="sidebar-card">
            <h3 style={{ fontSize: "1.08rem", fontWeight: 700, color: "var(--navy)" }}>
              Knowledge Categories
            </h3>
            <div style={{ display: "grid", gap: "0.45rem" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedCat === cat ? "is-active" : ""}`}
                  style={{ justifyContent: "space-between", width: "100%", borderRadius: "8px" }}
                  onClick={() => setSelectedCat(cat)}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gap: "0.55rem", marginBlockStart: "0.75rem" }}>
              <Button to="/downloads" variant="primary" size="sm">
                Download Area
              </Button>
              <Button to="/showcase" variant="outline" size="sm">
                Sample Gallery
              </Button>
              <Button to="/showcase-videos" variant="outline" size="sm">
                Technology Videos
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
