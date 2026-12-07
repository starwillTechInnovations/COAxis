// GCC World Navigation, Mega Menu Architecture & Corporate Footer Data

export const siteMetadata = {
  brand: "GCC",
  companyName: "GCC World (Great Computer Corporation)",
  tagline: "Innovative Laser Solutions for a Smarter Tomorrow",
  website: "https://www.gccworld.com",
  founded: "April 1989",
  headquarters: "Taiwan (Taipei / Xizhi District)",
  // Future FastAPI backend endpoint placeholders (REST-ready)
  apiConfig: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || "",
    endpoints: {
      products: "/api/v1/products",
      applications: "/api/v1/applications",
      enquiries: "/api/v1/enquiries",
      distributors: "/api/v1/distributors",
      newsletter: "/api/v1/newsletter",
    },
    demoMode: true,
  },
};

export const languages = [
  { code: "EN", label: "English (Global)" },
  { code: "DE", label: "Deutsch" },
  { code: "ZH", label: "繁體中文" },
  { code: "ES", label: "Español" },
];

export const mainNavItems = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products", megaMenuKey: "products" },
  { label: "Applications", path: "/applications", megaMenuKey: "applications" },
  { label: "Showcase", path: "/showcase", megaMenuKey: "showcase" },
  { label: "Technology", path: "/technology", megaMenuKey: "technology" },
  { label: "Support", path: "/support", megaMenuKey: "support" },
  { label: "Company", path: "/about", megaMenuKey: "company" },
  { label: "Contact", path: "/contact" },
];

export const megaMenuConfigs = {
  products: {
    title: "GCC Equipment Portfolio",
    description:
      "Six specialized machinery divisions engineered for laser engraving, cutting, marking, vinyl plotting, UV printing, and digital finishing.",
    ctaLabel: "Browse All Products",
    ctaPath: "/products",
    items: [
      {
        title: "Cutting Plotter",
        description: "Vinyl, reflective film, stickers & AAS II contour graphics.",
        path: "/products/cutting-plotter",
        image: "/images/products/cutting-plotter-rx-ii.jpg",
      },
      {
        title: "Laser Engraver",
        description: "Precision raster & vector engraving across diverse materials.",
        path: "/products/laser-engraver",
        image: "/images/products/laser-engraver-mercury-iii.jpg",
      },
      {
        title: "Laser Cutter",
        description: "CO2 & fiber systems built for clean industrial sheet cutting.",
        path: "/products/laser-cutter",
        image: "/images/products/laser-cutter-flatbed.jpg",
      },
      {
        title: "Laser Marker",
        description: "Permanent component identification, coding & traceability.",
        path: "/products/laser-marker",
        image: "/images/products/laser-marker-galvo.jpg",
      },
      {
        title: "UV-Curable Inkjet Printers",
        description: "Direct-to-substrate UV-LED curing on rigid & custom items.",
        path: "/products/uv-curable-inkjet-printers",
        image: "/images/products/uv-curable-inkjet-printer.jpg",
      },
      {
        title: "Digital Finishing Equipment",
        description: "Automated digital cutting, creasing & finishing lines.",
        path: "/products/digital-finishing-equipment",
        image: "/images/products/digital-finishing-equipment.jpg",
      },
    ],
  },
  applications: {
    title: "Industries & Material Applications",
    description:
      "Explore nine core application sectors powered by GCC laser, plotting, UV printing, and digital finishing workflows.",
    ctaLabel: "View All 9 Applications",
    ctaPath: "/applications",
    items: [
      {
        title: "Film Cutting",
        description: "Vinyl films, protective films & stickers.",
        path: "/applications/film-cutting",
        image: "/images/applications/film-cutting.jpg",
      },
      {
        title: "Glass",
        description: "Glass engraving & decorative crystal designs.",
        path: "/applications/glass",
        image: "/images/applications/glass-engraving.jpg",
      },
      {
        title: "Gift Items",
        description: "Personalized gifts & customized merchandise.",
        path: "/applications/gift-items",
        image: "/images/applications/gift-items.jpg",
      },
      {
        title: "Jewelry",
        description: "Fine metal engraving & bespoke designs.",
        path: "/applications/jewelry",
        image: "/images/applications/jewelry-engraving.jpg",
      },
      {
        title: "Plastic",
        description: "Acrylic cutting & industrial plastic marking.",
        path: "/applications/plastic",
        image: "/images/applications/plastic-acrylic.jpg",
      },
      {
        title: "Stamp",
        description: "Precision laser-engraved rubber stamps.",
        path: "/applications/stamp",
        image: "/images/applications/stamp-rubber.jpg",
      },
      {
        title: "Sign & Display",
        description: "Advertising boards, signage & displays.",
        path: "/applications/sign-display",
        image: "/images/applications/sign-display.jpg",
      },
      {
        title: "Textile",
        description: "Fabric cutting & heat-transfer graphics.",
        path: "/applications/textile",
        image: "/images/applications/textile-fabric.jpg",
      },
      {
        title: "Woodworking",
        description: "Wooden engraving & decorative cutting.",
        path: "/applications/woodworking",
        image: "/images/applications/woodworking.jpg",
      },
    ],
  },
  showcase: {
    title: "Showcase & Customer Results",
    description:
      "Inspect finished material samples, machine demonstration workflows, and verified customer deployments.",
    ctaLabel: "Open Full Showcase",
    ctaPath: "/showcase",
    items: [
      {
        title: "Sample Gallery",
        description: "Finished products, engraved materials & laser-cut prototypes.",
        path: "/showcase#sample-gallery",
        image: "/images/showcase/sample-1.svg",
      },
      {
        title: "Showcase Videos",
        description: "Laser engraving, cutting processes & material demonstrations.",
        path: "/showcase-videos",
        image: "/images/showcase/sample-2.svg",
      },
      {
        title: "Customer Success Stories",
        description: "Industrial deployments and real-world customer testimonials.",
        path: "/success-stories",
        image: "/images/success-stories/automotive-line.jpg",
      },
    ],
  },
  technology: {
    title: "Engineering & Knowledge Portal",
    description:
      "Deep technical resources covering laser engraving, cutting, marking, material compatibility, and SmartACT engineering.",
    ctaLabel: "Explore Technology",
    ctaPath: "/technology",
    items: [
      {
        title: "Knowledge Base",
        description: "Operation guides, material presets, FAQs & maintenance checklists.",
        path: "/knowledge-base",
        image: "/images/technology/smart-motion-optics.svg",
      },
      {
        title: "Technology Videos",
        description: "Visual process breakdowns and optical motion demonstrations.",
        path: "/technology#technology-videos",
        image: "/images/technology/tech-laser-cutting.svg",
      },
      {
        title: "Laser Engraving Information",
        description: "Educational guides on CO2, fiber, and UV laser processing.",
        path: "/technology#laser-engraving-info",
        image: "/images/technology/tech-laser-engraving.svg",
      },
    ],
  },
  support: {
    title: "Customer Care & Resources",
    description:
      "Lifecycle machine support, technical downloads, warranty guidance, product training, and regional service.",
    ctaLabel: "Support Center",
    ctaPath: "/support",
    items: [
      {
        title: "Technical Support",
        description: "Diagnostics, troubleshooting & engineering escalation.",
        path: "/support#technical-support",
        image: "/images/products/models/s400.svg",
      },
      {
        title: "Download Area",
        description: "Brochures, manuals, software resources & technical documents.",
        path: "/downloads",
        image: "/images/products/models/jaguar-v.svg",
      },
      {
        title: "Product Termination Policy",
        description: "Lifecycle transition schedule & spare-part availability.",
        path: "/support#termination-policy",
        image: "/images/products/models/spirit-ls.svg",
      },
      {
        title: "Out-of-Warranty Service",
        description: "Repair guidelines and certified replacement components.",
        path: "/support#out-of-warranty",
        image: "/images/products/models/x500iii-pro.svg",
      },
      {
        title: "Customer Service",
        description: "Account assistance, financing & application lab inquiries.",
        path: "/support#customer-service",
        image: "/images/products/models/stellarmark-i-series.svg",
      },
      {
        title: "Product Training & Online Support",
        description: "Operator onboarding, curriculum & remote guidance.",
        path: "/support#product-training",
        image: "/images/products/models/jf-240uv.svg",
      },
    ],
  },
  company: {
    title: "About GCC World",
    description:
      "Established in April 1989 in Taiwan, GCC delivers visual-tech and laser equipment across global markets.",
    ctaLabel: "Corporate Profile",
    ctaPath: "/about",
    items: [
      {
        title: "About GCC",
        description: "Corporate overview, manufacturing & global R&D capabilities.",
        path: "/about",
        image: "/images/company/gcc-factory-rd.jpg",
      },
      {
        title: "Business Philosophy & Innovation",
        description: "Engineering standards, quality assurance & continuous R&D.",
        path: "/about#philosophy",
        image: "/images/technology/tech-laser-marking.jpg",
      },
      {
        title: "Milestones & Recognitions",
        description: "Verified growth timeline from 1989 founding to OTC listing.",
        path: "/about#milestones",
        image: "/images/company/global-presence-map.svg",
      },
      {
        title: "News & Events",
        description: "Product releases, international expos & technical bulletins.",
        path: "/news",
        image: "/images/news/expo-showcase.jpg",
      },
      {
        title: "Global Presence",
        description: "Headquarters in Taiwan with branches in USA, Europe & China.",
        path: "/about#global-presence",
        image: "/images/success-stories/signage-fabrication-case.svg",
      },
    ],
  },
};

export const footerGroups = [
  {
    title: "Product Divisions",
    links: [
      { label: "Cutting Plotter", path: "/products/cutting-plotter" },
      { label: "Laser Engraver", path: "/products/laser-engraver" },
      { label: "Laser Cutter", path: "/products/laser-cutter" },
      { label: "Laser Marker", path: "/products/laser-marker" },
      { label: "UV-Curable Inkjet Printers", path: "/products/uv-curable-inkjet-printers" },
      { label: "Digital Finishing Equipment", path: "/products/digital-finishing-equipment" },
    ],
  },
  {
    title: "Applications & Showcase",
    links: [
      { label: "Film Cutting & Signage", path: "/applications/film-cutting" },
      { label: "Plastic, Glass & Wood", path: "/applications/plastic" },
      { label: "Textile & Stamp", path: "/applications/textile" },
      { label: "Sample Gallery", path: "/showcase" },
      { label: "Showcase Videos", path: "/showcase-videos" },
      { label: "Customer Success Stories", path: "/success-stories" },
    ],
  },
  {
    title: "Support & Company",
    links: [
      { label: "Technical Support", path: "/support" },
      { label: "Download Area", path: "/downloads" },
      { label: "Knowledge Base", path: "/knowledge-base" },
      { label: "About GCC & Milestones", path: "/about" },
      { label: "Product Enquiry", path: "/product-enquiry" },
      { label: "Distributor Registration", path: "/distributor-registration" },
    ],
  },
];
