import React from "react";
import { useSearchParams } from "react-router-dom";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import EnquiryForm from "../components/EnquiryForm";

export default function ProductEnquiry() {
  const [searchParams] = useSearchParams();
  const defaultCategory = searchParams.get("category") || "";
  const defaultModel = searchParams.get("model") || "";
  const defaultApplication = searchParams.get("application") || "";
  const topic = searchParams.get("topic") || "Product Quotation & Sample Testing";

  return (
    <>
      <SeoMeta
        title="Product Enquiry — Request a Quote from GCC World"
        description="Submit a product enquiry for GCC laser engraving machines, laser cutting machines, laser markers, cutting plotters, UV printers, or digital finishing."
      />

      <PageBanner
        eyebrow={topic}
        title="Product Enquiry &amp; Quote Request"
        description="Complete the focused technical enquiry form below so GCC applications specialists can match a machine configuration to your materials."
        breadcrumbs={[
          { label: "Contact", path: "/contact" },
          { label: "Product Enquiry" },
        ]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: "820px" }}>
          <div
            style={{
              background: "var(--white)",
              border: "1px solid var(--border-light)",
              borderRadius: "14px",
              padding: "clamp(1.5rem, 3.5vw, 2.5rem)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <h2
              id="dedicated-product-enquiry-title"
              className="section-title"
              style={{ marginBlockEnd: "0.5rem" }}
            >
              Tell Us About Your Production Requirements
            </h2>
            <p style={{ color: "var(--muted-text)", marginBlockEnd: "1.5rem" }}>
              Select your product category, model, and application below. All fields are validated
              on the frontend and prepared for future FastAPI integration.
            </p>

            <EnquiryForm
              defaultCategory={defaultCategory}
              defaultModel={defaultModel}
              defaultApplication={defaultApplication}
              headingId="dedicated-product-enquiry-title"
            />
          </div>
        </div>
      </section>
    </>
  );
}
