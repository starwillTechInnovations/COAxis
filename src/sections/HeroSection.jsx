import React, { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import gsap from "gsap";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";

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
        ".hero__tag",
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.55 }
      )
        .fromTo(
          ".hero__title",
          { x: -56, opacity: 0, clipPath: "inset(0 100% 0 0)" },
          { x: 0, opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.85 },
          "-=0.25"
        )
        .fromTo(
          ".hero__subtitle",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          "-=0.4"
        )
        .fromTo(
          ".hero__cta-primary",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.35"
        )
        .fromTo(
          ".hero__cta-secondary",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
          "-=0.25"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef} aria-label="GCC World Hero">
      <div className="hero__bg">
        {/* Static poster fallback for reduced-motion or instant LCP before video decodes */}
        <OptimizedImage
          src="/images/hero/hero-laser-operation.jpg"
          alt="GCC industrial laser cutting machine processing precision metal in operation"
          loading="eager"
          decoding="sync"
          fetchpriority="high"
          width={1280}
          height={852}
        />
        <video
          className="hero__video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero/hero-laser-operation.jpg"
          aria-hidden="true"
        >
          <source src="/videos/hero-laser-cutting.mp4" type="video/mp4" />
        </video>
        <div className="hero__scrim" />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__tag">
            <span className="hero__dot" aria-hidden="true" />
            <span>Precision · Innovation · Possibilities</span>
          </div>

          <h1 className="hero__title">
            Innovative Laser Solutions for a{" "}
            <span className="hero__title-accent">Smarter Tomorrow</span>
          </h1>

          <p className="hero__subtitle">
            Empowering industries with advanced laser engraving, cutting, marking and digital
            finishing solutions engineered for repeatable industrial accuracy.
          </p>

          <div className="hero__actions">
            <Button to="/products" variant="orange" size="lg" className="hero__cta-primary">
              Explore Products
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <Button to="/applications" variant="primary" size="lg" className="hero__cta-secondary">
              Discover Applications
            </Button>
            <Button
              variant="outline-light"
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
          </div>
        </div>
      </div>
    </section>
  );
}
