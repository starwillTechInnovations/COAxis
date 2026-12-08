import React, { useId, useState } from "react";
import { Info, Send } from "lucide-react";
import { productCategories } from "../data/products";
import { siteMetadata } from "../data/navigation";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import Button from "../components/Button";

export default function DistributorRegistration() {
  const uid = useId();
  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    country: "",
    territory: "",
    productInterest: "All GCC Divisions",
    notes: "",
  });
  const [error, setError] = useState("");
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.companyName.trim() || !form.contactName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.country.trim()) {
      setError("Please complete Company Name, Contact Name, a valid Email Address, and Country.");
      return;
    }
    setError("");
    setSubmittedDemo(true);
  };

  return (
    <>
      <SeoMeta
        title="Distributor Registration — Partner with GCC World"
        description="Apply to become an authorized GCC World distributor for cutting plotters, LaserPro engravers/cutters, StellarMark laser markers, UV printers, and digital finishing."
      />

      <PageBanner
        eyebrow="Channel Partnership"
        title="GCC Distributor Registration"
        description="Expand your industrial equipment portfolio with GCC's globally recognized laser, plotting, UV-LED, and digital finishing machinery."
        breadcrumbs={[
          { label: "Support", path: "/support" },
          { label: "Distributor Registration" },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="enquiry-grid">
            <div className="enquiry-aside">
              <div>
                <span className="badge badge--orange" style={{ marginBlockEnd: "0.75rem" }}>
                  Authorized Partner Network
                </span>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.55rem", color: "var(--dark-text)", marginBlockEnd: "0.65rem" }}>
                  Why Partner with GCC?
                </h2>
                <p style={{ color: "var(--muted-text)", fontSize: "0.94rem" }}>
                  GCC partners receive factory technical training, marketing collateral, demo unit
                  programs, and direct access to spare parts across Taiwan, North America, Europe,
                  and China hubs.
                </p>
              </div>
              <div style={{ fontSize: "0.86rem", color: "var(--muted-text)" }}>
                Ready for FastAPI backend endpoint: <code>POST {siteMetadata.apiConfig.endpoints.distributors}</code>
              </div>
            </div>

            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--navy)" }}>
                Partner Application Form
              </h2>

              {error && (
                <div style={{ padding: "0.85rem", borderRadius: "8px", background: "#fef2f2", border: "1px solid #fca5a5", color: "#991b1b", fontSize: "0.9rem" }}>
                  {error}
                </div>
              )}

              {submittedDemo && (
                <div className="form-demo-notice" role="status" aria-live="polite">
                  <Info size={20} style={{ flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
                  <div>
                    <strong>Frontend Demo Mode — Partner Application Validated Locally</strong>
                    <div>
                      No backend server is connected yet. For official distributor inquiries today,
                      please submit via{" "}
                      <a href={siteMetadata.website} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 600 }}>
                        www.gccworld.com
                      </a>
                      .
                    </div>
                  </div>
                </div>
              )}

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor={`${uid}-comp`}>Company Name *</label>
                  <input
                    id={`${uid}-comp`}
                    type="text"
                    required
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor={`${uid}-name`}>Primary Contact Name *</label>
                  <input
                    id={`${uid}-name`}
                    type="text"
                    required
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor={`${uid}-email`}>Business Email *</label>
                  <input
                    id={`${uid}-email`}
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor={`${uid}-phone`}>Phone Number</label>
                  <input
                    id={`${uid}-phone`}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor={`${uid}-country`}>Country *</label>
                  <input
                    id={`${uid}-country`}
                    type="text"
                    required
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor={`${uid}-div`}>Target Equipment Lines</label>
                  <select
                    id={`${uid}-div`}
                    value={form.productInterest}
                    onChange={(e) => setForm({ ...form, productInterest: e.target.value })}
                  >
                    <option value="All GCC Divisions">All GCC Divisions</option>
                    {productCategories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor={`${uid}-notes`}>Company Background &amp; Territory Coverage</label>
                <textarea
                  id={`${uid}-notes`}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Describe your sales territory, service capabilities, and current equipment lines..."
                />
              </div>

              <div>
                <Button type="submit" variant="primary" size="lg">
                  <Send size={16} aria-hidden="true" />
                  Submit Partner Application (Demo)
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
