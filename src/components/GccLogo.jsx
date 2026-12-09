import React from "react";

export default function GccLogo({
  variant = "header",
  className = "",
}) {
  const isFooter = variant === "footer";

  return (
    <img
      src={isFooter ? "/logo/coaxis-logo-white.png" : "/logo/coaxis-logo.png"}
      alt="COAxis"
      className={className}
      style={{
        blockSize: isFooter ? "78px" : "70px",
        inlineSize: "auto",
        objectFit: "contain",
        display: "block",
        background: "transparent",
      }}
    />
  );
}
