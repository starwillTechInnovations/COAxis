import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import OptimizedImage from "./OptimizedImage";

export default function NewsCard({ item }) {
  return (
    <article className="news-card">
      <div className="news-card__media">
        <OptimizedImage src={item.image} alt={item.title} loading="lazy" width={800} height={500} />
      </div>
      <div className="news-card__body">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
          <span className="badge badge--blue">{item.category}</span>
          <span style={{ fontSize: "0.78rem", color: "var(--subtle-text)" }}>{item.date}</span>
        </div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.14rem", color: "var(--navy)" }}>
          {item.title}
        </h3>
        <p style={{ fontSize: "0.9rem", color: "var(--muted-text)", flex: 1 }}>{item.summary}</p>
        <Link
          to="/news"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            fontWeight: 600,
            fontSize: "0.88rem",
            color: "var(--electric)",
          }}
        >
          Read Corporate Update
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
