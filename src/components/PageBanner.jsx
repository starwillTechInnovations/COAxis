import React from "react";
import Breadcrumb from "./Breadcrumb";

export default function PageBanner({ eyebrow, title, description, breadcrumbs = [] }) {
  return (
    <div className="page-banner">
      <div className="container">
        {breadcrumbs.length > 0 && <Breadcrumb items={breadcrumbs} />}
        {eyebrow && (
          <div className="section-eyebrow" style={{ color: "#60A5FA" }}>
            {eyebrow}
          </div>
        )}
        <h1 className="page-banner__title">{title}</h1>
        {description && <p className="page-banner__desc">{description}</p>}
      </div>
    </div>
  );
}
