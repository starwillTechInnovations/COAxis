import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import { technologyModules } from "../data/services";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import VideoModal from "../components/VideoModal";
import OptimizedImage from "../components/OptimizedImage";

export default function Technology() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <>
      <SeoMeta
        title="Technology — Laser Engraving, Cutting, Marking &amp; Precision Engineering"
        description="Explore GCC laser engraving, cutting, and marking technologies, precision engineering, material processing, and machine demonstrations."
      />

      <PageBanner
        eyebrow="Engineering &amp; R&amp;D"
        title="GCC Laser &amp; Precision Motion Technologies"
        description="Alternating technical breakdowns covering laser engraving, cutting, marking, precision engineering, material processing, and machine demonstrations."
        breadcrumbs={[{ label: "Technology" }]}
      />

      <section className="section" id="laser-engraving-info">
        <div className="container">
          <SectionHeading
            eyebrow="Core Engineering Disciplines"
            title="Six Pillars of GCC Laser &amp; Motion Processing"
          />

          <div className="tech-alternating">
            {technologyModules.map((mod, idx) => (
              <article
                key={mod.id}
                id={mod.id}
                className={`tech-row ${idx % 2 === 1 ? "tech-row--reverse" : ""}`}
              >
                <div className="tech-row__media">
                  <OptimizedImage src={mod.image} alt={mod.title} loading="lazy" width={800} height={500} />
                </div>

                <div style={{ display: "grid", gap: "0.75rem" }}>
                  <span className="badge badge--blue" style={{ justifySelf: "start" }}>
                    0{idx + 1} // Technology Pillar
                  </span>
                  <h2 className="section-title" style={{ fontSize: "1.45rem" }}>
                    {mod.title}
                  </h2>
                  <p style={{ color: "var(--muted-text)", fontSize: "0.92rem" }}>{mod.summary}</p>
                  <ul style={{ display: "grid", gap: "0.45rem" }}>
                    {mod.keyConcepts.map((c) => (
                      <li key={c} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.875rem" }}>
                        <CheckCircle2 size={16} style={{ color: "var(--electric)", flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        setActiveVideo({
                          title: `${mod.title} — Demonstration`,
                          category: "Technology Video",
                          machine: "GCC Engineering",
                          youtubeId: mod.youtubeId,
                          summary: mod.summary,
                        })
                      }
                    >
                      <Play size={14} aria-hidden="true" />
                      Watch Technology Video
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--grey" id="technology-videos">
        <div className="container">
          <SectionHeading
            eyebrow="Material Compatibility"
            title="Laser Source &amp; Equipment Selection Matrix"
            subtitle="Match substrate absorption characteristics to the right GCC equipment division."
          />

          <div style={{ overflowX: "auto" }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Material Group</th>
                  <th>Recommended Process</th>
                  <th>Compatible GCC Division</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cast Acrylic, Wood, Leather, Glass, Rubber</td>
                  <td>CO2 Engraving &amp; Vector Cutting</td>
                  <td>Laser Engraver / Laser Cutter</td>
                </tr>
                <tr>
                  <td>Stainless Steel, Carbon Steel, Brass, Titanium</td>
                  <td>Fiber Sheet Cutting / Galvo Marking</td>
                  <td>Laser Cutter (FMC 280) / Laser Marker</td>
                </tr>
                <tr>
                  <td>Adhesive Vinyl, Reflective Sheeting, HTV, PPF</td>
                  <td>Optical Contour &amp; Drag-Knife Cutting</td>
                  <td>Cutting Plotter</td>
                </tr>
                <tr>
                  <td>Rigid Signage, Promotional Items, Packaging Cartons</td>
                  <td>UV-LED Curing &amp; Automated Sheet Finishing</td>
                  <td>UV-Curable Inkjet Printers / Digital Finishing</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBlockStart: "1.75rem" }}>
            <Button to="/knowledge-base" variant="primary">
              Open Knowledge Base
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
            <Button to="/product-enquiry?topic=Application+Labs" variant="outline">
              Request Application Lab Testing
            </Button>
          </div>
        </div>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
