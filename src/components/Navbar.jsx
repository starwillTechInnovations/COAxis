import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Globe, Menu, Search, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { languages, mainNavItems, megaMenuConfigs, siteMetadata } from "../data/navigation";
import { products } from "../data/products";
import { applications } from "../data/applications";
import { knowledgeArticles } from "../data/services";
import Button from "./Button";
import MegaMenu from "./MegaMenu";
import SearchBar from "./SearchBar";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const headerRef = useRef(null);
  const pastHeroRef = useRef(false);
  const inProductsRef = useRef(false);
  const forceOpenRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [lang, setLang] = useState("EN");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchDialogRef = useRef(null);

  forceOpenRef.current = Boolean(activeMega) || mobileOpen || searchOpen;

  const syncHeaderVisibility = useCallback(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    if (!isHome) {
      gsap.killTweensOf(headerEl);
      gsap.set(headerEl, { clearProps: "transform,opacity,visibility,pointerEvents" });
      return;
    }

    const shouldShow =
      forceOpenRef.current || (pastHeroRef.current && !inProductsRef.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.to(headerEl, {
      yPercent: shouldShow ? 0 : -105,
      autoAlpha: shouldShow ? 1 : 0,
      duration: reduced ? 0.01 : shouldShow ? 0.36 : 0.3,
      ease: shouldShow ? "power3.out" : "power2.in",
      overwrite: "auto",
      onStart: () => {
        headerEl.style.pointerEvents = shouldShow ? "auto" : "none";
      },
      onComplete: () => {
        headerEl.style.pointerEvents = shouldShow ? "auto" : "none";
      },
    });
  }, [isHome]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    if (!isHome) {
      pastHeroRef.current = true;
      inProductsRef.current = false;
      syncHeaderVisibility();
      return;
    }

    pastHeroRef.current = false;
    inProductsRef.current = false;
    gsap.set(headerEl, { yPercent: -105, autoAlpha: 0, pointerEvents: "none" });

    let ctx = null;
    const rafId = requestAnimationFrame(() => {
      const introEl = document.getElementById("company-intro");
      const productsEl = document.getElementById("product-divisions");

      // Sync initial position in case page loads or navigates via hash link
      if (introEl) {
        const introRect = introEl.getBoundingClientRect();
        pastHeroRef.current = introRect.top <= window.innerHeight * 0.75;
      }
      if (productsEl) {
        const prodRect = productsEl.getBoundingClientRect();
        inProductsRef.current =
          prodRect.top <= window.innerHeight * 0.22 &&
          prodRect.bottom >= window.innerHeight * 0.18;
      }
      syncHeaderVisibility();

      ctx = gsap.context(() => {
        if (introEl) {
          ScrollTrigger.create({
            trigger: introEl,
            start: "top 75%",
            onEnter: () => {
              pastHeroRef.current = true;
              syncHeaderVisibility();
            },
            onEnterBack: () => {
              pastHeroRef.current = true;
              syncHeaderVisibility();
            },
            onLeaveBack: () => {
              pastHeroRef.current = false;
              syncHeaderVisibility();
            },
          });
        }

        if (productsEl) {
          ScrollTrigger.create({
            trigger: productsEl,
            start: "top 22%",
            end: "bottom 18%",
            onEnter: () => {
              inProductsRef.current = true;
              syncHeaderVisibility();
            },
            onLeave: () => {
              inProductsRef.current = false;
              syncHeaderVisibility();
            },
            onEnterBack: () => {
              inProductsRef.current = true;
              syncHeaderVisibility();
            },
            onLeaveBack: () => {
              inProductsRef.current = false;
              syncHeaderVisibility();
            },
          });
        }

        ScrollTrigger.refresh();
      }, headerRef);
    });

    const onFullscreenOrResize = () => ScrollTrigger.refresh();
    document.addEventListener("fullscreenchange", onFullscreenOrResize);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("fullscreenchange", onFullscreenOrResize);
      if (ctx) ctx.revert();
    };
  }, [isHome, pathname, syncHeaderVisibility]);

  useEffect(() => {
    syncHeaderVisibility();
  }, [activeMega, mobileOpen, searchOpen, syncHeaderVisibility]);

  useEffect(() => {
    const dlg = searchDialogRef.current;
    if (!dlg) return;
    if (searchOpen && !dlg.open) dlg.showModal();
    else if (!searchOpen && dlg.open) dlg.close();
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { products: products.slice(0, 4), applications: applications.slice(0, 3), kb: [] };
    return {
      products: products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      ),
      applications: applications.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.tagline.toLowerCase().includes(q)
      ),
      kb: knowledgeArticles.filter(
        (k) => k.title.toLowerCase().includes(q) || k.category.toLowerCase().includes(q)
      ),
    };
  }, [searchQuery]);

  const isCurrent = (path) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${isHome ? "site-header--home" : ""}`}
      onMouseLeave={() => setActiveMega(null)}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Corporate Utility Bar */}
      <div className="header-utility">
        <div className="container header-utility__inner">
          <div className="header-utility__group">
            <span>
              <Globe size={13} style={{ display: "inline", verticalAlign: "-2px", marginInlineEnd: "0.35rem" }} aria-hidden="true" />
              {siteMetadata.companyName} · Est. {siteMetadata.founded}
            </span>
          </div>
          <div className="header-utility__group">
            <Link to="/downloads">Downloads</Link>
            <Link to="/distributor-registration">Become a Distributor</Link>
            <label htmlFor="header-lang-select" className="visually-hidden">
              Select Language
            </label>
            <select
              id="header-lang-select"
              className="lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.code} — {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Primary Header */}
      <div className="container header-inner">
        <Link to="/" className="site-logo" aria-label="GCC World Home">
          <img
            src="/logo/gcc-mark.svg"
            alt=""
            className="site-logo__mark"
            width={38}
            height={38}
          />
          <span>
            <span className="site-logo__name">GCC</span>
            <span className="site-logo__sub">World · Visual Tech</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul className="nav-list">
            {mainNavItems.map((item) => {
              const active = isCurrent(item.path);
              const hasMega = Boolean(item.megaMenuKey);
              return (
                <li
                  key={item.label}
                  onMouseEnter={() => setActiveMega(hasMega ? item.megaMenuKey : null)}
                >
                  <Link
                    to={item.path}
                    className="nav-link"
                    aria-current={active ? "page" : undefined}
                    aria-expanded={hasMega ? activeMega === item.megaMenuKey : undefined}
                    onFocus={() => setActiveMega(hasMega ? item.megaMenuKey : null)}
                  >
                    {item.label}
                    {hasMega && <ChevronDown size={14} aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Open site search"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={18} aria-hidden="true" />
          </button>

          <Button to="/contact" variant="primary" size="sm">
            Request a Quote
          </Button>

          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Desktop Mega Menu */}
      <MegaMenu activeKey={activeMega} onClose={() => setActiveMega(null)} />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="container">
            <ul>
              {mainNavItems.map((item) => {
                const mega = item.megaMenuKey ? megaMenuConfigs[item.megaMenuKey] : null;
                const expanded = mobileExpanded === item.megaMenuKey;
                return (
                  <li key={item.label}>
                    <div className="mobile-drawer__row">
                      <Link
                        to={item.path}
                        className="mobile-drawer__link"
                        aria-current={isCurrent(item.path) ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                      {mega && (
                        <button
                          type="button"
                          className="nav-link"
                          aria-expanded={expanded}
                          aria-label={`Toggle ${item.label} links`}
                          onClick={() =>
                            setMobileExpanded(expanded ? null : item.megaMenuKey)
                          }
                        >
                          <ChevronDown
                            size={16}
                            style={{
                              transform: expanded ? "rotate(180deg)" : "none",
                              transition: "transform 0.18s ease",
                            }}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                    {mega && expanded && (
                      <div className="mobile-drawer__sub">
                        {mega.items.map((sub) => (
                          <Link key={sub.title} to={sub.path}>
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div style={{ display: "grid", gap: "0.75rem", marginBlockStart: "1rem" }}>
              <Button to="/contact" variant="primary" size="md">
                Request a Quote
              </Button>
              <Button to="/downloads" variant="outline" size="md">
                Download Area
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Dialog */}
      <dialog
        ref={searchDialogRef}
        className="gcc-dialog"
        aria-labelledby="global-search-title"
        onCancel={(e) => {
          e.preventDefault();
          setSearchOpen(false);
        }}
        onClick={(e) => {
          if (e.target === searchDialogRef.current) setSearchOpen(false);
        }}
      >
        <div className="gcc-dialog__header">
          <h2 id="global-search-title" style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}>
            Search GCC World
          </h2>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            style={{
              border: "1px solid rgba(255,255,255,0.25)",
              background: "transparent",
              color: "#fff",
              borderRadius: "6px",
              padding: "0.4rem",
              cursor: "pointer",
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="gcc-dialog__body" style={{ display: "grid", gap: "1.2rem" }}>
          <SearchBar
            id="modal-site-search"
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search Jaguar 6, S400, X500III Pro, StellarMark, Film Cutting..."
          />

          <div>
            <h3 style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--subtle-text)", marginBlockEnd: "0.5rem" }}>
              Products ({searchResults.products.length})
            </h3>
            <div style={{ display: "grid", gap: "0.45rem" }}>
              {searchResults.products.slice(0, 6).map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.categorySlug}/${p.slug}`}
                  onClick={() => setSearchOpen(false)}
                  style={{
                    padding: "0.65rem 0.85rem",
                    borderRadius: "8px",
                    border: "1px solid var(--border-light)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong>{p.name}</strong>
                  <span className="badge badge--blue">{p.categoryName}</span>
                </Link>
              ))}
            </div>
          </div>

          {searchResults.applications.length > 0 && (
            <div>
              <h3 style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--subtle-text)", marginBlockEnd: "0.5rem" }}>
                Applications ({searchResults.applications.length})
              </h3>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {searchResults.applications.slice(0, 4).map((a) => (
                  <Link
                    key={a.id}
                    to={`/applications/${a.slug}`}
                    onClick={() => setSearchOpen(false)}
                    style={{
                      padding: "0.6rem 0.85rem",
                      borderRadius: "8px",
                      border: "1px solid var(--border-light)",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <strong>{a.name}</strong>
                    <span style={{ fontSize: "0.85rem", color: "var(--muted-text)" }}>{a.tagline}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {searchResults.kb.length > 0 && (
            <div>
              <h3 style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--subtle-text)", marginBlockEnd: "0.5rem" }}>
                Knowledge Base ({searchResults.kb.length})
              </h3>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {searchResults.kb.map((k) => (
                  <Link
                    key={k.id}
                    to="/knowledge-base"
                    onClick={() => setSearchOpen(false)}
                    style={{
                      padding: "0.6rem 0.85rem",
                      borderRadius: "8px",
                      border: "1px solid var(--border-light)",
                    }}
                  >
                    <strong>{k.title}</strong>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </dialog>
    </header>
  );
}
