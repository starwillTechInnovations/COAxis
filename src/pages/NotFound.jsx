import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <>
      <SeoMeta
        title="Page Not Found (404)"
        description="The requested GCC World page could not be found. Browse our laser engravers, cutters, markers, cutting plotters, or contact support."
        noindex={true}
      />

      <PageBanner
        eyebrow="404 Error"
        title="Requested Page Not Found"
        description="The URL you entered does not match an active GCC World product, application, or corporate resource."
        breadcrumbs={[{ label: "404 Not Found" }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: "680px" }}>
          <h2 className="section-title" style={{ marginBlockEnd: "0.75rem" }}>
            Continue Exploring GCC Machinery &amp; Resources
          </h2>
          <p style={{ color: "var(--muted-text)", marginBlockEnd: "1.75rem" }}>
            Use the navigation links below to inspect our six equipment divisions, nine core
            application guides, or reach our regional support teams.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
            <Button to="/" variant="primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Return to Homepage
            </Button>
            <Button to="/products" variant="outline">
              Explore Products
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="outline">
              Contact GCC Support
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
