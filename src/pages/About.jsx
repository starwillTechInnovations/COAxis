import React from "react";
import { ArrowRight, Award, Globe } from "lucide-react";
import {
  companyMilestones,
  companyProfile,
  companyRecognitions,
  globalOffices,
} from "../data/news";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function About() {
  return (
    <>
      <SeoMeta
        title="About GCC World — Company Overview, Milestones & Global Presence"
        description="Founded in April 1989 in Taiwan, GCC (Great Computer Corporation) manufactures laser engravers, cutters, markers, cutting plotters, UV printers, and digital finishers."
      />

      <PageBanner
        eyebrow="Corporate Profile"
        title="About GCC World"
        description={companyProfile.overview}
        breadcrumbs={[{ label: "About Company" }]}
      />

      {/* Company Overview & Manufacturing Infrastructure */}
      <section className="section" id="philosophy">
        <div className="container intro-grid">
          <div className="intro-media">
            <OptimizedImage
              src="/images/company/gcc-factory-rd.jpg"
              alt="GCC manufacturing and R&D operations"
              loading="eager"
              width={960}
              height={600}
            />
            <div className="intro-badge">
              <strong style={{ display: "block", fontFamily: "var(--font-display)" }}>
                {companyProfile.legalName}
              </strong>
              <span style={{ fontSize: "0.8rem", color: "var(--muted-text)" }}>
                {companyProfile.stockListing}
              </span>
            </div>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            <div className="section-eyebrow">Business Philosophy &amp; Innovation</div>
            <h2 className="section-title">Engineering Dependability Since April 1989</h2>
            <p style={{ color: "var(--muted-text)" }}>{companyProfile.philosophy}</p>
            <p style={{ color: "var(--muted-text)" }}>{companyProfile.innovation}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBlockStart: "0.5rem" }}>
              <Button to="/products" variant="primary">
                Explore Machine Lines
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="outline">
                Contact Corporate Desk
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Company Milestones */}
      <section className="section section--grey" id="milestones">
        <div className="container">
          <SectionHeading
            eyebrow="Company Milestones"
            title="Verified Growth Timeline (1989 – Present)"
            subtitle="Key corporate, manufacturing, quality certification, and international expansion milestones."
          />

          <div className="milestones-grid">
            {companyMilestones.map((m) => (
              <article key={m.year} className="milestone-card">
                <div className="milestone-card__year">{m.year}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--navy)", marginBlockEnd: "0.4rem" }}>
                  {m.title}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--muted-text)" }}>{m.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <section className="section" id="recognitions">
        <div className="container">
          <SectionHeading
            eyebrow="Quality & Industry Awards"
            title="Recognitions &amp; Certifications"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
            {companyRecognitions.map((rec) => (
              <div
                key={rec}
                style={{
                  padding: "1.2rem",
                  borderRadius: "10px",
                  border: "1px solid var(--border-light)",
                  background: "var(--light-grey)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.65rem",
                }}
              >
                <Award size={20} style={{ color: "var(--orange)", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
                <span style={{ fontWeight: 600, color: "var(--dark-text)", fontSize: "0.94rem" }}>{rec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section section--light-blue" id="global-presence">
        <div className="container">
          <SectionHeading
            eyebrow="Global Presence"
            title="Headquarters, Branch Offices &amp; Logistics Hubs"
            subtitle="Serving global visual communication and industrial fabrication markets through regional subsidiaries and authorized distributors."
          />

          <div className="intro-grid" style={{ marginBlockEnd: "2.25rem" }}>
            <div className="intro-media">
              <img
                src="/images/company/global-presence-map.svg"
                alt="GCC Global Operations Network across Taiwan, USA, Europe and China"
                loading="lazy"
                width={800}
                height={500}
              />
            </div>

            <div style={{ display: "grid", gap: "1rem" }}>
              {globalOffices.map((off) => (
                <article
                  key={off.entity}
                  style={{
                    padding: "1.15rem",
                    borderRadius: "10px",
                    background: "#ffffff",
                    border: "1px solid #c5dbfa",
                    boxShadow: "0 4px 16px rgba(22, 119, 255, 0.06)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "#1677FF", fontSize: "0.8rem", fontFamily: "var(--font-mono)", marginBlockEnd: "0.25rem" }}>
                    <Globe size={14} aria-hidden="true" />
                    {off.region}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.08rem", color: "#1F2937" }}>
                    {off.entity}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "#F28C28", fontWeight: 600, marginBlock: "0.2rem" }}>
                    {off.location}
                  </p>
                  <p style={{ fontSize: "0.88rem", color: "#4B5563" }}>{off.role}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
