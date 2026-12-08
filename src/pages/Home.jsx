import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Download, Headphones, Play, ZoomIn } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { sampleGalleryItems, showcaseVideos } from "../data/applications";
import { knowledgeArticles } from "../data/services";
import { companyProfile } from "../data/news";
import SeoMeta from "../components/SeoMeta";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import OptimizedImage from "../components/OptimizedImage";
import VideoModal from "../components/VideoModal";
import LightboxModal from "../components/LightboxModal";

import HeroSection from "../sections/HeroSection";
import ProductSection from "../sections/ProductSection";
import ApplicationSection from "../sections/ApplicationSection";
import WhyChooseGCC from "../sections/WhyChooseGCC";
import TechnologySection from "../sections/TechnologySection";
import SuccessStories from "../sections/SuccessStories";
import LatestNews from "../sections/LatestNews";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const homeRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  const previewSamples = sampleGalleryItems.slice(0, 6);
  const [leadVideo, ...railVideos] = showcaseVideos;

  useEffect(() => {
    const root = homeRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // 1. Section headings fade-up on scroll
      gsap.utils.toArray(".section-heading").forEach((heading) => {
        gsap.from(heading, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            once: true,
          },
        });
      });

      // 2. Clean image reveals
      gsap.utils.toArray('[data-gsap="reveal-img"]').forEach((media) => {
        gsap.from(media, {
          scale: 0.96,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: media,
            start: "top 86%",
            once: true,
          },
        });
      });

      // 3. Animated factual counters in Company Intro
      gsap.utils.toArray("[data-gsap-count]").forEach((el) => {
        const targetVal = Number(el.getAttribute("data-gsap-count") || 0);
        const startVal = Number(el.getAttribute("data-gsap-start") || 0);
        const obj = { val: startVal };
        gsap.to(obj, {
          val: targetVal,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });

      // 4. Products Bento staggered entrance (once)
      gsap.from(".products-bento-card", {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".products-bento-grid",
          start: "top 82%",
          once: true,
        },
      });

      // 5. Applications Bento Collage staggered image reveal (once)
      gsap.from(".app-bento-tile", {
        y: 28,
        scale: 0.96,
        opacity: 0,
        duration: 0.6,
        stagger: 0.055,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".apps-bento-collage",
          start: "top 82%",
          once: true,
        },
      });

      // 6. Why Choose GCC & Featured Videos subtle stagger
      gsap.from(".why-pillar-item", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".why-pillars-row",
          start: "top 85%",
          once: true,
        },
      });

      // 7. Technology subtle scroll zoom on media stage
      gsap.to(".tech-media-stage__img", {
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: ".tech-asymmetric-split",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // 8. Showcase Sample Bento Tiles reveal
      gsap.from("#sample-gallery-preview .bento-tile", {
        y: 26,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#sample-gallery-preview .bento-gallery",
          start: "top 84%",
          once: true,
        },
      });

      // 9. News & CTA gentle fade-up
      gsap.from(".news-feature-card, .news-compact-card", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".news-editorial-layout",
          start: "top 85%",
          once: true,
        },
      });
    }, homeRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={homeRef}>
      <SeoMeta
        title="Laser Engraving, Cutting &amp; Marking Machine Manufacturer"
        description="GCC World is a Laser Machine Manufacturer offering Laser Engraving Machines, CNC Laser Cutting Machines, Laser Marking Machines, Cutting Plotters, UV-Curable Inkjet Printers, and Digital Finishing Equipment."
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "GCC World",
            url: "https://www.gccworld.com/",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://www.gccworld.com/products?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          },
        ]}
      />

      {/* 1. Full-Screen Industrial Hero */}
      <HeroSection onWatchVideo={setActiveVideo} />

      {/* 2. Company Introduction */}
      <section className="section section--white" id="company-intro">
        <div className="container intro-grid">
          <div className="intro-media" data-gsap="reveal-img">
            <OptimizedImage
              src="/images/company/gcc-factory-rd.jpg"
              alt="GCC manufacturing and optical R&D facility"
              loading="lazy"
              width={960}
              height={600}
            />
            <div className="intro-badge">
              <strong style={{ display: "block", fontSize: "0.95rem" }}>
                Founded {companyProfile.founded}
              </strong>
              <span style={{ fontSize: "0.78rem", color: "var(--muted-text)" }}>
                {companyProfile.headquarters}
              </span>
            </div>
          </div>

          <div>
            <div className="section-eyebrow">About GCC World</div>
            <h2 className="section-title" style={{ marginBlockEnd: "0.75rem" }}>
              Precision Visual-Tech &amp; Industrial Laser Machines Built in Taiwan
            </h2>
            <p style={{ color: "var(--muted-text)", marginBlockEnd: "0.75rem" }}>
              {companyProfile.overview}
            </p>
            <p style={{ color: "var(--muted-text)" }}>
              {companyProfile.philosophy}
            </p>

            <div className="intro-highlights">
              <div className="intro-highlight-chip">
                <strong data-gsap-count="1989" data-gsap-start="1950">1989</strong>
                <span>Founded in Taiwan</span>
              </div>
              <div className="intro-highlight-chip">
                <strong data-gsap-count="6" data-gsap-start="0">6</strong>
                <span>Equipment Divisions</span>
              </div>
              <div className="intro-highlight-chip">
                <strong data-gsap-count="9" data-gsap-start="0">9</strong>
                <span>Core Applications</span>
              </div>
              <div className="intro-highlight-chip">
                <strong data-gsap-count="4" data-gsap-start="0">4</strong>
                <span>Global Hubs</span>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Button to="/about" variant="navy">
                About GCC
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
              <Button to="/about#milestones" variant="outline">
                Milestones &amp; Global Presence
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Categories */}
      <ProductSection />

      {/* 4. Applications Showcase (Dark Navy 3x3 Photo Grid) */}
      <ApplicationSection />

      {/* 5. Why Choose GCC */}
      <WhyChooseGCC onWatchVideo={setActiveVideo} />

      {/* 6. Technology & Innovation (Interactive Switcher) */}
      <TechnologySection onWatchVideo={setActiveVideo} />

      {/* 7. Featured Machine Videos (1+3 Editorial Strip) */}
      <section className="section section--white" id="featured-videos">
        <div className="container">
          <SectionHeading
            eyebrow="Featured Machine Videos"
            title="Watch GCC Equipment Demonstrations"
            subtitle="Explore official GCC laser engraving, cutting, and industrial marking demonstrations."
            action={
              <Button to="/showcase-videos" variant="ghost">
                All Machine Videos
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            }
          />

          <div className="videos-featured-split">
            {leadVideo && (
              <article className="videos-lead-card">
                <div
                  className="videos-lead-card__media"
                  onClick={() => setActiveVideo(leadVideo)}
                >
                  <OptimizedImage src={leadVideo.thumbnail} alt={leadVideo.title} loading="lazy" width={720} height={405} />
                  <span className="video-play-badge" aria-hidden="true">
                    <Play size={16} />
                  </span>
                </div>
                <div style={{ padding: "1.1rem", display: "grid", gap: "0.45rem", flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span className="badge badge--blue">{leadVideo.machine}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--subtle-text)" }}>
                      {leadVideo.duration}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.08rem", fontWeight: 700, color: "var(--navy)" }}>
                    {leadVideo.title}
                  </h3>
                  <p style={{ fontSize: "0.84rem", color: "var(--muted-text)" }}>
                    {leadVideo.summary}
                  </p>
                  <div style={{ marginBlockStart: "0.25rem" }}>
                    <Button variant="primary" size="sm" onClick={() => setActiveVideo(leadVideo)}>
                      <Play size={14} aria-hidden="true" />
                      Play Featured Demo
                    </Button>
                  </div>
                </div>
              </article>
            )}

            <div className="videos-rail-list">
              {railVideos.map((vid) => (
                <article
                  key={vid.id}
                  className="video-rail-item"
                  onClick={() => setActiveVideo(vid)}
                >
                  <div className="video-rail-item__thumb">
                    <OptimizedImage src={vid.thumbnail} alt={vid.title} loading="lazy" width={280} height={175} />
                    <span
                      className="video-play-badge"
                      style={{ inlineSize: "28px", blockSize: "28px", insetBlockEnd: "0.35rem", insetInlineEnd: "0.35rem" }}
                      aria-hidden="true"
                    >
                      <Play size={12} />
                    </span>
                  </div>
                  <div style={{ display: "grid", gap: "0.22rem" }}>
                    <span className="badge badge--blue" style={{ justifySelf: "start" }}>
                      {vid.machine}
                    </span>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: 700, color: "var(--navy)", lineHeight: 1.3 }}>
                      {vid.title}
                    </h3>
                    <span style={{ fontSize: "0.75rem", color: "var(--electric)", fontWeight: 600 }}>
                      Watch Video · {vid.duration}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Showcase & Customer Success Stories */}
      <SuccessStories />

      {/* 9. Showcase Sample Gallery (Asymmetric Bento Layout) */}
      <section className="section section--white" id="sample-gallery-preview">
        <div className="container">
          <SectionHeading
            eyebrow="Showcase Gallery"
            title="Processed Materials &amp; Finished Samples"
            subtitle="Explore cut and engraved outputs in an interactive Bento mosaic. Click any tile to inspect in full resolution."
            action={
              <Button to="/showcase" variant="navy" size="sm">
                Open Full Bento Gallery
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            }
          />

          <div className="bento-gallery">
            {previewSamples.map((sample, idx) => (
              <article
                key={sample.id}
                className="bento-tile"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${sample.title}`}
                onClick={() => setLightboxIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIdx(idx);
                  }
                }}
              >
                <div className="bento-tile__media">
                  <OptimizedImage src={sample.image} alt={sample.title} loading="lazy" width={720} height={450} />
                </div>
                <div className="bento-tile__overlay">
                  <div className="bento-tile__top">
                    <span className="badge badge--blue" style={{ background: "rgba(22, 119, 255, 0.85)", color: "#ffffff" }}>
                      {sample.category}
                    </span>
                    <span className="bento-tile__zoom" aria-hidden="true">
                      <ZoomIn size={14} />
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "0.96rem", fontWeight: 700, color: "var(--dark-text)", lineHeight: 1.25 }}>
                    {sample.title}
                  </h3>
                  <span style={{ fontSize: "0.74rem", color: "var(--muted-text)", marginBlockStart: "0.15rem" }}>
                    {sample.application} · {sample.machine}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Latest News */}
      <LatestNews />

      {/* 11. Support & Knowledge Resources */}
      <section className="section section--white" id="support-knowledge-band">
        <div className="container">
          <SectionHeading
            eyebrow="Support & Knowledge Resources"
            title="Technical Care, Downloads &amp; Material Guides"
          />

          <div className="detail-split">
            <div style={{ display: "grid", gap: "0.85rem" }}>
              {knowledgeArticles.slice(0, 3).map((art) => (
                <article key={art.id} className="kb-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="badge badge--blue">{art.category}</span>
                    <Link
                      to="/knowledge-base"
                      style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--electric)" }}
                    >
                      Read Guide →
                    </Link>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--navy)" }}>
                    {art.title}
                  </h3>
                  <p style={{ fontSize: "0.855rem", color: "var(--muted-text)" }}>{art.summary}</p>
                </article>
              ))}
            </div>

            <aside className="sidebar-card" style={{ background: "linear-gradient(155deg, #f5f8ff 0%, #ffffff 100%)", borderColor: "rgba(22, 119, 255, 0.22)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 700, color: "var(--navy)" }}>
                Customer Care &amp; Downloads
              </h3>
              <p style={{ fontSize: "0.875rem", color: "var(--muted-text)" }}>
                Access product brochures, safety guides, operator training, and GCC regional
                support programs.
              </p>
              <div style={{ display: "grid", gap: "0.6rem" }}>
                <Button to="/support" variant="primary" size="sm">
                  <Headphones size={15} aria-hidden="true" />
                  Support Center
                </Button>
                <Button to="/downloads" variant="outline" size="sm">
                  <Download size={15} aria-hidden="true" />
                  Download Area
                </Button>
                <Button to="/knowledge-base" variant="outline" size="sm">
                  <BookOpen size={15} aria-hidden="true" />
                  Knowledge Base
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 12. Contact & Enquiry CTA */}
      <section className="section section--grey">
        <div className="container">
          <div className="cta-band">
            <div style={{ maxWidth: "58ch" }}>
              <span className="badge badge--orange" style={{ background: "rgba(242, 140, 40, 0.16)", color: "#b45309", marginBlockEnd: "0.7rem" }}>
                Product Consultation
              </span>
              <h2 className="section-title" style={{ color: "var(--dark-text)", marginBlockEnd: "0.55rem" }}>
                Need Help Selecting the Right GCC Laser or Finishing System?
              </h2>
              <p style={{ color: "var(--muted-text)", fontSize: "0.92rem" }}>
                Submit your substrate requirements or connect with GCC World regional offices and
                authorized distributors.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Button to="/product-enquiry" variant="orange" size="lg">
                Get a Quote
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <LightboxModal
        item={lightboxIdx >= 0 ? previewSamples[lightboxIdx] : null}
        onClose={() => setLightboxIdx(-1)}
        onPrev={() =>
          setLightboxIdx((i) => (i <= 0 ? previewSamples.length - 1 : i - 1))
        }
        onNext={() =>
          setLightboxIdx((i) => (i >= previewSamples.length - 1 ? 0 : i + 1))
        }
      />
    </div>
  );
}
