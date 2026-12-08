import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { newsItems } from "../data/news";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function LatestNews() {
  const [leadNews, ...secondaryNews] = newsItems;

  return (
    <section className="section section--grey" id="latest-news">
      <div className="container">
        <SectionHeading
          eyebrow="Latest News &amp; Updates"
          title="Stay Informed With GCC Innovations &amp; Events"
          subtitle="Trade exhibitions, digital finishing updates, and technical knowledge releases."
          action={
            <Button to="/news" variant="navy" size="sm">
              View All News
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          }
        />

        <div className="news-editorial-layout">
          {leadNews && (
            <Link to="/news" className="news-feature-card">
              <div style={{ overflow: "hidden", background: "#eaf3ff" }}>
                <OptimizedImage src={leadNews.image} alt={leadNews.title} loading="lazy" width={720} height={420} />
              </div>
              <div style={{ padding: "1.2rem 1.35rem", display: "grid", gap: "0.45rem", alignContent: "start" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--electric)", fontWeight: 600 }}>
                  {leadNews.date} · {leadNews.category}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 700, color: "var(--dark-text)", lineHeight: 1.3 }}>
                  {leadNews.title}
                </h3>
                <p style={{ fontSize: "0.84rem", color: "var(--muted-text)", lineHeight: 1.5 }}>
                  {leadNews.summary}
                </p>
              </div>
            </Link>
          )}

          <div className="news-stack-list">
            {secondaryNews.map((item) => (
              <Link key={item.id} to="/news" className="news-compact-card">
                <div className="news-compact-card__img">
                  <OptimizedImage src={item.image} alt={item.title} loading="lazy" width={240} height={180} />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--electric)", marginBlockEnd: "0.2rem" }}>
                    {item.date} · {item.category}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 700, color: "var(--navy)", lineHeight: 1.35 }}>
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
