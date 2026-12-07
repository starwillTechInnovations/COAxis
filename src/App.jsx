import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Home from "./pages/Home";

// Route-level code splitting for faster initial FCP / LCP
const Products = lazy(() => import("./pages/Products"));
const ProductCategory = lazy(() => import("./pages/ProductCategory"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Applications = lazy(() => import("./pages/Applications"));
const ApplicationDetails = lazy(() => import("./pages/ApplicationDetails"));
const Showcase = lazy(() => import("./pages/Showcase"));
const ShowcaseVideos = lazy(() => import("./pages/ShowcaseVideos"));
const SuccessStoriesPage = lazy(() => import("./pages/SuccessStoriesPage"));
const Technology = lazy(() => import("./pages/Technology"));
const KnowledgeBase = lazy(() => import("./pages/KnowledgeBase"));
const Support = lazy(() => import("./pages/Support"));
const Downloads = lazy(() => import("./pages/Downloads"));
const About = lazy(() => import("./pages/About"));
const News = lazy(() => import("./pages/News"));
const Contact = lazy(() => import("./pages/Contact"));
const ProductEnquiry = lazy(() => import("./pages/ProductEnquiry"));
const DistributorRegistration = lazy(() => import("./pages/DistributorRegistration"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollHandler() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function RouteFallback() {
  return (
    <div
      className="container"
      style={{ paddingBlock: "5rem", minBlockSize: "60dvh", color: "var(--muted-text)" }}
      role="status"
      aria-live="polite"
    >
      Loading GCC World page...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:category" element={<ProductCategory />} />
            <Route path="/products/:category/:productSlug" element={<ProductDetails />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/applications/:applicationSlug" element={<ApplicationDetails />} />
            <Route path="/showcase" element={<Showcase />} />
            <Route path="/showcase-videos" element={<ShowcaseVideos />} />
            <Route path="/success-stories" element={<SuccessStoriesPage />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/knowledge-base" element={<KnowledgeBase />} />
            <Route path="/support" element={<Support />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/about" element={<About />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product-enquiry" element={<ProductEnquiry />} />
            <Route path="/distributor-registration" element={<DistributorRegistration />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </BrowserRouter>
  );
}
