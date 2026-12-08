import React from "react";
import { ArrowRight } from "lucide-react";
import { successStories } from "../data/applications";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function SuccessStoriesPage() {
  const [featured, ...others] = successStories;

  return (
    <>
      <SeoMeta
        title="Customer Success Stories — Industrial GCC Deployments"
        description="Read how global manufacturers, signage fabricators, and packaging converters deploy GCC laser, plotting, and digital finishing systems."
      />

      <PageBanner
        eyebrow="Case Studies"
        title="Customer Success Stories"
        description="Featured industrial project spotlight and verified customer deployments across global sectors."
        breadcrumbs={[
          { label: "Showcase", path: "/showcase" },
          { label: "Success Stories" },
        ]}
      />

      {/* Featured Story Layout */}
      <section className="section">
        <div className="container">
          <article
            className="detail-split"
            style={{
              background: "linear-gradient(135deg, #f4f9ff 0%, #e4f0ff 100%)",
              color: "var(--dark-text)",
              border: "1px solid #c5dbfa",
              borderRadius: "16px",
              padding: "clamp(1.5rem, 3vw, 2.5rem)",
              marginBlockEnd: "2.5rem",
            }}
          >
            <div style={{ aspectRatio: "16 / 10", borderRadius: "10px", overflow: "hidden" }}>
              <OptimizedImage src={featured.image} alt={featured.title} loading="eager" width={800} height={500} />
            </div>
            <div style={{ display: "grid", gap: "0.85rem" }}>
              <span className="badge badge--orange" style={{ justifySelf: "start" }}>
                Featured Case Study · {featured.industry}
              </span>
              <h2 className="section-title" style={{ color: "#1f2937" }}>
                {featured.title}
              </h2>
              <p style={{ fontSize: "0.86rem", color: "#1677ff", fontWeight: 600 }}>
                System Used: {featured.machineUsed} · Application: {featured.application}
              </p>
              <p style={{ color: "#4b5563" }}>{featured.description}</p>
              <blockquote style={{ padding: "0.9rem", borderInlineStart: "3px solid var(--orange)", background: "#ffffff", borderRadius: "0 8px 8px 0", fontStyle: "italic", fontSize: "0.9rem", color: "#1f2937" }}>
                &ldquo;{featured.testimonial}&rdquo;
                <footer style={{ marginBlockStart: "0.35rem", fontStyle: "normal", fontWeight: 600, fontSize: "0.8rem", color: "#1677ff" }}>
                  — {featured.author}
                </footer>
              </blockquote>
              <div>
                <Button to="/product-enquiry" variant="primary" size="md">
                  Discuss Similar Deployment
                  <ArrowRight size={15} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>

          {/* Supporting Story Cards */}
          <div className="stories-grid">
            {others.map((story) => (
              <article key={story.id} className="story-card">
                <div className="story-card__media">
                  <OptimizedImage src={story.image} alt={story.title} loading="lazy" width={800} height={500} />
                </div>
                <div className="story-card__body">
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    <span className="badge badge--blue">{story.industry}</span>
                    <span className="badge badge--orange">{story.machineUsed}</span>
                  </div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--navy)" }}>
                    {story.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--muted-text)" }}>{story.description}</p>
                  <blockquote className="story-card__quote">
                    &ldquo;{story.testimonial}&rdquo;
                    <footer style={{ marginBlockStart: "0.3rem", fontStyle: "normal", fontWeight: 600, fontSize: "0.78rem", color: "var(--navy)" }}>
                      — {story.author}
                    </footer>
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
