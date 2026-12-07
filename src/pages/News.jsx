import React from "react";
import { newsItems } from "../data/news";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function News() {
  return (
    <>
      <SeoMeta
        title="News & Events — GCC Corporate Releases"
        description="Read the latest GCC World product updates, international trade exhibition highlights, and application engineering announcements."
      />

      <PageBanner
        eyebrow="Newsroom"
        title="GCC News &amp; Global Events"
        description="Corporate announcements, international trade show highlights, and technical product milestones."
        breadcrumbs={[{ label: "News & Events" }]}
      />

      <section className="section">
        <div className="container" style={{ display: "grid", gap: "1.75rem" }}>
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="detail-split"
              style={{
                background: "var(--white)",
                border: "1px solid var(--border-light)",
                borderRadius: "16px",
                padding: "1.5rem",
                boxShadow: "var(--shadow-xs)",
              }}
            >
              <div className="gallery-main">
                <OptimizedImage src={item.image} alt={item.title} loading="lazy" width={800} height={500} />
              </div>

              <div style={{ display: "grid", gap: "0.75rem" }}>
                <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                  <span className="badge badge--blue">{item.category}</span>
                  <span style={{ fontSize: "0.84rem", color: "var(--subtle-text)" }}>{item.date}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", color: "var(--navy)" }}>
                  {item.title}
                </h2>
                <p style={{ color: "var(--muted-text)" }}>{item.summary}</p>
                <p style={{ color: "var(--dark-text)", fontSize: "0.95rem" }}>{item.content}</p>
                <div>
                  <Button to="/contact" variant="outline" size="sm">
                    Contact Press &amp; Product Team
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
