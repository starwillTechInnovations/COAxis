import React, { useMemo, useState } from "react";
import { Play, ZoomIn } from "lucide-react";
import { sampleGalleryItems, showcaseVideos, successStories } from "../data/applications";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";
import VideoModal from "../components/VideoModal";
import LightboxModal from "../components/LightboxModal";

export default function Showcase() {
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const galleryCategories = ["All", ...new Set(sampleGalleryItems.map((i) => i.category))];

  const filteredSamples = useMemo(() => {
    if (galleryFilter === "All") return sampleGalleryItems;
    return sampleGalleryItems.filter((i) => i.category === galleryFilter);
  }, [galleryFilter]);

  const visibleSamples = showAll ? filteredSamples : filteredSamples.slice(0, 6);

  const currentLightboxIdx = lightboxItem
    ? filteredSamples.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  return (
    <>
      <SeoMeta
        title="Showcase — Bento Sample Gallery, Videos &amp; Success Stories"
        description="Explore GCC laser engraving samples, laser-cut products, personalised gift items, glass engraving, acrylic products, wooden designs, signage, and industrial processing samples."
      />

      <PageBanner
        eyebrow="Customer Results"
        title="GCC Showcase: Bento Gallery, Videos &amp; Case Studies"
        description="Inspect material outputs across laser engraving, laser cutting, personalised gifts, glass, acrylic, wood, signage, and industrial identification."
        breadcrumbs={[{ label: "Showcase" }]}
      />

      {/* A. Bento Sample Gallery with Lightbox & View More */}
      <section className="section section--blue-blend" id="sample-gallery">
        <div className="container">
          <SectionHeading
            eyebrow="A. Bento Sample Gallery"
            title="Finished Products &amp; Processed Substrates"
            subtitle="Filter by material category or click any Bento tile to inspect it in the full-resolution lightbox."
          />

          <div
            className="filter-pills"
            style={{ marginBlockEnd: "1.65rem" }}
            role="group"
            aria-label="Filter sample gallery"
          >
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${galleryFilter === cat ? "is-active" : ""}`}
                onClick={() => {
                  setGalleryFilter(cat);
                  setShowAll(false);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="bento-gallery">
            {visibleSamples.map((item) => (
              <article
                key={item.id}
                className="bento-tile"
                role="button"
                tabIndex={0}
                aria-label={`Open ${item.title} in lightbox`}
                onClick={() => setLightboxItem(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxItem(item);
                  }
                }}
              >
                <div className="bento-tile__media">
                  <OptimizedImage src={item.image} alt={item.title} loading="lazy" width={800} height={500} />
                </div>
                <div className="bento-tile__overlay">
                  <div className="bento-tile__top">
                    <span className="badge badge--blue" style={{ background: "rgba(22, 119, 255, 0.85)", color: "#ffffff" }}>
                      {item.category}
                    </span>
                    <span className="bento-tile__zoom" aria-hidden="true">
                      <ZoomIn size={14} />
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--dark-text)", lineHeight: 1.25 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.76rem", color: "var(--muted-text)", marginBlockStart: "0.15rem" }}>
                    {item.application} · {item.machine}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filteredSamples.length > 6 && (
            <div style={{ textAlign: "center", marginBlockStart: "1.5rem" }}>
              <Button variant="navy" size="md" onClick={() => setShowAll((prev) => !prev)}>
                {showAll ? "Show Fewer Samples" : `View More Samples (${filteredSamples.length - 6} More)`}
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* B. Showcase Videos */}
      <section className="section section--grey" id="showcase-videos">
        <div className="container">
          <SectionHeading
            eyebrow="B. Showcase Videos"
            title="Machine &amp; Material Processing Demonstrations"
            subtitle="Inspect laser engraving demonstrations, cutting processes, and optical contour registration workflows."
          />

          <div className="videos-shelf-grid">
            {showcaseVideos.map((vid) => (
              <article key={vid.id} className="video-thumb-card">
                <div
                  className="video-thumb-card__media"
                  style={{ cursor: "pointer" }}
                  onClick={() => setActiveVideo(vid)}
                >
                  <OptimizedImage src={vid.thumbnail} alt={vid.title} loading="lazy" width={800} height={450} />
                  <span className="video-play-badge" aria-hidden="true">
                    <Play size={16} />
                  </span>
                </div>
                <div style={{ padding: "1.1rem", display: "grid", gap: "0.45rem", flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.4rem" }}>
                    <span className="badge badge--orange">{vid.category}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--subtle-text)" }}>
                      {vid.duration}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--navy)" }}>
                    {vid.title}
                  </h3>
                  <p style={{ fontSize: "0.855rem", color: "var(--muted-text)" }}>{vid.summary}</p>
                  <div>
                    <Button variant="primary" size="sm" onClick={() => setActiveVideo(vid)}>
                      <Play size={14} aria-hidden="true" />
                      Watch Video
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. Customer Success Stories */}
      <section className="section" id="success-stories">
        <div className="container">
          <SectionHeading
            eyebrow="C. Customer Success Stories"
            title="Industrial Customer Projects"
            subtitle="Distinct customer deployments highlighting machine selection, application workflow, and operational feedback."
          />

          <div className="stories-grid">
            {successStories.map((story) => (
              <article key={story.id} className="story-card">
                <div className="story-card__media">
                  <OptimizedImage src={story.image} alt={story.title} loading="lazy" width={800} height={500} />
                </div>
                <div className="story-card__body">
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    <span className="badge badge--blue">{story.industry}</span>
                    <span className="badge badge--orange">{story.machineUsed}</span>
                  </div>
                  <h3 style={{ fontSize: "1.08rem", fontWeight: 700, color: "var(--navy)" }}>
                    {story.title}
                  </h3>
                  <p style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--electric)" }}>
                    Application: {story.application}
                  </p>
                  <p style={{ fontSize: "0.875rem", color: "var(--muted-text)" }}>{story.description}</p>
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

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onPrev={
          currentLightboxIdx >= 0
            ? () =>
                setLightboxItem(
                  filteredSamples[
                    currentLightboxIdx <= 0 ? filteredSamples.length - 1 : currentLightboxIdx - 1
                  ]
                )
            : undefined
        }
        onNext={
          currentLightboxIdx >= 0
            ? () =>
                setLightboxItem(
                  filteredSamples[
                    currentLightboxIdx >= filteredSamples.length - 1 ? 0 : currentLightboxIdx + 1
                  ]
                )
            : undefined
        }
      />
    </>
  );
}
