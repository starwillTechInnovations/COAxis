import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Globe, MapPin } from "lucide-react";
import { footerGroups, siteMetadata } from "../data/navigation";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Newsletter />

      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="site-logo" aria-label="GCC World Home">
            <img src="/logo/gcc-mark.svg" alt="" className="site-logo__mark" width={38} height={38} />
            <span>
              <span className="site-logo__name" style={{ color: "#ffffff" }}>
                GCC
              </span>
              <span className="site-logo__sub" style={{ color: "#94a3b8" }}>
                Great Computer Corp.
              </span>
            </span>
          </Link>

          <p>
            Established in {siteMetadata.founded} in Taiwan, GCC designs and manufactures laser
            engraving, cutting, marking, vinyl plotting, UV-LED printing, and digital finishing
            solutions.
          </p>

          <div style={{ display: "grid", gap: "0.5rem", fontSize: "0.86rem", color: "#cbd5e1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <MapPin size={15} style={{ color: "var(--orange)" }} aria-hidden="true" />
              <span>Headquarters: {siteMetadata.headquarters}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Globe size={15} style={{ color: "#60a5fa" }} aria-hidden="true" />
              <a
                href={siteMetadata.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}
              >
                www.gccworld.com
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="footer-col__title">{group.title}</h3>
            <ul className="footer-links">
              {group.links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer-bottom">
        <span>
          &copy; {new Date().getFullYear()} {siteMetadata.companyName}. All rights reserved.
        </span>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.95rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            alignItems: "center",
          }}
        >
          <span>ISO 9001 Quality System</span>
          <a href="/sitemap.xml" style={{ color: "#93C5FD" }}>
            XML Sitemap
          </a>
          <Link to="/support#termination-policy">Lifecycle Policy</Link>
        </div>
      </div>
    </footer>
  );
}
