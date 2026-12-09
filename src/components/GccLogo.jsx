import React from "react";

export default function GccLogo({
  variant = "header",
  className = "",
}) {
  const isFooter = variant === "footer";

  if (isFooter) {
    return (
      <span
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderRadius: "10px",
          padding: "0.45rem 0.7rem",
          boxShadow: "0 4px 14px rgba(0, 0, 0, 0.14)",
        }}
      >
        <img
          src="/logo/coaxis-logo.jpg"
          alt="COAxis"
          style={{
            blockSize: "64px",
            inlineSize: "auto",
            objectFit: "contain",
            display: "block",
          }}
        />
      </span>
    );
  }

  return (
    <img
      src="/logo/coaxis-logo.jpg"
      alt="COAxis"
      className={className}
      style={{
        blockSize: "54px",
        inlineSize: "auto",
        objectFit: "contain",
        mixBlendMode: "multiply",
        display: "block",
      }}
    />
  );
}
