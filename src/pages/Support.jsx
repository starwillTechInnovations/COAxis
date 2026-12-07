import React from "react";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import { serviceOfferings, terminationPolicy } from "../data/services";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function Support() {
  return (
    <>
      <SeoMeta
        title="Support &amp; Customer Services"
        description="GCC Technical Support, Product Downloads, Product Training, Customer Service, Online Support, Out-of-Warranty Service, Application Labs, and Financing."
      />

      <PageBanner
        eyebrow="Customer Care"
        title="GCC Support &amp; Customer Services"
        description="Dedicated lifecycle services covering technical diagnostics, product downloads, operator training, application labs, and regional support."
        breadcrumbs={[{ label: "Support" }]}
      />

      <section className="section" id="technical-support">
        <div className="container">
          <SectionHeading
            eyebrow="Service Directory"
            title="Visual Support &amp; Service Channels"
            subtitle="Every GCC machine division is supported by regional service specialists, documentation, and application testing."
          />

          <div className="services-grid">
            {serviceOfferings.map((srv) => (
              <article key={srv.id} id={srv.id} className="service-card">
                <div className="service-card__media">
                  <OptimizedImage src={srv.image} alt={srv.title} loading="lazy" width={640} height={360} />
                </div>
                <div className="service-card__body">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                    <Wrench size={16} style={{ color: "var(--electric)" }} aria-hidden="true" />
                    <h3 style={{ fontSize: "1.08rem", fontWeight: 700, color: "var(--navy)" }}>
                      {srv.title}
                    </h3>
                  </div>
                  <p style={{ fontSize: "0.865rem", color: "var(--muted-text)", flex: 1 }}>
                    {srv.summary}
                  </p>
                  <div>
                    <Button to={srv.actionPath} variant="outline" size="sm">
                      {srv.actionLabel}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--grey" id="termination-policy">
        <div className="container">
          <div className="sidebar-card" style={{ background: "var(--white)", padding: "1.75rem" }}>
            <span className="badge badge--orange" style={{ justifySelf: "start" }}>
              Product Termination Policy
            </span>
            <h2 className="section-title">{terminationPolicy.title}</h2>
            <p style={{ color: "var(--muted-text)", maxWidth: "70ch" }}>
              {terminationPolicy.summary}
            </p>
            <ul style={{ display: "grid", gap: "0.55rem" }}>
              {terminationPolicy.checkpoints.map((cp) => (
                <li key={cp} style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", fontSize: "0.9rem" }}>
                  <CheckCircle2 size={16} style={{ color: "var(--electric)", flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                  <span>{cp}</span>
                </li>
              ))}
            </ul>
            <div>
              <Button to="/product-enquiry?topic=Out-of-Warranty+Service" variant="primary" size="md">
                Verify Legacy Spare Parts Availability
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
