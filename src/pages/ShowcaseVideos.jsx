import React, { useState } from "react";
import { Play } from "lucide-react";
import { showcaseVideos } from "../data/applications";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";
import VideoModal from "../components/VideoModal";

export default function ShowcaseVideos() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <>
      <SeoMeta
        title="Showcase Videos — GCC Machine Demonstrations"
        description="Watch official GCC laser engraving, laser cutting, rotary personalization, and industrial marking machine demonstrations."
      />

      <PageBanner
        eyebrow="Video Library"
        title="GCC Showcase Videos"
        description="Machine demonstrations, laser engraving workflows, cutting processes, and material processing highlights."
        breadcrumbs={[
          { label: "Showcase", path: "/showcase" },
          { label: "Showcase Videos" },
        ]}
      />

      <section className="section">
        <div className="container">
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
                  <span className="badge badge--orange" style={{ justifySelf: "start" }}>
                    {vid.category}
                  </span>
                  <h2 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "var(--navy)" }}>
                    {vid.title}
                  </h2>
                  <p style={{ fontSize: "0.86rem", color: "var(--muted-text)" }}>{vid.summary}</p>
                  <div>
                    <Button variant="primary" size="sm" onClick={() => setActiveVideo(vid)}>
                      <Play size={14} aria-hidden="true" />
                      Play Video
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
