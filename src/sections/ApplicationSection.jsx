import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { applications } from "../data/applications";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function ApplicationSection() {
  return (
    <section className="section section--light-blue" id="applications-showcase" aria-label="Applications Bento Showcase">
      <div className="container">
        <SectionHeading
          eyebrow="Applications · Materials &amp; Industries"
          title="Discover Endless Possibilities Across Nine Core Fields"
          subtitle="From precision vinyl and protective film cutting to jewelry hallmarks, glass etching, industrial plastics, rubber stamps, signage, textiles, and woodworking."
          action={
            <Button to="/applications" variant="orange" size="md">
              Explore Applications
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          }
        />

        <div className="apps-bento-collage" role="list" aria-label="Nine GCC Application Categories">
          {applications.map((app, idx) => (
            <Link
              key={app.id}
              to={`/applications/${app.slug}`}
              className={`app-bento-tile app-bento-tile--${idx + 1}`}
              role="listitem"
            >
              <div className="app-bento-tile__media">
                <OptimizedImage
                  src={app.image}
                  alt={`${app.name} — ${app.tagline}`}
                  loading="lazy"
                  width={idx === 0 || idx === 6 ? 760 : 520}
                  height={idx === 0 || idx === 6 ? 480 : 320}
                />
              </div>
              <div className="app-bento-tile__overlay">
                <div className="app-bento-tile__top">
                  <span className="app-bento-tile__label">{app.name}</span>
                  <span className="app-bento-tile__arrow" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </div>
                <p className="app-bento-tile__tagline">{app.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
