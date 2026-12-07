import React from "react";
import { applications } from "../data/applications";
import SeoMeta from "../components/SeoMeta";
import PageBanner from "../components/PageBanner";
import ApplicationCard from "../components/ApplicationCard";

export default function Applications() {
  return (
    <>
      <SeoMeta
        title="Industrial &amp; Creative Applications"
        description="Explore GCC World's nine core application categories: Film Cutting, Glass, Gift Items, Jewelry, Plastic, Stamp, Sign & Display, Textile, and Woodworking."
      />

      <PageBanner
        eyebrow="Applications Portfolio"
        title="Nine Core Industrial &amp; Creative Applications"
        description="Discover how GCC laser engravers, cutters, markers, cutting plotters, UV-LED printers, and digital finishers process diverse substrates."
        breadcrumbs={[{ label: "Applications" }]}
      />

      <section className="section">
        <div className="container">
          <div className="applications-bento">
            {applications.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
