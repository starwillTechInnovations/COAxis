import React from "react";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { successStories } from "../data/applications";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

export default function SuccessStories() {
  return (
    <section className="section section--grey" id="customer-success">
      <div className="container">
        <SectionHeading
          eyebrow="Showcase &amp; Success Stories"
          title="Real Solutions. Real Industrial Results."
          subtitle="Explore featured industrial project installations, finished application photographs, and customer feedback."
          action={
            <Button to="/success-stories" variant="navy" size="sm">
              View All Stories
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          }
        />

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={18}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="stories-swiper"
        >
          {successStories.map((story) => (
            <SwiperSlide key={story.id} style={{ height: "auto" }}>
              <article className="story-card story-card--showcase" style={{ height: "100%" }}>
                <div className="story-card__media story-card__media--large">
                  <OptimizedImage
                    src={story.image}
                    alt={`${story.title} — ${story.machineUsed}`}
                    loading="lazy"
                    width={760}
                    height={440}
                  />
                </div>
                <div className="story-card__body">
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                    <span className="badge badge--blue">{story.industry}</span>
                    <span className="badge badge--orange">{story.machineUsed}</span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)", lineHeight: 1.3 }}>
                    {story.title}
                  </h3>
                  <p style={{ fontSize: "0.84rem", color: "var(--muted-text)", flex: 1, lineHeight: 1.5 }}>
                    {story.description}
                  </p>
                  <blockquote className="story-card__quote">
                    &ldquo;{story.testimonial}&rdquo;
                  </blockquote>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
