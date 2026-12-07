import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import OptimizedImage from "./OptimizedImage";

export default function ApplicationCard({ application }) {
  return (
    <article className="application-card">
      <div className="application-card__media">
        <OptimizedImage
          src={application.image}
          alt={`${application.name} — ${application.tagline}`}
          loading="lazy"
          width={800}
          height={500}
        />
      </div>
      <div className="application-card__body">
        <h3 className="application-card__title">{application.name}</h3>
        <p style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--electric)" }}>
          {application.tagline}
        </p>
        <p className="application-card__desc">{application.description}</p>
        <Link
          to={`/applications/${application.slug}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontWeight: 600,
            fontSize: "0.88rem",
            color: "var(--electric)",
            marginBlockStart: "0.35rem",
          }}
        >
          Explore Application
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
