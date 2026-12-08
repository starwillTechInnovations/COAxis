import React from "react";
import { useSearchParams } from "react-router-dom";
import { ExternalLink, Globe, MapPin } from "lucide-react";
import { globalOffices } from "../data/news";
import { siteMetadata } from "../data/navigation";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import EnquiryForm from "../components/EnquiryForm";
import Button from "../components/Button";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const defaultCategory = searchParams.get("category") || "";
  const defaultModel = searchParams.get("model") || "";
  const defaultApplication = searchParams.get("application") || "";
  const topic = searchParams.get("topic") || "Product & Technical Inquiry";

  return (
    <>
      <SeoMeta
        title="Contact GCC World — Product Inquiry, Support & Global Offices"
        description="Contact GCC World headquarters in Taiwan or regional branches in the USA, Europe, and China for product inquiries, technical support, or distributor partnership."
      />

      <PageBanner
        eyebrow="Global Contact"
        title="Contact GCC World"
        description="Reach GCC corporate headquarters, regional branch offices, customer service, or submit a structured product enquiry."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="section">
        <div className="container">
          <div className="enquiry-grid">
            <div className="enquiry-aside">
              <div style={{ display: "grid", gap: "1.25rem" }}>
                <div>
                  <span className="badge badge--orange" style={{ marginBlockEnd: "0.6rem" }}>
                    {topic}
                  </span>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.55rem", color: "var(--dark-text)" }}>
                    Global Branch Offices
                  </h2>
                  <p style={{ color: "var(--muted-text)", fontSize: "0.92rem", marginBlockStart: "0.4rem" }}>
                    GCC supports international customers through its Taiwan headquarters, regional
                    subsidiaries, and authorized local distributors.
                  </p>
                </div>

                <div style={{ display: "grid", gap: "0.85rem" }}>
                  {globalOffices.map((off) => (
                    <div
                      key={off.entity}
                      style={{
                        padding: "0.85rem",
                        borderRadius: "8px",
                        background: "#ffffff",
                        border: "1px solid #c5dbfa",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", color: "#1677FF" }}>
                        <MapPin size={14} aria-hidden="true" />
                        <strong>{off.entity}</strong>
                      </div>
                      <div style={{ fontSize: "0.84rem", color: "var(--dark-text)", marginBlockStart: "0.2rem" }}>
                        {off.location}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: "grid", gap: "0.65rem" }}>
                <Button to="/support" variant="outline-light" size="sm">
                  Support &amp; Technical Care
                </Button>
                <Button to="/distributor-registration" variant="outline-light" size="sm">
                  Distributor Registration
                </Button>
                <Button
                  href={siteMetadata.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="orange"
                  size="sm"
                >
                  <Globe size={15} aria-hidden="true" />
                  Official Portal: www.gccworld.com
                  <ExternalLink size={14} aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div>
              <h2
                id="contact-enquiry-title"
                style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", color: "var(--navy)", marginBlockEnd: "1.15rem" }}
              >
                Product &amp; Technical Enquiry Form
              </h2>
              <EnquiryForm
                defaultCategory={defaultCategory}
                defaultModel={defaultModel}
                defaultApplication={defaultApplication}
                headingId="contact-enquiry-title"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Regional Hub Overview Map Visual */}
      <section className="section section--grey">
        <div className="container">
          <div className="detail-split">
            <div>
              <h2 className="section-title" style={{ marginBlockEnd: "0.75rem" }}>
                Regional Logistics &amp; Demonstration Network
              </h2>
              <p style={{ color: "var(--muted-text)", marginBlockEnd: "1rem" }}>
                With regional operations in New Taipei City (Taiwan), Walnut, California (USA),
                Moerdijk / Netherlands (Europe), and Shanghai (China), GCC coordinates equipment
                shipments, application lab sample testing, and distributor service worldwide.
              </p>
              <Button to="/about#global-presence" variant="navy" size="sm">
                View Global Presence Details
              </Button>
            </div>
            <div className="intro-media">
              <img
                src="/images/company/global-presence-map.svg"
                alt="GCC World Global Hubs Map"
                loading="lazy"
                width={800}
                height={500}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
