import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

const HERO_SLIDES = [
  {
    id: "slide-s400",
    eyebrow: "Precision · Innovation · Possibilities",
    titleStart: "Innovative Laser Solutions for a ",
    titleAccent: "Smarter Tomorrow",
    subtitle:
      "Empowering industries with LaserPro CO2 & fiber engraving, precision cutting, marking, and automated digital finishing solutions.",
    image: "/images/products/laser-engraver-s400.jpg",
    imageAlt: "GCC LaserPro S400 industrial CO2 laser engraving and cutting machine",
    badge: "LaserPro S400",
    badgeMeta: "Flagship CO2 / Dual-Laser System",
    primaryLabel: "Explore Products",
    primaryTo: "/products",
    secondaryLabel: "Discover Applications",
    secondaryTo: "/applications",
    showVideoCta: true,
  },
  {
    id: "slide-piolas",
    eyebrow: "Studio & Production Laser",
    titleStart: "LaserPro Piolas — ",
    titleAccent: "Compact Power, Infinite Precision",
    subtitle:
      "Panoramic illuminated viewing lid and clean studio ergonomics engineered for design labs, personalization shops, and prototyping.",
    image: "/images/products/laser-engraver-piolas.jpg",
    imageAlt: "GCC LaserPro Piolas illuminated laser engraver workstation",
    badge: "New Piolas Series",
    badgeMeta: "Panoramic LED Studio Chassis",
    primaryLabel: "View Piolas",
    primaryTo: "/products/laser-engraver/piolas",
    secondaryLabel: "All Laser Engravers",
    secondaryTo: "/products/laser-engraver",
    showVideoCta: false,
  },
  {
    id: "slide-jaguar6",
    eyebrow: "Vinyl & Protective Film Cutting",
    titleStart: "All-New Jaguar 6 ",
    titleAccent: "Precision Cutting Plotter",
    subtitle:
      "High-accuracy servo drive and Automatic-Aligning System (AAS II) contour registration for signage, wraps, and protective films.",
    image: "/images/products/cutting-plotter-jaguar-6.jpg",
    imageAlt: "GCC Jaguar 6 professional vinyl cutting plotter",
    badge: "All-New Jaguar 6",
    badgeMeta: "AAS II Contour Registration",
    primaryLabel: "View Jaguar 6",
    primaryTo: "/products/cutting-plotter/jaguar-6",
    secondaryLabel: "All Cutting Plotters",
    secondaryTo: "/products/cutting-plotter",
    showVideoCta: false,
  },
  {
    id: "slide-asc350",
    eyebrow: "Automated Digital Finishing",
    titleStart: "ASC-350 Automated ",
    titleAccent: "Digital Sheet Cutter",
    subtitle:
      "Unattended automatic sheet feeding paired with optical fiducial registration for die-less sticker, label, and packaging production.",
    image: "/images/products/cutting-plotter-asc-350.jpg",
    imageAlt: "GCC ASC-350 automatic sheet cutter for labels and packaging",
    badge: "ASC-350 Series",
    badgeMeta: "Die-Less Auto Sheet Feeding",
    primaryLabel: "View ASC-350",
    primaryTo: "/products/cutting-plotter/asc-350",
    secondaryLabel: "Digital Finishing",
    secondaryTo: "/products/digital-finishing-equipment",
    showVideoCta: false,
  },
];

export default function HeroSection({ onWatchVideo }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero__slide-first .hero__tag",
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.45 }
      )
        .fromTo(
          ".hero__slide-first .hero__title",
          { x: -42, opacity: 0, clipPath: "inset(0 100% 0 0)" },
          { x: 0, opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.75 },
          "-=0.2"
        )
        .fromTo(
          ".hero__slide-first .hero__subtitle",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.38"
        )
        .fromTo(
          ".hero__slide-first .hero__cta-primary",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48 },
          "-=0.3"
        )
        .fromTo(
          ".hero__slide-first .hero__cta-secondary",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
          "-=0.25"
        )
        .fromTo(
          ".hero__slide-first .hero__showcase-visual",
          { scale: 0.94, opacity: 0, x: 24 },
          { scale: 1, opacity: 1, x: 0, duration: 0.7 },
          "-=0.6"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero hero--light" ref={heroRef} aria-label="GCC World Equipment Showcase">
      <div className="container hero__slider-wrap">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          autoplay={{ delay: 5500, disableOnInteraction: true }}
          navigation
          pagination={{ clickable: true }}
          className="hero-swiper"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const HeadingTag = idx === 0 ? "h1" : "h2";
            return (
              <SwiperSlide key={slide.id}>
                <div className={`hero__split-grid ${idx === 0 ? "hero__slide-first" : ""}`}>
                  <div className="hero__content">
                    <div className="hero__tag">
                      <span className="hero__dot" aria-hidden="true" />
                      <span>{slide.eyebrow}</span>
                    </div>

                    <HeadingTag className="hero__title">
                      {slide.titleStart}
                      <span className="hero__title-accent">{slide.titleAccent}</span>
                    </HeadingTag>

                    <p className="hero__subtitle">{slide.subtitle}</p>

                    <div className="hero__actions">
                      <Button to={slide.primaryTo} variant="orange" size="lg" className="hero__cta-primary">
                        {slide.primaryLabel}
                        <ArrowRight size={17} aria-hidden="true" />
                      </Button>
                      <Button to={slide.secondaryTo} variant="outline" size="lg" className="hero__cta-secondary">
                        {slide.secondaryLabel}
                      </Button>
                      {slide.showVideoCta && (
                        <Button
                          variant="ghost"
                          size="lg"
                          className="hero__cta-secondary"
                          onClick={() =>
                            onWatchVideo?.({
                              title: "GCC LaserPro S400 Dual Laser System Demonstration",
                              category: "Official GCC Demonstration",
                              machine: "LaserPro S400",
                              youtubeId: "kF4b-RABB2Y",
                              summary:
                                "Official GCC World machine demonstration showcasing dual-laser engraving, cutting, and SmartLID™ engineering.",
                            })
                          }
                        >
                          <Play size={16} aria-hidden="true" />
                          Watch Video
                        </Button>
                      )}
                    </div>
                  </div>

                  <Link
                    to={slide.primaryTo}
                    className="hero__showcase-visual"
                    aria-label={`${slide.badge} — ${slide.badgeMeta}`}
                  >
                    <div className="hero__machine-stage">
                      <OptimizedImage
                        src={slide.image}
                        alt={slide.imageAlt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding={idx === 0 ? "sync" : "async"}
                        fetchpriority={idx === 0 ? "high" : undefined}
                        width={640}
                        height={640}
                      />
                      <div className="hero__floor-shadow" aria-hidden="true" />
                    </div>
                    <div className="hero__machine-chip">
                      <span className="badge badge--orange">{slide.badge}</span>
                      <span className="hero__machine-meta">{slide.badgeMeta}</span>
                    </div>
                  </Link>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
