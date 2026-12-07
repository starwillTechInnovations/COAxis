import React, { useMemo, useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { downloadableResources } from "../data/services";
import { siteMetadata } from "../data/navigation";
import { trackEvent } from "../utils/analytics";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import SearchBar from "../components/SearchBar";
import Button from "../components/Button";

export default function Downloads() {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = ["All", ...new Set(downloadableResources.map((d) => d.category))];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return downloadableResources.filter((d) => {
      const catOk = selectedCat === "All" || d.category === selectedCat;
      const qOk =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.appliesTo.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCat]);

  return (
    <>
      <SeoMeta
        title="Download Area — Searchable Catalogue of Brochures &amp; Manuals"
        description="Searchable catalogue of GCC product brochures, operator manuals, and workflow guides, plus direct links to official drivers on gccworld.com."
      />

      <PageBanner
        eyebrow="Download Catalogue"
        title="GCC Download Area"
        description="Search and filter verified product overview brochures and workflow manuals, or visit gccworld.com for regional software packages."
        breadcrumbs={[
          { label: "Support", path: "/support" },
          { label: "Downloads" },
        ]}
      />

      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gap: "1rem", marginBlockEnd: "1.75rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
              <h2 className="section-title">Searchable Resource Catalogue ({filtered.length})</h2>
              <div style={{ minInlineSize: "min(100%, 340px)" }}>
                <SearchBar
                  id="downloads-search-input"
                  value={query}
                  onChange={setQuery}
                  placeholder="Filter by model, series, or document..."
                />
              </div>
            </div>

            <div className="filter-pills" role="group" aria-label="Filter downloads by document type">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedCat === cat ? "is-active" : ""}`}
                  onClick={() => setSelectedCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="catalogue-list">
            {filtered.map((doc) => (
              <article key={doc.id} className="catalogue-row">
                <div>
                  <span className="badge badge--blue">{doc.category}</span>
                </div>
                <div>
                  <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--navy)" }}>
                    {doc.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--muted-text)" }}>{doc.description}</p>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--subtle-text)", marginBlockStart: "0.2rem" }}>
                    Applies to: {doc.appliesTo}
                  </div>
                </div>
                <div>
                  <Button
                    href={doc.fileUrl}
                    download
                    variant="primary"
                    size="sm"
                    onClick={() => trackEvent("file_download", { file_name: doc.fileUrl, category: doc.category })}
                  >
                    <Download size={14} aria-hidden="true" />
                    Download {doc.fileType}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div
            style={{
              marginBlockStart: "2rem",
              padding: "1.35rem",
              borderRadius: "10px",
              background: "var(--light-grey)",
              border: "1px solid var(--border-light)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)" }}>
                Official OS Drivers &amp; Firmware Packages
              </h3>
              <p style={{ fontSize: "0.875rem", color: "var(--muted-text)" }}>
                Download model-specific Windows drivers and firmware packages directly from GCC World.
              </p>
            </div>
            <Button href={siteMetadata.website} target="_blank" rel="noopener noreferrer" variant="navy" size="sm">
              Visit www.gccworld.com
              <ExternalLink size={14} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
