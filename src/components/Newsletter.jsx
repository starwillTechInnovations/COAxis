import React, { useState } from "react";
import { Info } from "lucide-react";
import { trackEvent } from "../utils/analytics";
import Button from "./Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = email.trim();
    if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError("Please enter a valid corporate email address.");
      setStatus("");
      return;
    }
    setError("");
    trackEvent("newsletter_demo_validate");
    setStatus("Validated in frontend demo mode (ready for FastAPI /api/v1/newsletter integration).");
    setEmail("");
  };

  return (
    <div className="newsletter-band">
      <div className="container newsletter-grid">
        <div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", marginBlockEnd: "0.3rem" }}>
            GCC Product &amp; Engineering Updates
          </h3>
          <p style={{ color: "var(--muted-text)", fontSize: "0.92rem" }}>
            Receive updates on new LaserPro, StellarMark, Cutting Plotter, and Digital Finishing releases.
          </p>
        </div>

        <form className="newsletter-form" onSubmit={handleSubmit} noValidate aria-label="Newsletter signup">
          <label htmlFor="footer-newsletter-email" className="visually-hidden">
            Email Address
          </label>
          <input
            id="footer-newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your business email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
          />
          <Button type="submit" variant="orange" size="md">
            Subscribe
          </Button>
          <div aria-live="polite" style={{ flexBasis: "100%", fontSize: "0.84rem" }}>
            {error && <span style={{ color: "#dc2626" }}>{error}</span>}
            {status && (
              <span style={{ color: "var(--electric)", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                <Info size={15} aria-hidden="true" />
                {status}
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
