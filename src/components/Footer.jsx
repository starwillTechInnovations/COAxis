import React from "react";
import { Link } from "react-router-dom";
import { siteMetadata } from "../data/navigation";
import Newsletter from "./Newsletter";

const footerColumns = [
  {
    id: "col-company-apps",
    sections: [
      {
        title: "Company",
        links: [
          { label: "About GCC", path: "/about" },
          { label: "Milestones", path: "/about#milestones" },
          { label: "Recognitions", path: "/about#recognitions" },
          { label: "News / Events", path: "/news" },
        ],
      },
      {
        title: "Applications",
        links: [
          { label: "Industries", path: "/applications" },
          { label: "Sample Gallery", path: "/showcase" },
          { label: "Showcase Videos", path: "/showcase-videos" },
          { label: "Success Stories", path: "/success-stories" },
        ],
      },
    ],
  },
  {
    id: "col-products",
    sections: [
      {
        title: "Products",
        links: [
          { label: "Cutting Plotter", path: "/products/cutting-plotter" },
          { label: "Laser Engraver", path: "/products/laser-engraver" },
          { label: "Laser Cutter", path: "/products/laser-cutter" },
          { label: "Laser Marker", path: "/products/laser-marker" },
          { label: "UV-Curable Inkjet Printers", path: "/products/uv-curable-inkjet-printers" },
          { label: "Digital Finishing Equipment", path: "/products/digital-finishing-equipment" },
        ],
      },
    ],
  },
  {
    id: "col-tech-support",
    sections: [
      {
        title: "Technology",
        links: [
          { label: "Knowledge Base", path: "/knowledge-base" },
          { label: "Technology Videos", path: "/showcase-videos" },
          { label: "Laser Engraving", path: "/technology" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Tech Support", path: "/support" },
          { label: "Download Area", path: "/downloads" },
          { label: "Product Termination Policy", path: "/support#termination-policy" },
          { label: "Out of Warranty Service", path: "/support#policies" },
        ],
      },
    ],
  },
  {
    id: "col-contact-links",
    sections: [
      {
        title: "Contact",
        links: [
          { label: "Customer Service", path: "/contact" },
          { label: "Become a Distributor", path: "/distributor-registration" },
          { label: "Product Inquiry", path: "/product-enquiry" },
          { label: "Others", path: "/contact" },
          { label: "GCC Branch Offices", path: "/about#global-presence" },
        ],
      },
      {
        title: "Link",
        links: [
          { label: "GCC Distributor Club", href: siteMetadata.website },
          { label: "GCC Club", href: siteMetadata.website },
          { label: "GCC Web Shop", href: siteMetadata.website },
          { label: "GCC GreatCut-S", path: "/downloads" },
          { label: "Financing Service", path: "/support" },
        ],
      },
    ],
  },
];

function GccWhiteWordmark() {
  return (
    <svg
      width="116"
      height="34"
      viewBox="0 0 116 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="GCC"
      role="img"
    >
      {/* G */}
      <path
        d="M17.5 4H10C4.8 4 1 7.8 1 13V21C1 26.2 4.8 30 10 30H22V15.5H12.5V20.5H16.8V24.8H10.5C8 24.8 6.4 23.2 6.4 20.6V13.4C6.4 10.8 8 9.2 10.5 9.2H22V4H17.5Z"
        fill="#FFFFFF"
      />
      {/* C */}
      <path
        d="M35.5 4H47.5V9.2H36C33.5 9.2 31.9 10.8 31.9 13.4V20.6C31.9 23.2 33.5 24.8 36 24.8H47.5V30H35.5C30.3 30 26.5 26.2 26.5 21V13C26.5 7.8 30.3 4 35.5 4Z"
        fill="#FFFFFF"
      />
      {/* C */}
      <path
        d="M61 4H73V9.2H61.5C59 9.2 57.4 10.8 57.4 13.4V20.6C57.4 23.2 59 24.8 61.5 24.8H73V30H61C55.8 30 52 26.2 52 21V13C52 7.8 55.8 4 61 4Z"
        fill="#FFFFFF"
      />
      {/* Trailing pixel speed motif matching official GCC mark */}
      <rect x="75" y="25.5" width="4.5" height="4.5" fill="#FFFFFF" />
      <rect x="81" y="22.5" width="4" height="4" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="81" y="27.5" width="4" height="4" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="86.5" y="25" width="3.5" height="3.5" fill="#FFFFFF" fillOpacity="0.82" />
      <rect x="91.5" y="22.5" width="3" height="3" fill="#FFFFFF" fillOpacity="0.72" />
      <rect x="91.5" y="27.5" width="3" height="3" fill="#FFFFFF" fillOpacity="0.72" />
      <rect x="96" y="25.2" width="2.6" height="2.6" fill="#FFFFFF" fillOpacity="0.58" />
      <rect x="100" y="27.2" width="2.2" height="2.2" fill="#FFFFFF" fillOpacity="0.45" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <Newsletter />

      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-brand__logo" aria-label="GCC World Home">
            <GccWhiteWordmark />
          </Link>

          <p className="footer-brand__tagline">
            Innovation with a<br />
            Human Touch
          </p>
        </div>

        {footerColumns.map((column) => (
          <div key={column.id} className="footer-col-stack">
            {column.sections.map((section) => (
              <div key={section.title} className="footer-group">
                <h3 className="footer-col__title">{section.title}</h3>
                <ul className="footer-links">
                  {section.links.map((link) => (
                    <li key={`${section.title}-${link.label}`}>
                      {link.href ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.path}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="container">
        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {siteMetadata.companyName}. All rights reserved.
          </span>
          <div className="footer-bottom__meta">
            <span>{siteMetadata.headquarters}</span>
            <span>ISO 9001 Quality System</span>
            <a href="/sitemap.xml">XML Sitemap</a>
            <Link to="/support#termination-policy">Lifecycle Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
