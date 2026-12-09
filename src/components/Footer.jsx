import React from "react";
import { Link } from "react-router-dom";
import { siteMetadata } from "../data/navigation";
import GccLogo from "./GccLogo";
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

export default function Footer() {
  return (
    <footer className="site-footer">
      <Newsletter />

      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-brand__logo" aria-label="GCC World Home">
            <GccLogo color="#FFFFFF" width={116} height={34} />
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
