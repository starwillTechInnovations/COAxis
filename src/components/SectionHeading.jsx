import React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  action = null,
}) {
  return (
    <div className={`section-heading ${align === "center" ? "section-heading--center" : ""}`}>
      <div>
        {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
        {title && <h2 className="section-title">{title}</h2>}
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
