import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import { technologyModules } from "../data/services";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function TechnologySection({ onWatchVideo }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = technologyModules[activeIndex] || technologyModules[0];

  return (
    <section className="section section--grey tech-gradient-band" id="technology-innovation">
      <div className="container">
        <SectionHeading
          eyebrow="Technology & Innovation"
          title="Optical, Motion &amp; Laser Processing Engineering"
          subtitle="Select a GCC engineering discipline to inspect beam optics, motion control, and real-world material absorption."
          action={
            <Button to="/technology" variant="navy" size="sm">
              Explore Technology
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          }
        />

        <div className="tech-asymmetric-split" data-gsap="tech-split">
          {/* Left: Prominent Machine / Optical Engineering Visual + Module Tabs */}
          <div className="tech-visual-column">
            <div className="tech-media-stage">
              <div className="tech-media-stage__inner" data-gsap="reveal-img">
                <OptimizedImage
                  src={current.image}
                  alt={current.title}
                  loading="lazy"
                  width={900}
                  height={560}
                  className="tech-media-stage__img"
                />
              </div>
              <div className="tech-media-stage__caption">
                <span className="badge badge--blue">Module 0{activeIndex + 1}</span>
                <span>{current.title}</span>
              </div>
            </div>

            <div className="tech-pill-tabs" role="tablist" aria-label="GCC Technology Pillars">
              {technologyModules.map((mod, idx) => (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  className={`tech-pill-tab ${activeIndex === idx ? "is-active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {mod.title}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Technical Summary, Micro Feature Cards & CTAs */}
          <div className="tech-info-column">
            <span className="badge badge--orange" style={{ justifySelf: "start" }}>
              Core Architecture
            </span>
            <h3 className="tech-info-column__title">{current.title}</h3>
            <p className="tech-info-column__summary">{current.summary}</p>

            <div className="tech-feature-mini-grid">
              {current.keyConcepts.map((kc, idx) => (
                <article key={kc} className="tech-feature-mini-card">
                  <div className="tech-feature-mini-card__head">
                    <CheckCircle2 size={16} style={{ color: "var(--electric)", flexShrink: 0 }} aria-hidden="true" />
                    <span>0{idx + 1}</span>
                  </div>
                  <p>{kc}</p>
                </article>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBlockStart: "0.35rem" }}>
              <Button to="/technology" variant="primary" size="md">
                Explore Technology
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() =>
                  onWatchVideo?.({
                    title: current.title,
                    category: "Technology Demonstration",
                    machine: "GCC Engineering",
                    youtubeId: current.youtubeId,
                    summary: current.summary,
                  })
                }
              >
                <Play size={14} aria-hidden="true" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
