import React from "react";
import { Award, Globe, Headphones, Layers, Play } from "lucide-react";
import { whyChooseGCCPillars } from "../data/applications";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

const PILLAR_ICONS = [Award, Layers, Globe, Headphones];

export default function WhyChooseGCC({ onWatchVideo }) {
  return (
    <section className="section section--white" id="why-choose-gcc">
      <div className="container">
        <SectionHeading
          eyebrow="Why Choose GCC"
          title="Engineering Excellence &amp; Unmatched Global Support"
          subtitle="Over three decades of Taiwanese manufacturing discipline backed by ISO-9001 quality systems and regional support hubs."
        />

        <div className="why-split">
          <aside className="why-video-card">
            <div className="why-video-card__thumb">
              <OptimizedImage
                src="/images/technology/tech-head-action.jpg"
                alt="GCC laser optical head in operation"
                loading="lazy"
                width={480}
                height={270}
              />
            </div>

            <div>
              <span className="badge badge--orange" style={{ background: "rgba(242, 140, 40, 0.16)", color: "#b45309", marginBlockEnd: "0.45rem" }}>
                Technology Preview
              </span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 700, color: "var(--dark-text)", marginBlockEnd: "0.45rem" }}>
                See Our Technology in Action
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--muted-text)", marginBlockEnd: "0.95rem" }}>
                Watch live LaserPro engraving, dual-source optics &amp; cutting workflows.
              </p>
              <Button
                variant="orange"
                size="sm"
                onClick={() =>
                  onWatchVideo?.({
                    title: "GCC LaserPro S400 Rotary & Dual-Laser Demo",
                    category: "Technology in Action",
                    machine: "LaserPro S400",
                    youtubeId: "F3z-Yl9X8gY",
                    summary:
                      "Watch GCC engineering in action across laser engraving, rotary fixtures, and high-precision optical motion.",
                  })
                }
              >
                <Play size={14} aria-hidden="true" />
                Watch Video
              </Button>
            </div>
          </aside>

          <div className="why-pillars-row">
            {whyChooseGCCPillars.map((pillar, idx) => {
              const IconComp = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <article key={pillar.number} className="why-pillar-item">
                  <span className="why-pillar-icon" aria-hidden="true">
                    <IconComp size={19} />
                  </span>
                  <div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--electric)", fontWeight: 600 }}>
                      PILLAR {pillar.number}
                    </span>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--navy)", marginBlockEnd: "0.22rem" }}>
                      {pillar.title}
                    </h3>
                    <p style={{ fontSize: "0.83rem", color: "var(--muted-text)" }}>
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
