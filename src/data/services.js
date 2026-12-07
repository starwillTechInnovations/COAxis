// GCC Customer Services, Support Policies, Downloads & Knowledge Base Portal Data

export const serviceOfferings = [
  {
    id: "technical-support",
    title: "Technical Support",
    image: "/images/support/srv-technical-support.svg",
    summary:
      "Direct hardware diagnostics, optical alignment guidance, firmware troubleshooting, and driver configuration assistance through GCC and authorized regional service centers.",
    actionLabel: "Learn More",
    actionPath: "/product-enquiry?topic=Technical+Support",
  },
  {
    id: "download-area",
    title: "Product Downloads",
    image: "/images/support/srv-downloads.svg",
    summary:
      "Central repository for verified GCC product brochures, operator manuals, safety guides, and workflow setup checklists.",
    actionLabel: "Browse Downloads",
    actionPath: "/downloads",
  },
  {
    id: "product-training",
    title: "Product Training",
    image: "/images/support/srv-training.svg",
    summary:
      "Structured operator training covering laser safety, material parameter tuning, AAS II registration, and preventive maintenance routines.",
    actionLabel: "Learn More",
    actionPath: "/knowledge-base",
  },
  {
    id: "customer-service",
    title: "Customer Service",
    image: "/images/support/srv-customer-service.svg",
    summary:
      "Dedicated post-sales care covering warranty registration, spare-part orders, and authorized dealer coordination.",
    actionLabel: "Learn More",
    actionPath: "/contact?topic=Customer+Service",
  },
  {
    id: "online-support",
    title: "Online Support",
    image: "/images/support/srv-online-support.svg",
    summary:
      "Remote diagnostics, knowledge base walkthroughs, and step-by-step video tutorials for faster shop-floor issue resolution.",
    actionLabel: "Visit Knowledge Base",
    actionPath: "/knowledge-base",
  },
  {
    id: "out-of-warranty",
    title: "Out-of-Warranty Service",
    image: "/images/support/srv-out-of-warranty.svg",
    summary:
      "Structured repair guidelines, replacement laser tubes, optics, belts, and certified technician inspection for legacy and out-of-warranty GCC machinery.",
    actionLabel: "Learn More",
    actionPath: "/product-enquiry?topic=Out-of-Warranty+Service",
  },
  {
    id: "application-labs",
    title: "Application Labs",
    image: "/images/support/srv-application-labs.svg",
    summary:
      "Send sample substrates to GCC application engineers for feasibility evaluation, engraving depth testing, and cut-quality verification.",
    actionLabel: "Learn More",
    actionPath: "/product-enquiry?topic=Application+Labs",
  },
  {
    id: "financing-service",
    title: "Financing Service",
    image: "/images/support/srv-financing.svg",
    summary:
      "Equipment acquisition and leasing coordination information available through GCC regional offices and partner financial programs.",
    actionLabel: "Learn More",
    actionPath: "/contact?topic=Financing+Service",
  },
  {
    id: "distributor-registration",
    title: "Distributor Registration",
    image: "/images/company/global-presence-map.svg",
    summary:
      "Partner with GCC World to represent LaserPro, StellarMark, Jaguar, UV-LED, and Digital Finishing lines in your regional territory.",
    actionLabel: "Apply as Distributor",
    actionPath: "/distributor-registration",
  },
];

export const terminationPolicy = {
  title: "GCC Product Termination & Lifecycle Support Policy",
  summary:
    "GCC maintains transparent product lifecycle communication for discontinued equipment models. Following official product termination notice, GCC coordinates spare parts availability and authorized out-of-warranty repair guidance for supported transition periods.",
  checkpoints: [
    "Advance notice provided to authorized distributors and registered customers prior to model end-of-sale.",
    "Replacement consumables (lenses, mirrors, belts, blades) remain tracked via official GCC part numbers.",
    "Out-of-warranty service options remain accessible through regional GCC service hubs and certified dealers.",
  ],
};

// Real downloadable files located in public/brochures/ and public/manuals/
export const downloadableResources = [
  {
    id: "dl-1",
    title: "GCC Cutting Plotter Portfolio Overview",
    category: "Product Brochures",
    appliesTo: "Jaguar 6, Jaguar V, Puma IV, Expert II, RX II",
    fileType: "PDF",
    fileUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    description:
      "Overview of GCC vinyl cutting plotters, AAS II contour capabilities, and supported graphic/film media.",
  },
  {
    id: "dl-2",
    title: "GCC LaserPro Engraver Portfolio Overview",
    category: "Product Brochures",
    appliesTo: "Spirit LS, Spirit SE, Spirit GLS, S400, Mercury III, E200S, C180II",
    fileType: "PDF",
    fileUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    description:
      "Summary of flatbed CO2 and desktop laser engraver series including SmartLID™, SmartPIN™, and SmartBOX™.",
  },
  {
    id: "dl-3",
    title: "GCC LaserPro Cutter Portfolio Overview",
    category: "Product Brochures",
    appliesTo: "FMC 280, X252, X380, X500III Pro, T500",
    fileType: "PDF",
    fileUrl: "/brochures/gcc-laser-cutter-overview.pdf",
    description:
      "Portfolio reference covering fiber metal cutting (FMC 280) and mid-to-large format CO2 laser cutters.",
  },
  {
    id: "dl-4",
    title: "GCC StellarMark & LFC Laser Marker Overview",
    category: "Product Brochures",
    appliesTo: "StellarMark 3DS, C-Series, I-Series, LFC D",
    fileType: "PDF",
    fileUrl: "/brochures/gcc-laser-marker-overview.pdf",
    description:
      "Reference overview for permanent coding, 3D surface marking, and enclosed laser workstations.",
  },
  {
    id: "dl-5",
    title: "GCC UV-Curable Inkjet & Digital Finishing Overview",
    category: "Product Brochures",
    appliesTo: "JF-240UV, JF-2418UV, Digital Finishing Equipment",
    fileType: "PDF",
    fileUrl: "/brochures/gcc-uv-digital-finishing-overview.pdf",
    description:
      "Overview of direct-to-substrate UV-LED printers and automated digital cutting/creasing systems.",
  },
  {
    id: "dl-6",
    title: "GCC Industrial Equipment Safety & Facility Prep Guide",
    category: "Product Manuals",
    appliesTo: "All LaserPro & StellarMark Systems",
    fileType: "PDF",
    fileUrl: "/manuals/gcc-operator-safety-guide.pdf",
    description:
      "Pre-installation checklist covering ventilation, exhaust ducting, optical safety, and routine inspection.",
  },
  {
    id: "dl-7",
    title: "GCC AAS II Optical Contour Registration Guide",
    category: "User Guides",
    appliesTo: "Jaguar, Puma, Expert LX & RX Series",
    fileType: "PDF",
    fileUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    description:
      "Step-by-step workflow checklist for preparing registration marks and running print-and-cut jobs.",
  },
];

export const technologyModules = [
  {
    id: "tech-engraving",
    title: "Laser Engraving Technology",
    image: "/images/technology/tech-laser-engraving.svg",
    youtubeId: "kF4b-RABB2Y",
    summary:
      "Controlled raster scanning modulates laser pulse energy row-by-row to vaporize or discolor surface layers, achieving crisp lettering, textures, and photographic grayscale depth.",
    keyConcepts: [
      "Raster DPI selection vs. material surface density",
      "SmartACT™ acceleration minimization for faster raster passes",
      "Stamp shoulder bevel profiles for crisp ink transfer",
    ],
  },
  {
    id: "tech-cutting",
    title: "Laser Cutting Technology",
    image: "/images/technology/tech-laser-cutting.svg",
    youtubeId: "kF4b-RABB2Y",
    summary:
      "Focused continuous-wave or pulsed laser energy melts, vaporizes, or oxidizes narrow kerf paths along vector outlines—delivering flame-polished acrylic or clean sheet-metal edges.",
    keyConcepts: [
      "Assist gas & air-assist pressure management for char-free edges",
      "Beam-expander spot uniformity across large 1300 mm class tables",
      "Honeycomb & knife-edge bed selection to minimize back-reflection",
    ],
  },
  {
    id: "tech-marking",
    title: "Laser Marking Technology",
    image: "/images/technology/tech-laser-marking.jpg",
    youtubeId: "F3z-Yl9X8gY",
    summary:
      "Galvo-steered mirrors direct high-frequency laser beams at rapid speed for permanent annealing, foaming, or ablation on metals, engineering plastics, and electronics.",
    keyConcepts: [
      "Dark stainless annealing without surface penetration",
      "Dynamic 3D Z-focus tracking on curved or stepped parts",
      "Automated serialization, QR & DataMatrix UID generation",
    ],
  },
  {
    id: "tech-precision",
    title: "Precision Engineering",
    image: "/images/technology/smart-motion-optics.svg",
    youtubeId: "kF4b-RABB2Y",
    summary:
      "Closed-loop DC servo encoders, DuraGuide™ linear motion rails, and SmartLID™ clean-optics architecture work together to preserve long-term repeatability.",
    keyConcepts: [
      "Closed-loop DC servo feedback prevents step loss",
      "SmartFLOW™ aerodynamic exhaust keeps optics cleaner longer",
      "SmartPIN™ & SmartEYES™ CCD alignment simplify daily setup",
    ],
  },
  {
    id: "tech-materials",
    title: "Material Processing",
    image: "/images/technology/tech-material-processing.svg",
    youtubeId: "F3z-Yl9X8gY",
    summary:
      "Tailored beam wavelengths—10.6 µm CO2, 1064 nm fiber, and UV-LED curing—ensure optimal energy absorption across polymers, metals, glass, timber, and textiles.",
    keyConcepts: [
      "Non-contact thermal sealing for synthetic fabrics and films",
      "Optical flame-polishing on cast acrylic sheets",
      "High-contrast surface reactions on anodized and coated metals",
    ],
  },
  {
    id: "tech-demos",
    title: "Machine Demonstrations",
    image: "/images/technology/tech-machine-demo.svg",
    youtubeId: "kF4b-RABB2Y",
    summary:
      "Inspect real GCC production workflows—from AAS II optical contour film alignment to rotary tumbler engraving and dual-laser pass-through processing.",
    keyConcepts: [
      "Live rotary chuck setup for cylindrical drinkware and vessels",
      "Pass-through door workflows for oversized sheet processing",
      "Application lab testing available prior to machine selection",
    ],
  },
];

export const knowledgeArticles = [
  {
    id: "kb-1",
    category: "Laser Engraving Information",
    title: "Understanding CO2 vs. Fiber vs. UV Laser Wavelengths",
    summary:
      "Compare how 10.6 µm CO2, 1064 nm Fiber, and 355 nm UV beams interact with wood, acrylic, glass, bare metals, and heat-sensitive polymers.",
    readTime: "Guide",
  },
  {
    id: "kb-2",
    category: "Machine Operation Guides",
    title: "Proper Focal Length Calibration Using SmartPIN™ AutoFocus",
    summary:
      "Why exact Z-height focal distance governs kerf width, edge polish, and engraving sharpness across varying substrate thicknesses.",
    readTime: "Operation",
  },
  {
    id: "kb-3",
    category: "Material Guides",
    title: "Selecting Cast vs. Extruded Acrylic for Laser Cutting",
    summary:
      "Cast acrylic engraves to a crisp frosted white finish and cuts with optical clarity, whereas extruded acrylic offers tighter thickness tolerance for assembly slots.",
    readTime: "Materials",
  },
  {
    id: "kb-4",
    category: "Maintenance Guides",
    title: "Optics Inspection & ZnSe Focusing Lens Cleaning Routine",
    summary:
      "Best practices for inspecting and gently cleaning laser mirrors and lenses to avoid thermal cracking and maintain beam transmission.",
    readTime: "Maintenance",
  },
  {
    id: "kb-5",
    category: "Software Tutorials",
    title: "Color-Mapping Speed & Power Layers in GCC Print Drivers",
    summary:
      "Assign distinct RGB stroke colors to sequence inner cutouts before outer perimeters and separate vector scoring from through-cuts.",
    readTime: "Software",
  },
  {
    id: "kb-6",
    category: "FAQs",
    title: "Ventilation, Exhaust Sizing & Filtration Fundamentals",
    summary:
      "Essential guidelines for matching blower CFM capacity and HEPA/activated-carbon filtration to your laser workbed and substrate fume profile.",
    readTime: "FAQ",
  },
];
