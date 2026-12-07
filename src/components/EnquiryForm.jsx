import React, { useId, useMemo, useRef, useState } from "react";
import { Info, Send } from "lucide-react";
import { productCategories, products } from "../data/products";
import { applications } from "../data/applications";
import { siteMetadata } from "../data/navigation";
import { trackEvent } from "../utils/analytics";
import Button from "./Button";

const INITIAL = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "",
  productCategory: "",
  productModel: "",
  application: "",
  message: "",
};

function validateField(name, value) {
  const v = value.trim();
  if (name === "fullName" && v.length < 2) return "Full Name is required (at least 2 characters).";
  if (name === "companyName" && v.length < 2) return "Company Name is required.";
  if (name === "email") {
    if (!v) return "Email Address is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address (e.g. name@company.com).";
  }
  if (name === "phone") {
    if (!v) return "Phone Number is required.";
    if (!/^[+\d\s()-]{7,22}$/.test(v)) return "Enter a valid phone number (7–22 digits/symbols).";
  }
  if (name === "country" && v.length < 2) return "Country is required.";
  if (name === "message" && v.length < 10) {
    return "Please enter enquiry details (at least 10 characters).";
  }
  return "";
}

export default function EnquiryForm({
  defaultCategory = "",
  defaultModel = "",
  defaultApplication = "",
  headingId,
}) {
  const uid = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState({
    ...INITIAL,
    productCategory: defaultCategory,
    productModel: defaultModel,
    application: defaultApplication,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [demoPayload, setDemoPayload] = useState(null);

  const availableModels = useMemo(() => {
    if (!values.productCategory) return products;
    return products.filter(
      (p) =>
        p.categoryName === values.productCategory ||
        p.categorySlug === values.productCategory
    );
  }, [values.productCategory]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "productCategory" ? { productModel: "" } : {}),
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value.trim() && !errors[name]) return;
    const msg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = ["fullName", "companyName", "email", "phone", "country", "message"];
    const nextErrors = {};
    for (const key of requiredFields) {
      const msg = validateField(key, values[key]);
      if (msg) nextErrors[key] = msg;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = requiredFields.find((k) => nextErrors[k]);
      formRef.current?.querySelector(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      trackEvent("generate_lead_demo", {
        category: values.productCategory || "General",
        model: values.productModel || "Unspecified",
        country: values.country,
      });
      setDemoPayload({
        ...values,
        endpoint: `${siteMetadata.apiConfig.baseUrl || "<FastAPI_HOST>"}${siteMetadata.apiConfig.endpoints.enquiries}`,
        timestamp: new Date().toISOString(),
      });
    }, 450);
  };

  return (
    <form
      ref={formRef}
      className="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
    >
      {demoPayload && (
        <div className="form-demo-notice" role="status" aria-live="polite">
          <Info size={20} style={{ flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
          <div>
            <strong>Frontend Demo Mode — Enquiry Validated Locally (Not Sent to Server)</strong>
            <div style={{ marginBlockStart: "0.25rem" }}>
              No FastAPI backend is connected in this environment yet. All form fields passed
              client-side validation and are structured for{" "}
              <code>POST {demoPayload.endpoint}</code>. To submit a live inquiry now, please visit{" "}
              <a
                href={siteMetadata.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "underline", fontWeight: 600 }}
              >
                www.gccworld.com
              </a>
              .
            </div>
          </div>
        </div>
      )}

      <div className="form-row-2">
        <div className="form-field">
          <label htmlFor={`${uid}-fullName`}>
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.fullName ? "true" : undefined}
          />
          {errors.fullName && <span className="form-field__error">{errors.fullName}</span>}
        </div>

        <div className="form-field">
          <label htmlFor={`${uid}-companyName`}>
            Company Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-companyName`}
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            placeholder="Company or organization"
            value={values.companyName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.companyName ? "true" : undefined}
          />
          {errors.companyName && <span className="form-field__error">{errors.companyName}</span>}
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-field">
          <label htmlFor={`${uid}-email`}>
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="name@company.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.email ? "true" : undefined}
          />
          {errors.email && <span className="form-field__error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <label htmlFor={`${uid}-phone`}>
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+1 555 234 5678"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.phone ? "true" : undefined}
          />
          {errors.phone && <span className="form-field__error">{errors.phone}</span>}
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-field">
          <label htmlFor={`${uid}-country`}>
            Country <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-country`}
            name="country"
            type="text"
            required
            autoComplete="country-name"
            placeholder="e.g., United States, Germany, Taiwan"
            value={values.country}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.country ? "true" : undefined}
          />
          {errors.country && <span className="form-field__error">{errors.country}</span>}
        </div>

        <div className="form-field">
          <label htmlFor={`${uid}-application`}>Application</label>
          <select
            id={`${uid}-application`}
            name="application"
            value={values.application}
            onChange={handleChange}
          >
            <option value="">Select primary application</option>
            {applications.map((a) => (
              <option key={a.id} value={a.name}>
                {a.name} — {a.tagline}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-field">
          <label htmlFor={`${uid}-category`}>Product Interested In (Category)</label>
          <select
            id={`${uid}-category`}
            name="productCategory"
            value={values.productCategory}
            onChange={handleChange}
          >
            <option value="">All Categories</option>
            {productCategories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor={`${uid}-model`}>Product Model</label>
          <select
            id={`${uid}-model`}
            name="productModel"
            value={values.productModel}
            onChange={handleChange}
          >
            <option value="">Select a machine model (optional)</option>
            {availableModels.map((m) => (
              <option key={m.id} value={m.name}>
                {m.name} ({m.categoryName})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor={`${uid}-message`}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          placeholder="Describe your materials, production volume, or technical inquiry..."
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.message ? "true" : undefined}
        />
        {errors.message && <span className="form-field__error">{errors.message}</span>}
      </div>

      <div>
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          <Send size={17} aria-hidden="true" />
          {submitting ? "Validating Enquiry..." : "Submit Enquiry (Frontend Demo)"}
        </Button>
      </div>
    </form>
  );
}
