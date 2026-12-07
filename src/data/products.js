// GCC Product Categories & Configurable Machine Catalog
// Architecture Note: Structured for future FastAPI + PostgreSQL REST endpoint hydration.
// Strictly avoids fabricated machine dimensions, power ratings, or performance claims.

export const productCategories = [
  {
    id: "cutting-plotter",
    slug: "cutting-plotter",
    name: "Cutting Plotter",
    purpose: "Machines for cutting vinyl, films, stickers and graphics.",
    shortDescription:
      "Precision roll-fed cutting plotters engineered with GCC Automatic-Aligning System (AAS II) contour registration for commercial sign-making, vehicle graphics, and protective films.",
    image: "/images/products/cutting-plotter-rx-ii.jpg",
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    supportedMaterials: [
      "Cast & calendared vinyl films",
      "Heat-transfer vinyl (HTV)",
      "Reflective & safety signage sheeting",
      "Sandblast stencil & masking films",
      "Paint protection & window tint films",
    ],
  },
  {
    id: "laser-engraver",
    slug: "laser-engraver",
    name: "Laser Engraver",
    purpose: "Machines for engraving designs, text and patterns on different materials.",
    shortDescription:
      "Flatbed CO2 and hybrid LaserPro systems built for crisp raster engraving, photographic etching, bevel stamp creation, and intricate architectural or award personalization.",
    image: "/images/products/laser-engraver-mercury-iii.jpg",
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    supportedMaterials: [
      "Acrylic & cast polymers",
      "Anodized aluminum & coated metals",
      "Natural timber, bamboo & veneer",
      "Glass, crystal & ceramic",
      "Laserable rubber & leather",
    ],
  },
  {
    id: "laser-cutter",
    slug: "laser-cutter",
    name: "Laser Cutter",
    purpose: "Machines for precision cutting of different materials.",
    shortDescription:
      "Large-format CO2 and compact fiber laser cutting systems engineered for clean kerf geometry, smooth edge quality, and reliable sheet processing.",
    image: "/images/products/laser-cutter-flatbed.jpg",
    brochureUrl: "/brochures/gcc-laser-cutter-overview.pdf",
    supportedMaterials: [
      "Sheet acrylic & polycarbonate",
      "Carbon steel & stainless steel (FMC fiber series)",
      "Plywood, MDF & architectural board",
      "Technical textiles & gaskets",
      "Paperboard & packaging prototypes",
    ],
  },
  {
    id: "laser-marker",
    slug: "laser-marker",
    name: "Laser Marker",
    purpose: "Machines for permanent marking, identification and product labelling.",
    shortDescription:
      "Industrial StellarMark and LFC galvo laser workstations designed for permanent serial numbers, 2D barcodes, micro-machining, and industrial traceability.",
    image: "/images/products/laser-marker-galvo.jpg",
    brochureUrl: "/brochures/gcc-laser-marker-overview.pdf",
    supportedMaterials: [
      "Stainless steel, titanium & aluminum",
      "Industrial engineering plastics & polymers",
      "Electronic components & silicon wafers",
      "Coated & anodized metallic housings",
      "Precision tools & medical instruments",
    ],
  },
  {
    id: "uv-curable-inkjet-printers",
    slug: "uv-curable-inkjet-printers",
    name: "UV-Curable Inkjet Printers",
    purpose: "Printing on different materials and surfaces.",
    shortDescription:
      "UV-LED flatbed inkjet systems enabling direct-to-substrate curing with multi-layer ink, tactile elevation effects, and varnish highlights across rigid and bespoke objects.",
    image: "/images/products/uv-curable-inkjet-printer.jpg",
    brochureUrl: "/brochures/gcc-uv-digital-finishing-overview.pdf",
    supportedMaterials: [
      "Acrylic, glass & polycarbonate panels",
      "Brushed metal & coated enclosures",
      "Wood planks & rigid signage boards",
      "Leather, packaging & promotional gifts",
      "Cylindrical objects (with rotary option)",
    ],
  },
  {
    id: "digital-finishing-equipment",
    slug: "digital-finishing-equipment",
    name: "Digital Finishing Equipment",
    purpose: "Digital cutting and finishing operations.",
    shortDescription:
      "Automated sheet-feeding, optical CCD registration, and die-less digital cutting/creasing systems bridging commercial print with finished labels and packaging.",
    image: "/images/products/digital-finishing-equipment.jpg",
    brochureUrl: "/brochures/gcc-uv-digital-finishing-overview.pdf",
    supportedMaterials: [
      "Printed label sheets & adhesive stock",
      "Folding carton & packaging board",
      "Retail hang-tags & point-of-sale media",
      "Laminated synthetic film sheets",
      "Custom corrugated prototypes",
    ],
  },
];

export const products = [
  // 1. CUTTING PLOTTER
  {
    id: "cp-jaguar-6",
    slug: "jaguar-6",
    name: "Jaguar 6",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "Jaguar Professional Series",
    featured: true,
    image: "/images/products/cutting-plotter-jaguar-6.jpg",
    gallery: [
      "/images/products/cutting-plotter-jaguar-6.jpg",
      "/images/products/cutting-plotter-jaguar-v.jpg",
    ],
    shortDesc:
      "Next-generation professional cutting plotter engineered for high-accuracy vinyl signage, contour graphics, and long-run media tracking.",
    overview:
      "The GCC Jaguar 6 advances GCC's flagship vinyl cutting architecture with refined servo control, Automatic-Aligning System (AAS II) contour detection, and intuitive operator workflows for commercial sign and graphics production.",
    keyFeatures: [
      "Automatic-Aligning System (AAS II) optical contour registration",
      "High-precision servo drive engineered for multi-meter tracking stability",
      "Supports standard vinyl, heat-transfer media, and specialty graphic films",
      "Seamless workflow integration with sign-making design software",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "Registration", value: "AAS II Optical Contour System" },
      { label: "Primary Media", value: "Vinyl, HTV, Reflective & Masking Films" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Cast Vinyl", "Calendared Vinyl", "Heat-Transfer Film", "Reflective Sheeting"],
    applications: ["Sign & Display", "Film Cutting", "Textile Heat Transfers"],
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "Jaguar Series Contour Cutting Workflow",
    faqs: [
      {
        q: "Does Jaguar 6 support print-and-cut contour workflows?",
        a: "Yes. Using GCC's AAS II optical registration sensor, operators can align and contour-cut pre-printed decals and graphics accurately.",
      },
      {
        q: "Where can I confirm regional width configurations and exact cutting force specs?",
        a: "Exact model widths, electrical ratings, and regional configurations are provided in the official GCC product datasheet or via our regional sales engineers.",
      },
    ],
  },
  {
    id: "cp-jaguar-v",
    slug: "jaguar-v",
    name: "Jaguar V",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "Jaguar V Series",
    featured: false,
    image: "/images/products/cutting-plotter-jaguar-v.jpg",
    gallery: [
      "/images/products/cutting-plotter-jaguar-v.jpg",
      "/images/products/cutting-plotter-jaguar-6.jpg",
    ],
    shortDesc:
      "High-performance professional vinyl and reflective film plotter built for vehicle wraps, fleet graphics, and heavy stencil cutting.",
    overview:
      "Trusted across commercial sign shops, the Jaguar V combines stable media feeding with high cutting force capabilities for thick reflective films, sandblast stencils, and precision lettering.",
    keyFeatures: [
      "Heavy-duty pinch roller assembly for secure film tracking",
      "Enhanced AAS II optical contour registration for print-then-cut decals",
      "Multi-interface connectivity for production shop environments",
      "Engineered for high-volume vehicle wrap and safety sign fabrication",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "Registration", value: "Enhanced AAS II System" },
      { label: "Primary Media", value: "Reflective Film, Heavy Vinyl, Sandblast Mask" },
      { label: "Detailed Datasheet", value: "Verify exact width variants on gccworld.com" },
    ],
    supportedMaterials: ["Reflective Film", "Sandblast Stencil", "Fleet Wrap Vinyl", "Window Tint"],
    applications: ["Film Cutting", "Sign & Display"],
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "Jaguar V Heavy Film Cutting Demo",
    faqs: [
      {
        q: "Can Jaguar V cut thick reflective safety films?",
        a: "Yes, the Jaguar V series is specifically designed to handle demanding reflective and stencil materials when paired with appropriate blades.",
      },
    ],
  },
  {
    id: "cp-puma-iv",
    slug: "puma-iv",
    name: "Puma IV",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "Puma Commercial Series",
    featured: false,
    image: "/images/products/cutting-plotter-puma-iv.jpg",
    gallery: [
      "/images/products/cutting-plotter-puma-iv.jpg",
      "/images/products/cutting-plotter-puma-iv-sheet-feeder.jpg",
    ],
    shortDesc:
      "Mid-to-high range commercial cutting plotter balancing consistent tracking reliability with AAS II contour cutting.",
    overview:
      "The Puma IV delivers proven servo-driven sign-making performance for growing graphics shops, apparel decorators, and sticker producers.",
    keyFeatures: [
      "Digital servo motor architecture for smooth curve cutting",
      "Optional or integrated AAS II contour registration depending on configuration",
      "User-friendly control panel and intuitive media loading",
      "Compact footprint suited to commercial sign and print rooms",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "Drive System", value: "Digital Servo Control" },
      { label: "Primary Media", value: "Adhesive Vinyl, HTV, Sticker Stock" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Signage Vinyl", "Heat-Transfer Vinyl", "Decal Stock"],
    applications: ["Sign & Display", "Film Cutting", "Textile"],
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "Puma IV Commercial Sign Setup",
    faqs: [
      {
        q: "Who is the Puma IV best suited for?",
        a: "Puma IV is ideal for commercial sign shops and apparel businesses requiring reliable everyday contour cutting.",
      },
    ],
  },
  {
    id: "cp-puma-iv-sheet-feeder",
    slug: "puma-iv-sheet-feeder",
    name: "Puma IV + Sheet Feeder",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "Puma Sheet-Fed Automation",
    featured: false,
    image: "/images/products/cutting-plotter-puma-iv-sheet-feeder.jpg",
    gallery: [
      "/images/products/cutting-plotter-puma-iv-sheet-feeder.jpg",
      "/images/products/cutting-plotter-puma-iv.jpg",
    ],
    shortDesc:
      "GCC Puma IV paired with an automatic sheet feeder module for continuous unattended decal, label, and kiss-cut sheet workflows.",
    overview:
      "Combining the Puma IV servo cutting plotter with an integrated sheet-feeding tray automates stacked print-and-cut jobs for print shops producing custom stickers, retail labels, and specialty packaging.",
    keyFeatures: [
      "Integrated automatic sheet feeder for stacked sticker and label media",
      "AAS II optical registration mark alignment across sequential sheets",
      "Supports kiss-cutting and contour cutting workflows on a single unit",
      "Reduces manual loading time during multi-sheet commercial print runs",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "Configuration", value: "Puma IV + Auto Sheet Feeder" },
      { label: "Primary Media", value: "Pre-Printed Sticker Sheets, Label Stock, Cardstock" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Sticker Sheets", "Adhesive Label Stock", "Synthetic Film Sheets"],
    applications: ["Film Cutting", "Sign & Display", "Gift Items"],
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "Puma IV Auto Sheet Feeder Production Workflow",
    faqs: [
      {
        q: "What is the benefit of adding the sheet feeder to Puma IV?",
        a: "The automatic sheet feeder loads pre-printed sheets sequentially so operators can run batched sticker and label jobs with minimal supervision.",
      },
    ],
  },
  {
    id: "cp-expert-ii",
    slug: "expert-ii",
    name: "Expert II LX",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "Expert Entry Production",
    featured: false,
    image: "/images/products/cutting-plotter-expert-ii-lx.jpg",
    gallery: ["/images/products/cutting-plotter-expert-ii-lx.jpg"],
    shortDesc:
      "Economical entry-level cutting plotter offering dependable GCC cutting accuracy and AAS II contour cutting for startups and signage shops.",
    overview:
      "Expert II LX provides accessible entry into professional vinyl and print-and-cut decal production without compromising on GCC's mechanical build standards.",
    keyFeatures: [
      "Cost-effective architecture for entry-level commercial graphics",
      "Reliable tracking mechanism for standard signage and apparel vinyl",
      "LX configuration includes AAS II optical contour cutting support",
      "Straightforward setup via USB and Windows/design plugins",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "Tier", value: "Entry Commercial Production" },
      { label: "Primary Media", value: "Standard Vinyl & Heat-Transfer Films" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Standard Adhesive Vinyl", "PU Heat-Transfer Film", "Paper Decals"],
    applications: ["Film Cutting", "Textile", "Gift Items"],
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "Expert II LX Getting Started Guide",
    faqs: [
      {
        q: "Does Expert II LX support contour cutting?",
        a: "Yes, the Expert II LX configuration includes AAS II optical contour cutting support for pre-printed graphics.",
      },
    ],
  },
  {
    id: "cp-rx-ii",
    slug: "rx-ii",
    name: "RX II",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "RX Flagship Series",
    featured: false,
    image: "/images/products/cutting-plotter-rx-ii-series.jpg",
    gallery: [
      "/images/products/cutting-plotter-rx-ii-series.jpg",
      "/images/products/cutting-plotter-rx-ii.jpg",
      "/images/products/cutting-plotter-rx-ii-sheet-feeder.jpg",
    ],
    shortDesc:
      "Flagship high-volume cutting plotter built for continuous industrial sign production, automotive tint/PPF, and specialty films.",
    overview:
      "At the top of GCC's plotter lineup, RX II is engineered for demanding production environments requiring consistent precision across intensive multi-shift schedules.",
    keyFeatures: [
      "Flagship chassis and precision tracking for continuous roll production",
      "Enhanced AAS II registration with barcode workflow support",
      "Engineered for automotive protection films, reflective signs, and decals",
      "Dual-port industrial connectivity and rugged stand design",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "Tier", value: "Flagship High-Volume Production" },
      { label: "Primary Media", value: "PPF, Window Film, Reflective & Fleet Vinyl" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Paint Protection Film", "Window Tint", "Reflective Signage Vinyl"],
    applications: ["Film Cutting", "Sign & Display"],
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "RX II Production Film Cutting Overview",
    faqs: [
      {
        q: "What differentiates RX II from Jaguar V?",
        a: "RX II represents GCC's flagship plotter tier optimized for top-speed industrial sign and protective film workflows.",
      },
    ],
  },
  {
    id: "cp-rx-ii-sheet-feeder",
    slug: "rx-ii-sheet-feeder",
    name: "RX II + Sheet Feeder",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "RX Flagship Sheet-Fed Automation",
    featured: false,
    image: "/images/products/cutting-plotter-rx-ii-sheet-feeder.jpg",
    gallery: [
      "/images/products/cutting-plotter-rx-ii-sheet-feeder.jpg",
      "/images/products/cutting-plotter-rx-ii-series.jpg",
    ],
    shortDesc:
      "Flagship RX II cutting plotter integrated with an automated sheet feeder for heavy-duty multi-sheet label, packaging, and decal production.",
    overview:
      "Pairing the heavy-duty RX II cutting carriage with GCC's automated sheet feeder delivers uninterrupted print-and-cut throughput across rigid cardstock, laminated labels, and specialty media sheets.",
    keyFeatures: [
      "Automated sheet feeding integrated with RX II high-force cutting head",
      "AAS II registration system for rapid sheet-to-sheet alignment",
      "Handles thick laminated decals, folding tags, and specialty print sheets",
      "Engineered for high-output commercial print finishing rooms",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "Configuration", value: "RX II + Auto Sheet Feeder" },
      { label: "Primary Media", value: "Laminated Sheets, Heavy Labels, Die-Cut Cardstock" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Laminated Sticker Stock", "Heavy Label Sheets", "Cardstock"],
    applications: ["Film Cutting", "Sign & Display", "Plastic"],
    brochureUrl: "/brochures/gcc-cutting-plotter-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "RX II Sheet Feeder Industrial Finishing",
    faqs: [
      {
        q: "What materials can RX II + Sheet Feeder process?",
        a: "It supports pre-printed adhesive sticker sheets, laminated synthetic films, labels, and light packaging boards compatible with blade cutting.",
      },
    ],
  },
  {
    id: "cp-asc-350",
    slug: "asc-350",
    name: "ASC-350",
    categorySlug: "cutting-plotter",
    categoryName: "Cutting Plotter",
    series: "ASC Auto Sheet Cutter",
    featured: false,
    image: "/images/products/cutting-plotter-asc-350.jpg",
    gallery: [
      "/images/products/cutting-plotter-asc-350.jpg",
      "/images/products/digital-finishing-equipment.jpg",
    ],
    shortDesc:
      "Compact all-in-one auto sheet cutter designed for unattended kiss-cutting and contour cutting of labels, stickers, and packaging prototypes.",
    overview:
      "The GCC ASC-350 combines enclosed automatic sheet feeding with optical contour registration in a desktop-friendly footprint, tailored for on-demand label converters and commercial copy shops.",
    keyFeatures: [
      "All-in-one automatic sheet feeding and precision blade cutting unit",
      "Optical registration alignment for complex printed sticker contours",
      "Space-saving enclosed chassis suited to print rooms and packaging labs",
      "Supports die-less short-run production without steel-rule dies",
    ],
    specs: [
      { label: "Category", value: "Cutting Plotter" },
      { label: "System Type", value: "Auto Sheet Cutter" },
      { label: "Primary Media", value: "Printed Sticker Sheets, Labels, Light Cardstock" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Printed Adhesive Vinyl", "Synthetic Paper", "Coated Label Sheets"],
    applications: ["Film Cutting", "Gift Items", "Sign & Display"],
    brochureUrl: "/brochures/gcc-uv-digital-finishing-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "ASC-350 Automated Sheet Cutting Overview",
    faqs: [
      {
        q: "How is ASC-350 used in label and sticker workflows?",
        a: "Operators load printed sheets into the input tray and ASC-350 automatically feeds, registers, and contour-cuts each sheet without manual intervention.",
      },
    ],
  },

  // 2. LASER ENGRAVER
  {
    id: "le-s400",
    slug: "s400",
    name: "S400",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro S-Series",
    featured: true,
    image: "/images/products/laser-engraver-s400.jpg",
    gallery: [
      "/images/products/laser-engraver-s400.jpg",
      "/images/products/laser-engraver-mercury-iii.jpg",
    ],
    shortDesc:
      "Flagship CO2 laser engraver incorporating DC servo motion, SmartLID™ maintenance access, and SmartFLOW™ dust-extraction design.",
    overview:
      "The LaserPro S400 elevates industrial engraving throughput and serviceability, pairing precision closed-loop servo drives with intuitive SmartCONTROL™ operator management.",
    keyFeatures: [
      "SmartLID™ fold-open top access for effortless optics and rail cleaning",
      "SmartFLOW™ aerodynamic extraction reduces smoke and debris buildup",
      "Closed-loop DC servo motor control for crisp raster detail",
      "Flexible pass-through and modular table compatibility",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Motion Drive", value: "Closed-Loop DC Servo" },
      { label: "Key Architecture", value: "SmartLID™, SmartFLOW™, SmartACT™" },
      { label: "Detailed Datasheet", value: "Verify wattage & bed options on gccworld.com" },
    ],
    supportedMaterials: ["Acrylic", "Anodized Aluminum", "Wood", "Glass", "Rubber Stamp Sheet"],
    applications: ["Sign & Display", "Stamp", "Plastic", "Gift Items", "Woodworking"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "LaserPro S400 SmartLID & Engraving Showcase",
    faqs: [
      {
        q: "What is SmartLID™ on the S400?",
        a: "SmartLID™ provides tool-free, wide-angle access to internal motion rails and optics, simplifying routine preventive maintenance.",
      },
    ],
  },
  {
    id: "le-spirit-ls-pro",
    slug: "spirit-ls-pro",
    name: "Spirit LS PRO",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Spirit PRO Series",
    featured: false,
    image: "/images/products/laser-engraver-spirit-ls-pro.jpg",
    gallery: [
      "/images/products/laser-engraver-spirit-ls-pro.jpg",
      "/images/products/laser-engraver-spirit-ls.jpg",
    ],
    shortDesc:
      "Next-generation black-chassis Spirit LS PRO laser engraver built for intensive industrial marking, awards, and precision engraving.",
    overview:
      "Spirit LS PRO builds on GCC's Spirit LS architecture with an industrial black enclosure, responsive touchscreen workflow, and high-reliability linear motion for production workshops.",
    keyFeatures: [
      "Industrial Spirit PRO platform with ergonomic touchscreen control panel",
      "DuraGuide™ motion architecture for consistent high-speed rastering",
      "SmartPIN™ auto-focus and pass-through door flexibility",
      "Designed for heavy commercial personalization and signage fabrication",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Series", value: "LaserPro Spirit PRO" },
      { label: "Setup Aid", value: "SmartPIN™ Auto-Focus" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Anodized Aluminum", "Hardwood", "Leather", "Glass"],
    applications: ["Gift Items", "Sign & Display", "Plastic", "Glass", "Woodworking"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "Spirit LS PRO Production Engraving",
    faqs: [
      {
        q: "How does Spirit LS PRO differ from Spirit LS?",
        a: "Spirit LS PRO features the updated PRO series styling and refined operator interface built upon the proven Spirit LS optical platform.",
      },
    ],
  },
  {
    id: "le-spirit-ls",
    slug: "spirit-ls",
    name: "Spirit LS",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Spirit Series",
    featured: false,
    image: "/images/products/laser-engraver-spirit-ls.jpg",
    gallery: [
      "/images/products/laser-engraver-spirit-ls.jpg",
      "/images/products/laser-engraver-spirit-ls-pro.jpg",
    ],
    shortDesc:
      "Industry-proven CO2 laser engraver recognized for crisp engraving quality, SmartPIN™ autofocus, and reliable shop-floor versatility.",
    overview:
      "The Spirit LS serves award makers, industrial job shops, and prototyping labs seeking dependable daily engraving and light cutting performance.",
    keyFeatures: [
      "DuraGuide™ reinforced linear motion rail architecture",
      "SmartPIN™ auto-focus probe for rapid material setup",
      "Pass-through front/rear door design for oversized workpieces",
      "Proven optical path stability for fine text and photo rastering",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Motion System", value: "DuraGuide™ Linear Guide" },
      { label: "Setup Aid", value: "SmartPIN™ Auto-Focus" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Wood", "Coated Metal", "Leather", "Glass"],
    applications: ["Gift Items", "Plastic", "Glass", "Stamp", "Woodworking"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "Spirit LS Precision Engraving Workflow",
    faqs: [
      {
        q: "Can Spirit LS accommodate cylindrical bottles or tumblers?",
        a: "Yes, an optional rotary attachment enables 360-degree engraving on cylindrical objects.",
      },
    ],
  },
  {
    id: "le-spirit-si",
    slug: "spirit-si",
    name: "Spirit SI",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Spirit Series",
    featured: false,
    image: "/images/products/laser-engraver-spirit-si.jpg",
    gallery: [
      "/images/products/laser-engraver-spirit-si.jpg",
      "/images/products/laser-engraver-spirit.jpg",
    ],
    shortDesc:
      "Versatile CO2/fiber-ready Spirit SI workstation designed for dual-material industrial marking, plaques, and custom fabrication.",
    overview:
      "The GCC LaserPro Spirit SI blends Spirit-class raster precision with specialized optics/chassis safeguards tailored for signage, metallic nameplates, and commercial personalization.",
    keyFeatures: [
      "Spirit chassis stability engineered for continuous commercial operation",
      "Supports SmartACT™ motion optimization for faster raster throughput",
      "Safety interlock top lid with clear process visibility",
      "Modular exhaust and rotary fixture compatibility",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Series", value: "LaserPro Spirit SI" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Coated Metals", "Acrylic", "Engineering Plastics", "Wood", "Glass"],
    applications: ["Sign & Display", "Gift Items", "Plastic", "Jewelry"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "Spirit SI System Overview",
    faqs: [
      {
        q: "What industries use the Spirit SI?",
        a: "Commercial plaque makers, industrial part marking shops, and custom fabrication studios rely on Spirit SI systems.",
      },
    ],
  },
  {
    id: "le-spirit",
    slug: "spirit",
    name: "Spirit",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Spirit Series",
    featured: false,
    image: "/images/products/laser-engraver-spirit.jpg",
    gallery: [
      "/images/products/laser-engraver-spirit.jpg",
      "/images/products/laser-engraver-spirit-si.jpg",
    ],
    shortDesc:
      "Classic flagship Spirit CO2 laser engraver delivering high-contrast photographic etching and dependable everyday production.",
    overview:
      "The GCC LaserPro Spirit established GCC's reputation for durable mechanics, crisp engraving edges, and operator-friendly tooling across trophy shops, signage firms, and industrial workshops.",
    keyFeatures: [
      "Proven Spirit mechanical chassis with precision belt & rail drive",
      "SmartACT™ and SmartPIN™ workflow automation features",
      "Pass-through door architecture for extended workpieces",
      "Wide accessory support including rotary attachment and cutting tables",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Series", value: "LaserPro Spirit Classic" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Anodized Aluminum", "Wood", "Rubber", "Crystal"],
    applications: ["Gift Items", "Stamp", "Glass", "Woodworking"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "LaserPro Spirit Classic Overview",
    faqs: [
      {
        q: "Is the Spirit series compatible with rotary engraving?",
        a: "Yes, standard GCC rotary fixtures mount inside the Spirit working bed for tumblers and cylindrical parts.",
      },
    ],
  },
  {
    id: "le-spirit-gls-hybrid-pro",
    slug: "spirit-gls-hybrid-pro",
    name: "Spirit GLS Hybrid PRO",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Hybrid PRO Series",
    featured: false,
    image: "/images/products/laser-engraver-spirit-gls-hybrid-pro.jpg",
    gallery: [
      "/images/products/laser-engraver-spirit-gls-hybrid-pro.jpg",
      "/images/products/laser-engraver-spirit-gls-hybrid.jpg",
    ],
    shortDesc:
      "Dual-laser CO2 + fiber hybrid flagship combining extended Spirit GLS bed capacity with metal and organic material versatility.",
    overview:
      "Designed for multi-material job shops, Spirit GLS Hybrid PRO integrates both CO2 and fiber laser sources inside one automated chassis so operators switch seamlessly between acrylic/wood and bare metals.",
    keyFeatures: [
      "Dual CO2 & fiber laser architecture for non-metal and bare metal processing",
      "Extended Spirit GLS PRO chassis with touchscreen operator controls",
      "Pass-through capability for long industrial panels and signage",
      "Reduces footprint and setup time by combining two systems in one bay",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Laser Architecture", value: "Dual CO2 + Fiber Hybrid" },
      { label: "Format", value: "Extended Spirit GLS PRO Workbed" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Stainless Steel", "Brass", "Anodized Aluminum", "Acrylic", "Wood"],
    applications: ["Sign & Display", "Jewelry", "Gift Items", "Plastic"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "Spirit GLS Hybrid PRO Dual-Laser Demo",
    faqs: [
      {
        q: "Can Spirit GLS Hybrid PRO mark both stainless steel and acrylic in one job?",
        a: "Yes, the dual-source hybrid architecture lets operators combine CO2 processing for organics/acrylics and fiber marking for metals in a single workflow.",
      },
    ],
  },
  {
    id: "le-spirit-gls",
    slug: "spirit-gls",
    name: "Spirit GLS Hybrid",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Spirit Hybrid Series",
    featured: false,
    image: "/images/products/laser-engraver-spirit-gls-hybrid.jpg",
    gallery: [
      "/images/products/laser-engraver-spirit-gls-hybrid.jpg",
      "/images/products/laser-engraver-spirit-gls-hybrid-pro.jpg",
    ],
    shortDesc:
      "Extended-format Spirit GLS Hybrid laser engraver uniting wide workbed capacity with multi-material processing flexibility.",
    overview:
      "Spirit GLS Hybrid combines the Spirit lineup's wide-bed capacity with CO2/fiber dual-source engineering suited for batch fixture trays, bare-metal nameplates, and architectural signage.",
    keyFeatures: [
      "Expanded workbed engineered for batch fixture trays",
      "Hybrid dual-wavelength capability for organics and metallic surfaces",
      "Protective amber/green viewing window and pass-through door support",
      "Integrated emergency stop and safety interlocks",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Format", value: "Extended Spirit GLS Hybrid Workbed" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Metals", "Acrylic Sheets", "Wood Panels", "Rubber Sheets"],
    applications: ["Sign & Display", "Stamp", "Woodworking", "Plastic"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "Spirit GLS Hybrid Batch Engraving Setup",
    faqs: [
      {
        q: "Is Spirit GLS Hybrid suitable for batch jigs and rubber stamps?",
        a: "Yes, its extended bed and exhaust architecture make it well suited for full-sheet rubber stamps and multi-part metal/plastic fixtures.",
      },
    ],
  },
  {
    id: "le-spirit-se",
    slug: "spirit-se",
    name: "Spirit SE",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Spirit Series",
    featured: false,
    image: "/images/products/laser-engraver-spirit.jpg",
    gallery: [
      "/images/products/laser-engraver-spirit.jpg",
      "/images/products/laser-engraver-spirit-si.jpg",
    ],
    shortDesc:
      "Enhanced Spirit-series laser engraver tailored for high-detail production engraving, custom awards, and industrial plate marking.",
    overview:
      "Built on the trusted Spirit platform, Spirit SE delivers refined motion smoothness and consistent beam delivery for fine-pitch graphics and continuous batch jobs.",
    keyFeatures: [
      "Precision DC servo motion for crisp small-font engraving",
      "SmartCENTER™ positioning for fast workpiece centering",
      "Supports rotary fixture and optional SmartEYES™ CCD alignment",
      "Industrial chassis designed for clean exhaust airflow",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Positioning", value: "SmartCENTER™ Alignment" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Anodized Aluminum", "Cast Acrylic", "Hardwood", "Crystal"],
    applications: ["Gift Items", "Sign & Display", "Plastic"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "Spirit SE Engraving Precision Overview",
    faqs: [
      {
        q: "How does SmartCENTER™ help operators?",
        a: "It automates locating the exact center point between two user-defined positions on irregularly shaped gifts or plaques.",
      },
    ],
  },
  {
    id: "le-mg380-hybrid",
    slug: "mg380-hybrid",
    name: "MG380 Hybrid",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro MG Hybrid Series",
    featured: false,
    image: "/images/products/laser-engraver-mg380-hybrid.jpg",
    gallery: [
      "/images/products/laser-engraver-mg380-hybrid.jpg",
      "/images/products/laser-engraver-mercury-iii-series.jpg",
    ],
    shortDesc:
      "Dual-laser CO2 + fiber hybrid system engineered on a versatile mid-format chassis for metal marking and non-metal engraving.",
    overview:
      "The GCC LaserPro MG380 Hybrid unites CO2 and fiber laser sources inside a single wide-access workstation, enabling small-to-mid-sized fabrication shops to process both metals and organic materials efficiently.",
    keyFeatures: [
      "Dual-source CO2 and fiber optics in one compact floor-standing frame",
      "SmartACT™ and SmartPIN™ productivity tools for mixed-material runs",
      "Accessible floor stand with lockable casters",
      "Ideal for industrial serial tags, tools, acrylic, and wood",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Laser Architecture", value: "CO2 + Fiber Hybrid" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Stainless Steel", "Anodized Aluminum", "Acrylic", "Timber", "Leather"],
    applications: ["Jewelry", "Gift Items", "Sign & Display", "Plastic"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "MG380 Hybrid Dual-Source Processing",
    faqs: [
      {
        q: "Why choose MG380 Hybrid?",
        a: "It consolidates direct metal marking (fiber) and organic/acrylic engraving and cutting (CO2) into a single space-saving workstation.",
      },
    ],
  },
  {
    id: "le-mercury-iii",
    slug: "mercury-iii",
    name: "Mercury III",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Mercury Series",
    featured: false,
    image: "/images/products/laser-engraver-mercury-iii-series.jpg",
    gallery: [
      "/images/products/laser-engraver-mercury-iii-series.jpg",
      "/images/products/laser-engraver-mercury-iii.jpg",
    ],
    shortDesc:
      "Dependable mid-size CO2 laser engraver built for education labs, trophy shops, and custom fabrication workshops.",
    overview:
      "Mercury III continues one of GCC's most widely adopted laser lines, offering accessible operation, reliable servo motion, and straightforward maintenance.",
    keyFeatures: [
      "User-friendly control interface for rapid operator onboarding",
      "Reliable CO2 laser engraving across organic and polymer media",
      "Optional honeycomb cutting table and rotary attachment",
      "Proven mechanical frame suited for workshops and schools",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Target Environment", value: "Workshops, Trophy Shops & Education" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Wood", "Leather", "Paperboard", "Glass"],
    applications: ["Gift Items", "Woodworking", "Glass", "Plastic"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "Mercury III Workshop Overview",
    faqs: [
      {
        q: "Is Mercury III easy for first-time laser operators?",
        a: "Yes, its intuitive control panel and standard print-driver workflow simplify training for new operators.",
      },
    ],
  },
  {
    id: "le-piolas",
    slug: "piolas",
    name: "Piolas",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Piolas Studio Series",
    featured: false,
    image: "/images/products/laser-engraver-piolas.jpg",
    gallery: [
      "/images/products/laser-engraver-piolas.jpg",
      "/images/products/laser-engraver-c180ii.jpg",
    ],
    shortDesc:
      "Modern illuminated LaserPro workstation with panoramic viewing lid, built for design studios, retail personalization, and rapid prototyping.",
    overview:
      "Piolas combines sleek clean-line ergonomics and wide front-to-top LED visibility with GCC LaserPro optical reliability, fitting seamlessly inside design labs, schools, and bespoke retail workshops.",
    keyFeatures: [
      "Full-width panoramic viewing window with bright internal LED lighting",
      "Touch-panel job controls and clean studio-friendly enclosure",
      "Precision engraving and cutting across wood, acrylic, leather, and paper",
      "Low-footprint chassis suited to modern labs and classrooms",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Series", value: "LaserPro Piolas" },
      { label: "Enclosure", value: "Panoramic LED Studio Chassis" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Cast Acrylic", "Plywood", "Leather", "Coated Metal Tags"],
    applications: ["Gift Items", "Woodworking", "Plastic", "Sign & Display"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "GCC LaserPro Piolas Studio Demo",
    faqs: [
      {
        q: "Where is Piolas typically deployed?",
        a: "Piolas is popular in architectural model labs, maker spaces, custom stationery/gift studios, and educational institutions.",
      },
    ],
  },
  {
    id: "le-c180ii",
    slug: "c180ii",
    name: "C180II",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro C-Series",
    featured: false,
    image: "/images/products/laser-engraver-c180ii.jpg",
    gallery: [
      "/images/products/laser-engraver-c180ii.jpg",
      "/images/products/laser-engraver-e200s.jpg",
    ],
    shortDesc:
      "Compact desktop CO2 laser engraver featuring SmartPIN™ AutoFocus, LED illumination, and SmartBOX™ downward vacuum architecture.",
    overview:
      "Inheriting GCC's proven desktop ergonomics, the C180II integrates an approx. 18\" × 12\" working area with SmartBOX™ downward vacuum hold-down for clean, flat processing of acrylic, wood, and paper.",
    keyFeatures: [
      "Approx. 18\" × 12\" desktop working area",
      "SmartPIN™ AutoFocus and internal LED workspace illumination",
      "Built-in SmartBOX™ downward-vacuum hold-down mechanism",
      "Compact footprint engineered for studios, stamp shops & prototyping",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Working Area", value: "Approx. 18\" × 12\" (verify metric spec per datasheet)" },
      { label: "Hold-Down", value: "Built-in SmartBOX™ Vacuum Mechanism" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Wood", "Paper & Cardstock", "Rubber Stamps"],
    applications: ["Stamp", "Gift Items", "Plastic", "Woodworking"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "C180II SmartBOX & Desktop Engraving Demo",
    faqs: [
      {
        q: "What is the SmartBOX™ feature on the C180II?",
        a: "SmartBOX™ provides downward vacuum hold-down and fume extraction beneath thin sheet media such as paper, veneer, and acrylic.",
      },
    ],
  },
  {
    id: "le-e200s",
    slug: "e200s",
    name: "E200S",
    categorySlug: "laser-engraver",
    categoryName: "Laser Engraver",
    series: "LaserPro Desktop Series",
    featured: false,
    image: "/images/products/laser-engraver-e200s.jpg",
    gallery: [
      "/images/products/laser-engraver-e200s.jpg",
      "/images/products/laser-engraver-c180ii.jpg",
    ],
    shortDesc:
      "Compact desktop laser engraver designed for boutique personalization, retail kiosks, studios, and educational makerspaces.",
    overview:
      "E200S brings GCC LaserPro optical precision to tight studio spaces with intuitive setup, clean white enclosure aesthetics, and versatile gift-making capability.",
    keyFeatures: [
      "Space-saving desktop footprint for retail and design studios",
      "Precision engraving on personalized gifts, leather, and acrylic",
      "Clear top viewing lid with internal workspace access",
      "Easy connectivity for rapid custom order fulfillment",
    ],
    specs: [
      { label: "Category", value: "Laser Engraver" },
      { label: "Form Factor", value: "Compact Desktop Enclosure" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Wood", "Leather", "Anodized Tags", "Paper"],
    applications: ["Gift Items", "Jewelry", "Stamp"],
    brochureUrl: "/brochures/gcc-laser-engraver-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "E200S Desktop Personalization Demo",
    faqs: [
      {
        q: "Can E200S run in a studio or retail store environment?",
        a: "Yes, when paired with an appropriate GCC fume extraction/filtration unit, its compact footprint fits retail and studio counters cleanly.",
      },
    ],
  },

  // 3. LASER CUTTER
  {
    id: "lc-fmc-280",
    slug: "fmc-280",
    name: "FMC 280",
    categorySlug: "laser-cutter",
    categoryName: "Laser Cutter",
    series: "LaserPro Fiber Metal Cutter",
    featured: true,
    image: "/images/products/models/fmc-280.svg",
    gallery: ["/images/products/models/fmc-280.svg", "/images/products/cat-laser-cutter.svg"],
    shortDesc:
      "Compact fiber laser cutting system engineered to cut thin-to-medium metal sheets with clean, narrow kerf edges.",
    overview:
      "The GCC LaserPro FMC 280 brings industrial fiber laser sheet-metal cutting into a compact footprint, providing precision metal parts fabrication for electronics, signage, and custom metalworks.",
    keyFeatures: [
      "Dedicated fiber laser architecture optimized for sheet metal cutting",
      "Compact industrial enclosure with laser-safe viewing window",
      "Clean edge quality reducing secondary deburring requirements",
      "Assist-gas integration for carbon steel, stainless, and brass",
    ],
    specs: [
      { label: "Category", value: "Laser Cutter" },
      { label: "Laser Type", value: "Fiber Laser Metal Cutting System" },
      { label: "Target Substrates", value: "Stainless Steel, Carbon Steel, Brass, Aluminum" },
      { label: "Detailed Datasheet", value: "Verify exact cutting thickness & gas specs on gccworld.com" },
    ],
    supportedMaterials: ["Stainless Steel", "Carbon Steel", "Brass", "Aluminum Alloy"],
    applications: ["Sign & Display", "Jewelry", "Industrial Metal Components"],
    brochureUrl: "/brochures/gcc-laser-cutter-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "FMC 280 Sheet Metal Fiber Cutting Demo",
    faqs: [
      {
        q: "What materials can the FMC 280 cut?",
        a: "FMC 280 is engineered for metal sheet cutting including stainless steel, carbon steel, and select non-ferrous metals depending on laser configuration.",
      },
    ],
  },
  {
    id: "lc-x252",
    slug: "x252",
    name: "X252",
    categorySlug: "laser-cutter",
    categoryName: "Laser Cutter",
    series: "LaserPro X-Series",
    featured: false,
    image: "/images/products/models/x252.svg",
    gallery: ["/images/products/models/x252.svg"],
    shortDesc:
      "Economical standard CO2 laser cutter offering a 635 × 458 mm (25\" × 18\") working area for acrylic, wood, and commercial fabrication.",
    overview:
      "Designed for efficient sheet cutting, the LaserPro X252 combines a reliable CO2 laser tube with rigid gantry mechanics for everyday signage, models, and textile cutting.",
    keyFeatures: [
      "635 × 458 mm (25\" × 18\") standard cutting bed",
      "Economical CO2 tube architecture for clean vector cuts",
      "Honeycomb & knife-edge cutting table compatibility",
      "Pass-through slot support for longer sheet feeds",
    ],
    specs: [
      { label: "Category", value: "Laser Cutter" },
      { label: "Working Area", value: "635 × 458 mm (25\" × 18\")" },
      { label: "Laser Type", value: "DC Glass CO2 Laser" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Cast Acrylic", "Plywood", "MDF", "Textiles", "Cardstock"],
    applications: ["Plastic", "Woodworking", "Sign & Display", "Textile"],
    brochureUrl: "/brochures/gcc-laser-cutter-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "X252 Vector Acrylic Cutting Demo",
    faqs: [
      {
        q: "What is the working area of the X252?",
        a: "The X252 features a 635 × 458 mm (25\" × 18\") cutting workspace.",
      },
    ],
  },
  {
    id: "lc-x380",
    slug: "x380",
    name: "X380",
    categorySlug: "laser-cutter",
    categoryName: "Laser Cutter",
    series: "LaserPro X-Series",
    featured: false,
    image: "/images/products/models/x380.svg",
    gallery: ["/images/products/models/x380.svg"],
    shortDesc:
      "Mid-to-large-format CO2 laser cutter with a 960 × 610 mm (38\" × 24\") working area engineered for smooth, consistent cut edges.",
    overview:
      "The X380 bridges mid-format agility with large-sheet capacity, giving sign makers and display fabricators clean acrylic edge finishes across standard sheet stock.",
    keyFeatures: [
      "960 × 610 mm (38\" × 24\") working area",
      "Smooth vector cutting quality across acrylic and architectural boards",
      "4-side pass-through slots for oversized sheet processing",
      "Downdraft exhaust & air-assist integration",
    ],
    specs: [
      { label: "Category", value: "Laser Cutter" },
      { label: "Working Area", value: "960 × 610 mm (38\" × 24\")" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Wood", "Technical Fabrics", "Foam & Gaskets"],
    applications: ["Sign & Display", "Plastic", "Woodworking", "Textile"],
    brochureUrl: "/brochures/gcc-laser-cutter-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "X380 Mid-Format Sheet Cutting Showcase",
    faqs: [
      {
        q: "Does X380 accept standard 36\" × 24\" sheet stock?",
        a: "Yes, its 960 × 610 mm (38\" × 24\") workbed comfortably accommodates standard 24\" × 36\" sheets.",
      },
    ],
  },
  {
    id: "lc-x500iii-pro",
    slug: "x500iii-pro",
    name: "X500III Pro",
    categorySlug: "laser-cutter",
    categoryName: "Laser Cutter",
    series: "LaserPro X500 Series",
    featured: true,
    image: "/images/products/models/x500iii-pro.svg",
    gallery: ["/images/products/models/x500iii-pro.svg", "/images/products/cat-laser-cutter.svg"],
    shortDesc:
      "Heavy-duty large-format CO2 laser cutter featuring a 1300 × 916 mm (51\" × 36\") bed and built-in beam expander for line-width uniformity.",
    overview:
      "Built for industrial sheet production, the X500III Pro delivers uniform beam spot quality across its expansive 1300 × 916 mm bed—eliminating taper and power drop-off at far table corners.",
    keyFeatures: [
      "1300 × 916 mm (51\" × 36\") industrial sheet working area",
      "Built-in beam expander maintains consistent cut uniformity across the entire bed",
      "Heavy-duty rigid chassis built for commercial acrylic and signage fabrication",
      "Supports optional SmartEYES™ CCD camera for print-and-cut registration",
    ],
    specs: [
      { label: "Category", value: "Laser Cutter" },
      { label: "Working Area", value: "1300 × 916 mm (51\" × 36\")" },
      { label: "Optics", value: "Built-In Beam Expander for Uniform Spot Size" },
      { label: "Detailed Datasheet", value: "Verify wattage options on gccworld.com" },
    ],
    supportedMaterials: ["Thick Cast Acrylic", "Wood & Plywood", "Technical Textiles", "Packaging Board"],
    applications: ["Sign & Display", "Plastic", "Woodworking", "Textile"],
    brochureUrl: "/brochures/gcc-laser-cutter-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "X500III Pro Large-Format Cutting Demo",
    faqs: [
      {
        q: "Why does X500III Pro include a built-in beam expander?",
        a: "Over large 1300 × 916 mm beds, beam divergence can alter line width; the beam expander keeps cut width and energy density consistent from corner to corner.",
      },
    ],
  },
  {
    id: "lc-t500",
    slug: "t500",
    name: "T500",
    categorySlug: "laser-cutter",
    categoryName: "Laser Cutter",
    series: "LaserPro T-Series",
    featured: false,
    image: "/images/products/models/t500.svg",
    gallery: ["/images/products/models/t500.svg"],
    shortDesc:
      "High-speed large-format laser cutting and engraving system with a 1300 × 905 mm work area and scalable laser wattage options.",
    overview:
      "Engineered for high-throughput industrial production, the T500 combines a 1300 × 905 mm work area with fast gantry dynamics for demanding signage, display, and textile workflows.",
    keyFeatures: [
      "1300 × 905 mm large-format working area",
      "Scalable CO2 laser power configurations (verify regional specs on gccworld.com)",
      "High-speed motion architecture built for continuous production shifts",
      "Comprehensive exhaust and safety interlock architecture",
    ],
    specs: [
      { label: "Category", value: "Laser Cutter" },
      { label: "Working Area", value: "1300 × 905 mm" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Acrylic", "Plywood", "Fabrics", "Industrial Composites"],
    applications: ["Sign & Display", "Plastic", "Textile", "Woodworking"],
    brochureUrl: "/brochures/gcc-laser-cutter-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "T500 High-Speed Sheet Processing",
    faqs: [
      {
        q: "How does T500 compare to X500III Pro?",
        a: "Both offer 1300 mm class large-format beds; contact GCC engineering to match tube type, optics, and speed targets to your material mix.",
      },
    ],
  },

  // 4. LASER MARKER
  {
    id: "lm-stellarmark-3ds",
    slug: "stellarmark-3ds",
    name: "StellarMark 3DS",
    categorySlug: "laser-marker",
    categoryName: "Laser Marker",
    series: "StellarMark 3D Series",
    featured: true,
    image: "/images/products/models/stellarmark-3ds.svg",
    gallery: ["/images/products/models/stellarmark-3ds.svg", "/images/products/cat-laser-marker.jpg"],
    shortDesc:
      "Dynamic 3D-focus galvo laser marking workstation capable of crisp marking across curved, sloped, and stepped part geometries.",
    overview:
      "StellarMark 3DS dynamically adjusts focal length in real time across 3D contours, allowing uniform serial numbers, logos, and traceability codes on curved cylinders, automotive castings, and complex housings.",
    keyFeatures: [
      "Dynamic Z-axis 3D focus tracking for contoured and stepped surfaces",
      "Class 1 safety enclosure with protective viewing window",
      "High-speed galvo scanning for permanent metal and polymer identification",
      "Supports 2D DataMatrix, QR codes, serialization, and CAD imports",
    ],
    specs: [
      { label: "Category", value: "Laser Marker" },
      { label: "Focus Control", value: "Dynamic 3D Galvo Optical Tracking" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Stainless Steel", "Titanium", "Aluminum", "Engineering Polymers"],
    applications: ["Jewelry", "Industrial Traceability", "Plastic"],
    brochureUrl: "/brochures/gcc-laser-marker-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "StellarMark 3DS Curved Surface Marking",
    faqs: [
      {
        q: "Can StellarMark 3DS mark uneven or sloped metal parts without a rotary axis?",
        a: "Yes, its dynamic 3D focusing tracks height variations within the marking field automatically.",
      },
    ],
  },
  {
    id: "lm-stellarmark-c-series",
    slug: "stellarmark-c-series",
    name: "StellarMark C-Series",
    categorySlug: "laser-marker",
    categoryName: "Laser Marker",
    series: "StellarMark CO2 Galvo",
    featured: false,
    image: "/images/products/models/stellarmark-c-series.svg",
    gallery: ["/images/products/models/stellarmark-c-series.svg"],
    shortDesc:
      "CO2 galvo laser marking system built for high-speed date coding, batch serialization, and marking on non-metallic substrates.",
    overview:
      "Optimized for packaging, wood, glass, leather, and coated plastics, the StellarMark C-Series provides ultra-fast vector galvo marking with low maintenance.",
    keyFeatures: [
      "High-speed CO2 galvo scanning for organic and coated substrates",
      "Consumable-free permanent marking replacing ink pads and labels",
      "Supports batch coding, expiration dates, and vector branding",
      "Inline integration readiness with conveyor triggers",
    ],
    specs: [
      { label: "Category", value: "Laser Marker" },
      { label: "Laser Architecture", value: "CO2 Galvo Marking System" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Glass", "Wood", "Paperboard", "Coated Packaging", "Leather"],
    applications: ["Glass", "Woodworking", "Gift Items", "Plastic"],
    brochureUrl: "/brochures/gcc-laser-marker-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "StellarMark C-Series High-Speed Coding",
    faqs: [
      {
        q: "Which industries use the StellarMark C-Series?",
        a: "Beverage, packaging, woodworking, glass, and electronics manufacturers use C-Series for high-speed non-metal marking.",
      },
    ],
  },
  {
    id: "lm-stellarmark-i-series",
    slug: "stellarmark-i-series",
    name: "StellarMark I-Series",
    categorySlug: "laser-marker",
    categoryName: "Laser Marker",
    series: "StellarMark Industrial Series",
    featured: false,
    image: "/images/products/models/stellarmark-i-series.svg",
    gallery: ["/images/products/models/stellarmark-i-series.svg"],
    shortDesc:
      "Industrial fiber/end-pumped galvo laser marker tailored for component traceability, micro-machining, and crisp metal identification.",
    overview:
      "StellarMark I-Series integrates seamlessly into batch workstations or automated production lines to mark crisp barcodes, UID codes, and logos across metals, wafers, and industrial plastics.",
    keyFeatures: [
      "Permanent high-contrast marking on metals and engineering plastics",
      "Flexible integration for standalone cells or production conveyors",
      "Intuitive marking software supporting variable data & serialization",
      "Low maintenance solid-state laser reliability",
    ],
    specs: [
      { label: "Category", value: "Laser Marker" },
      { label: "Primary Role", value: "Industrial Component Traceability & Coding" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Metals", "Plastics", "Wafers", "Electronic Housings"],
    applications: ["Jewelry", "Plastic", "Industrial Identification"],
    brochureUrl: "/brochures/gcc-laser-marker-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "StellarMark I-Series Traceability Demo",
    faqs: [
      {
        q: "Does StellarMark I-Series support barcode & serial number automation?",
        a: "Yes, its software supports dynamic barcodes, DataMatrix, timestamps, and database-driven serial numbers.",
      },
    ],
  },
  {
    id: "lm-lfc-d",
    slug: "lfc-d",
    name: "LFC D",
    categorySlug: "laser-marker",
    categoryName: "Laser Marker",
    series: "LFC Enclosed Laser Series",
    featured: false,
    image: "/images/products/models/lfc-d.svg",
    gallery: ["/images/products/models/lfc-d.svg"],
    shortDesc:
      "Enclosed industrial laser marking and processing station built for safe, repeatable operator-loaded part identification.",
    overview:
      "GCC LFC D combines a rugged enclosed safety cabinet with precision galvo marking optics to support controlled, operator-safe industrial marking and jewelry/tool identification.",
    keyFeatures: [
      "Fully enclosed workspace designed for operator safety compliance",
      "Motorized Z-axis height adjustment for varied part heights",
      "Red-dot pointer alignment for rapid fixture verification",
      "Compatible with rotary chucks for ring and cylindrical marking",
    ],
    specs: [
      { label: "Category", value: "Laser Marker" },
      { label: "Enclosure", value: "Enclosed Operator Workstation" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Precious Metals", "Stainless Steel", "Anodized Aluminum", "Plastics"],
    applications: ["Jewelry", "Gift Items", "Industrial Marking"],
    brochureUrl: "/brochures/gcc-laser-marker-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "GCC LFC D Workstation Overview",
    faqs: [
      {
        q: "Is LFC D suitable for retail jewelry or studio marking?",
        a: "Yes, its enclosed cabinet design makes it well suited for studio, jewelry, and controlled manufacturing workstations.",
      },
    ],
  },

  // 5. UV-CURABLE INKJET PRINTERS
  {
    id: "uv-jf-240uv",
    slug: "jf-240uv",
    name: "JF-240UV",
    categorySlug: "uv-curable-inkjet-printers",
    categoryName: "UV-Curable Inkjet Printers",
    series: "JF UV-LED Flatbed",
    featured: true,
    image: "/images/products/models/jf-240uv.svg",
    gallery: ["/images/products/models/jf-240uv.svg", "/images/products/cat-uv-printer.jpg"],
    shortDesc:
      "Industrial UV-LED flatbed printer enabling direct printing on rigid media with CMYK, White, Varnish, and tactile elevation effects.",
    overview:
      "The GCC JF-240UV unlocks direct-to-object personalization and industrial faceplate printing, using instant UV-LED curing lamps to adhere crisp graphics onto acrylic, glass, wood, leather, and metal.",
    keyFeatures: [
      "UV-LED instant curing without thermal media distortion",
      "Supports White ink underbase, glossy Varnish, and tactile 2.5D embossing",
      "SmartMESH™ dot control for smooth tonal gradients",
      "Rotary attachment readiness for cylindrical vessels and tubes",
    ],
    specs: [
      { label: "Category", value: "UV-Curable Inkjet Printers" },
      { label: "Curing Technology", value: "Dual UV-LED Lamps" },
      { label: "Ink Capabilities", value: "CMYK + White + Varnish (configuration dependent)" },
      { label: "Detailed Datasheet", value: "Verify bed size & clearance on gccworld.com" },
    ],
    supportedMaterials: ["Acrylic", "Glass", "Metal", "Wood", "Leather", "Packaging"],
    applications: ["Sign & Display", "Gift Items", "Plastic", "Glass"],
    brochureUrl: "/brochures/gcc-uv-digital-finishing-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "JF-240UV Tactile Texture & Varnish Printing",
    faqs: [
      {
        q: "Can JF-240UV print raised textures or Braille?",
        a: "Yes, multi-layer white and varnish deposition enables raised tactile textures and ADA Braille applications.",
      },
    ],
  },
  {
    id: "uv-jf-2418uv",
    slug: "jf-2418uv",
    name: "JF-2418UV",
    categorySlug: "uv-curable-inkjet-printers",
    categoryName: "UV-Curable Inkjet Printers",
    series: "JF UV-LED Flatbed",
    featured: false,
    image: "/images/products/models/jf-2418uv.svg",
    gallery: ["/images/products/models/jf-2418uv.svg"],
    shortDesc:
      "Compact industrial UV-LED flatbed printer tailored for promotional items, membrane panels, and custom rigid substrates.",
    overview:
      "Built for dependable short-run personalization and industrial labeling, JF-2418UV pairs UV-LED efficiency with multi-material print versatility.",
    keyFeatures: [
      "Direct-to-substrate printing across rigid promotional and industrial items",
      "Low-temperature UV-LED curing safe for heat-sensitive plastics",
      "White & gloss varnish ink support for vibrant dark-surface output",
      "Automated printhead maintenance utilities",
    ],
    specs: [
      { label: "Category", value: "UV-Curable Inkjet Printers" },
      { label: "Curing Technology", value: "UV-LED Cold Curing" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["ABS & Polycarbonate", "Acrylic", "Wood", "Metal Plates"],
    applications: ["Gift Items", "Plastic", "Sign & Display"],
    brochureUrl: "/brochures/gcc-uv-digital-finishing-overview.pdf",
    manualUrl: "/manuals/gcc-operator-safety-guide.pdf",
    videoTitle: "JF-2418UV Direct-to-Object Printing",
    faqs: [
      {
        q: "Does UV-LED printing require pre-heating?",
        a: "No, UV-LED lamps cure ink immediately without warm-up delays.",
      },
    ],
  },

  // 6. DIGITAL FINISHING EQUIPMENT
  {
    id: "df-asc-finisher",
    slug: "digital-finishing-system",
    name: "GCC Digital Finishing & Auto Sheet Cutting",
    categorySlug: "digital-finishing-equipment",
    categoryName: "Digital Finishing Equipment",
    series: "Digital Finishing Automation",
    featured: true,
    image: "/images/products/digital-finishing-equipment.jpg",
    gallery: [
      "/images/products/digital-finishing-equipment.jpg",
      "/images/products/models/asc-finisher.svg",
    ],
    shortDesc:
      "Automated sheet feeding, optical camera registration, and die-less digital cutting & creasing equipment for packaging and labels.",
    overview:
      "GCC Digital Finishing Equipment eliminates custom die tooling delays by automating sheet feeding, fiducial registration, kiss-cutting, through-cutting, and creasing for short-run commercial packaging and stickers.",
    keyFeatures: [
      "Automated sheet-feeding workflow (ASC series architecture)",
      "Optical camera registration for high-precision printed cut alignment",
      "Supports kiss-cutting, through-cutting, and structural creasing",
      "QR/barcode job recall for mixed-SKU unattended batches",
    ],
    specs: [
      { label: "Category", value: "Digital Finishing Equipment" },
      { label: "Automation", value: "Auto Sheet Feeding + Optical Registration" },
      { label: "Operations", value: "Die-less Cutting, Kiss-Cutting & Creasing" },
      { label: "Detailed Datasheet", value: "Available via GCC Official Specification Sheet" },
    ],
    supportedMaterials: ["Adhesive Label Sheets", "Cardstock & Folding Carton", "Synthetic Print Media"],
    applications: ["Film Cutting", "Plastic", "Sign & Display"],
    brochureUrl: "/brochures/gcc-uv-digital-finishing-overview.pdf",
    manualUrl: "/manuals/gcc-aas-contour-workflow-guide.pdf",
    videoTitle: "GCC Automated Digital Finishing Workflow",
    faqs: [
      {
        q: "How does digital finishing save tooling cost?",
        a: "Instead of ordering physical steel-rule dies for every box or label shape, digital finishing cuts and creases directly from vector CAD files.",
      },
    ],
  },
];

export const featuredProducts = products.filter((p) => p.featured);
