// GCC Nine Core Application Categories, Showcase Gallery, Videos & Success Stories

export const applications = [
  {
    id: "app-film-cutting",
    slug: "film-cutting",
    name: "Film Cutting",
    tagline: "Vinyl films, protective films and stickers.",
    image: "/images/applications/film-cutting.jpg",
    description:
      "From vehicle wraps and architectural window films to kiss-cut decal sheets and reflective traffic signage, GCC cutting plotters deliver reliable tracking and optical contour alignment.",
    materials: [
      "Cast & calendared adhesive vinyl",
      "Paint protection film (PPF) & window tint",
      "Reflective safety sheeting",
      "Printable sticker & label media",
    ],
    suitableCategories: ["cutting-plotter", "digital-finishing-equipment"],
    relatedProductSlugs: ["jaguar-6", "jaguar-v", "rx-ii", "digital-finishing-system"],
    gallery: [
      { title: "Print-and-Cut Commercial Decals", caption: "Contour-cut via AAS II registration marks" },
      { title: "Automotive Film Kits", caption: "Clean blade tracking on PPF & window tint" },
    ],
    videoTitle: "Precision Film & Contour Cutting Demonstration",
  },
  {
    id: "app-glass",
    slug: "glass",
    name: "Glass",
    tagline: "Glass engraving and decorative designs.",
    image: "/images/applications/glass-engraving.jpg",
    description:
      "Create frosted architectural motifs, crystal corporate awards, and 360-degree engraved beverageware using GCC CO2 laser engravers and rotary fixtures.",
    materials: [
      "Float & tempered decorative glass panels",
      "Lead-free crystal awards & trophies",
      "Cylindrical bottles, stemware & tumblers",
      "Glass mirrors (back-coat engraving)",
    ],
    suitableCategories: ["laser-engraver", "laser-marker", "uv-curable-inkjet-printers"],
    relatedProductSlugs: ["s400", "spirit-ls", "stellarmark-c-series", "jf-240uv"],
    gallery: [
      { title: "Frosted Crystal Recognition Trophy", caption: "Fine-resolution CO2 raster etching" },
      { title: "Rotary Engraved Glassware", caption: "Consistent 360° cylindrical focus" },
    ],
    videoTitle: "Glass & Crystal Laser Engraving Process",
  },
  {
    id: "app-gift-items",
    slug: "gift-items",
    name: "Gift Items",
    tagline: "Personalised gifts and customised products.",
    image: "/images/applications/gift-items.jpg",
    description:
      "Turn stock merchandise—tumblers, leather notebooks, pens, plaques, and packaging—into high-margin bespoke gifts using laser engraving, marking, and full-color UV-LED printing.",
    materials: [
      "Powder-coated drinkware & stainless flasks",
      "Leather journals, wallets & accessories",
      "Acrylic & wooden keepsake boxes",
      "Anodized metal pens & tech accessories",
    ],
    suitableCategories: ["laser-engraver", "uv-curable-inkjet-printers", "laser-marker"],
    relatedProductSlugs: ["e200s", "c180ii", "spirit-se", "jf-240uv"],
    gallery: [
      { title: "Custom Tumbler Batch Jig", caption: "Rotary engraved powder-coated drinkware" },
      { title: "Full-Color UV Branded Gifts", caption: "CMYK + White direct-to-object printing" },
    ],
    videoTitle: "Personalized Gift Production Workflow",
  },
  {
    id: "app-jewelry",
    slug: "jewelry",
    name: "Jewelry",
    tagline: "Jewellery engraving and customised designs.",
    image: "/images/applications/jewelry-engraving.jpg",
    description:
      "Achieve ultra-fine hallmarks, micro-inscriptions, and personalized monograms inside rings, pendants, and watch backs with StellarMark and LFC laser marking systems.",
    materials: [
      "Gold, silver & platinum precious metals",
      "Stainless steel & titanium bands",
      "Brass & copper fashion components",
      "Precision watch cases & clasps",
    ],
    suitableCategories: ["laser-marker", "laser-cutter"],
    relatedProductSlugs: ["stellarmark-3ds", "lfc-d", "stellarmark-i-series", "fmc-280"],
    gallery: [
      { title: "Inner-Ring Micro Inscription", caption: "Rotary-assisted StellarMark engraving" },
      { title: "Custom Precious Metal Pendants", caption: "Sharp vector hallmarks & relief marking" },
    ],
    videoTitle: "Precious Metal & Ring Laser Engraving Demo",
  },
  {
    id: "app-plastic",
    slug: "plastic",
    name: "Plastic",
    tagline: "Acrylic cutting and plastic engraving.",
    image: "/images/applications/plastic-acrylic.jpg",
    description:
      "Produce crystal-clear polished cast acrylic edges, backlit control panels, industrial asset tags, and crisp high-contrast marks on engineering polymers.",
    materials: [
      "Cast & extruded acrylic sheets",
      "ABS, polycarbonate & Delrin",
      "Two-ply laserable engraving laminates",
      "Industrial electrical switch plates",
    ],
    suitableCategories: ["laser-cutter", "laser-engraver", "laser-marker", "uv-curable-inkjet-printers"],
    relatedProductSlugs: ["x500iii-pro", "x380", "s400", "stellarmark-i-series"],
    gallery: [
      { title: "Polished Cast Acrylic Display", caption: "Clean single-pass CO2 vector edges" },
      { title: "Two-Ply Industrial Nameplates", caption: "Precision raster lettering & cut outlines" },
    ],
    videoTitle: "Optical Acrylic Cutting & Polymer Marking",
  },
  {
    id: "app-stamp",
    slug: "stamp",
    name: "Stamp",
    tagline: "Rubber stamp creation.",
    image: "/images/applications/stamp-rubber.jpg",
    description:
      "Manufacture crisp, ink-resistant rubber and polymer stamps with automated shoulder beveling to prevent smearing during high-frequency stamping.",
    materials: [
      "Natural & synthetic laserable rubber",
      "Micro-porous stamp sheets",
      "Wooden & self-inking stamp mounts",
    ],
    suitableCategories: ["laser-engraver"],
    relatedProductSlugs: ["s400", "spirit-ls", "spirit-gls", "c180ii"],
    gallery: [
      { title: "Beveled Shoulder Rubber Die", caption: "Built-in GCC driver ramp-shoulder mode" },
      { title: "Full-Sheet Production Batch", caption: "Downward vacuum hold-down & clean exhaust" },
    ],
    videoTitle: "Automated Shoulder Rubber Stamp Engraving",
  },
  {
    id: "app-sign-display",
    slug: "sign-display",
    name: "Sign & Display",
    tagline: "Advertising boards, signage and displays.",
    image: "/images/applications/sign-display.jpg",
    description:
      "Combine large-format laser cutting, vinyl contour plotting, and UV-LED flatbed printing to deliver dimensional channel lettering, ADA tactile signage, and retail displays.",
    materials: [
      "Cast acrylic & architectural signage panels",
      "Anodized aluminum & brushed composites",
      "Adhesive signage vinyl & rigid PVC board",
      "Illuminated POP display assemblies",
    ],
    suitableCategories: ["laser-cutter", "cutting-plotter", "uv-curable-inkjet-printers", "laser-engraver"],
    relatedProductSlugs: ["x500iii-pro", "t500", "jaguar-6", "jf-240uv"],
    gallery: [
      { title: "Dimensional Acrylic Wayfinding", caption: "Laser-cut lettering + UV surface graphics" },
      { title: "Fleet & Commercial Signage", caption: "Long-track vinyl contour graphics" },
    ],
    videoTitle: "Signage & Architectural Display Production",
  },
  {
    id: "app-textile",
    slug: "textile",
    name: "Textile",
    tagline: "Fabric cutting and heat-transfer designs.",
    image: "/images/applications/textile-fabric.jpg",
    description:
      "Cut synthetic performance fabrics with heat-sealed fray-free edges, perforate technical sportswear panels, or contour-cut heat-transfer vinyl for athletic apparel.",
    materials: [
      "Polyester, nylon & technical sportswear fabrics",
      "Twill & embroidery appliqué layers",
      "PU & flock heat-transfer vinyl (HTV)",
      "Natural & synthetic leather footwear panels",
    ],
    suitableCategories: ["laser-cutter", "cutting-plotter", "laser-engraver"],
    relatedProductSlugs: ["x380", "x252", "puma-iv", "jaguar-6"],
    gallery: [
      { title: "Sealed-Edge Laser Fabric Panels", caption: "Non-contact cutting with zero distortion" },
      { title: "HTV Sports Uniform Graphics", caption: "Precision vinyl weeding & contour cutting" },
    ],
    videoTitle: "Textile Laser Cutting & HTV Apparel Workflow",
  },
  {
    id: "app-woodworking",
    slug: "woodworking",
    name: "Woodworking",
    tagline: "Wooden engraving and decorative cutting.",
    image: "/images/applications/woodworking.jpg",
    description:
      "Carve deep relief textures, intricate marquetry inlays, architectural scale models, and custom timber signage with crisp grain contrast and minimal charring.",
    materials: [
      "Hardwood (walnut, maple, cherry, oak)",
      "Baltic birch plywood & MDF",
      "Architectural wood veneers & bamboo",
      "Cork & acoustic timber panels",
    ],
    suitableCategories: ["laser-engraver", "laser-cutter"],
    relatedProductSlugs: ["spirit-gls", "mercury-iii", "x380", "x500iii-pro"],
    gallery: [
      { title: "Marquetry Veneer Inlay", caption: "Tight kerf precision across contrasting wood species" },
      { title: "Deep Relief Carved Signage", caption: "Clean air-assisted raster engraving" },
    ],
    videoTitle: "Woodworking Relief Engraving & Lattice Cutting",
  },
];

export const sampleGalleryItems = [
  {
    id: "sg-1",
    title: "Wooden Signs & Engraved Plaques",
    category: "Wooden designs",
    application: "Woodworking",
    machine: "LaserPro Spirit GLS",
    image: "/images/showcase/sample-wood-dream.jpg",
  },
  {
    id: "sg-2",
    title: "Glass Engraving & Crystal Awards",
    category: "Glass engraving",
    application: "Glass",
    machine: "LaserPro S400",
    image: "/images/showcase/sample-glass-award.jpg",
  },
  {
    id: "sg-3",
    title: "Personalised Gift Boxes & Timber Craft",
    category: "Personalised gift items",
    application: "Gift Items",
    machine: "LaserPro Spirit SE",
    image: "/images/showcase/sample-wood-box.jpg",
  },
  {
    id: "sg-4",
    title: "Acrylic Products & Illuminated Signage",
    category: "Acrylic products",
    application: "Sign & Display",
    machine: "LaserPro X500III Pro",
    image: "/images/showcase/sample-gcc-acrylic.jpg",
  },
  {
    id: "sg-5",
    title: "Industrial Processing Traceability Tags",
    category: "Industrial processing samples",
    application: "Industrial Identification",
    machine: "StellarMark I-Series",
    image: "/images/showcase/sample-3.svg",
  },
  {
    id: "sg-6",
    title: "Signage and Display Contour Graphics",
    category: "Signage and display products",
    application: "Film Cutting",
    machine: "Jaguar 6",
    image: "/images/showcase/sample-6.svg",
  },
  {
    id: "sg-7",
    title: "Laser-Cut Products & Wood Marquetry",
    category: "Laser-cut products",
    application: "Woodworking",
    machine: "LaserPro X380",
    image: "/images/showcase/sample-7.svg",
  },
  {
    id: "sg-8",
    title: "Laser Engraving Samples on Anodized Panels",
    category: "Laser engraving samples",
    application: "Plastic",
    machine: "LaserPro S400",
    image: "/images/showcase/sample-8.svg",
  },
];

export const showcaseVideos = [
  {
    id: "vid-1",
    title: "GCC LaserPro S400 Dual Laser System Demonstration",
    category: "Laser Engraving Demonstrations",
    duration: "Official GCC Video",
    machine: "LaserPro S400",
    youtubeId: "kF4b-RABB2Y",
    thumbnail: "/images/showcase/vid-thumb-1.svg",
    summary:
      "Official GCC World demonstration highlighting the LaserPro S400 dual-laser engraving and cutting platform.",
  },
  {
    id: "vid-2",
    title: "GCC LaserPro S400 Tumbler Rotary Laser Engraving",
    category: "Material Demonstrations",
    duration: "Official GCC Video",
    machine: "LaserPro S400 + Rotary",
    youtubeId: "F3z-Yl9X8gY",
    thumbnail: "/images/showcase/vid-thumb-2.svg",
    summary:
      "Official rotary attachment workflow demonstrating 360-degree tumbler personalization on the S400.",
  },
  {
    id: "vid-3",
    title: "X500III Pro Large-Format Acrylic Vector Cutting",
    category: "Cutting Processes",
    duration: "Process Walkthrough",
    machine: "LaserPro X500III Pro",
    youtubeId: "kF4b-RABB2Y",
    thumbnail: "/images/showcase/vid-thumb-3.svg",
    summary:
      "Demonstrates beam-expander spot consistency across full sheet beds for optical-edge signage fabrication.",
  },
  {
    id: "vid-4",
    title: "StellarMark Industrial Serialization & Contour Workflows",
    category: "Machine Demonstrations",
    duration: "Traceability Cell",
    machine: "StellarMark 3DS / I-Series",
    youtubeId: "F3z-Yl9X8gY",
    thumbnail: "/images/showcase/vid-thumb-4.svg",
    summary:
      "Shows high-contrast metal marking, barcode generation, and dynamic Z-axis tracking on curved surfaces.",
  },
];

export const successStories = [
  {
    id: "ss-1",
    title: "Automated Metal Component Traceability Integration",
    industry: "Automotive & Precision Manufacturing",
    machineUsed: "StellarMark I-Series",
    application: "Permanent UID & Barcode Marking",
    image: "/images/success-stories/automotive-line.jpg",
    description:
      "An automotive sub-assembly supplier standardized on StellarMark galvo marking cells to replace adhesive tags with permanent, oil-resistant laser barcodes directly on machined housings.",
    testimonial:
      "Transitioning to direct StellarMark laser identification eliminated label peeling in heat-treated assembly stages and simplified our MES tracking.",
    author: "Production Engineering Team — Precision Tier-1 Supplier",
  },
  {
    id: "ss-2",
    title: "Integrated Commercial Signage & Display Production",
    industry: "Commercial Graphics & Architectural Signage",
    machineUsed: "LaserPro X500III Pro + Jaguar Series + JF-240UV",
    application: "Sign & Display Fabrication",
    image: "/images/success-stories/signage-fabrication-case.svg",
    description:
      "A full-service signage fabricator combined large-format CO2 acrylic cutting, direct UV-LED graphics, and wide-format vinyl plotting to consolidate multi-vendor jobs under one roof.",
    testimonial:
      "Having unified GCC laser cutting and AAS II contour plotting shortened our architectural wayfinding turnaround while keeping cut edges clean out of the machine.",
    author: "Operations Director — Regional Sign & Display Fabricator",
  },
  {
    id: "ss-3",
    title: "On-Demand Short-Run Packaging & Label Finishing",
    industry: "Commercial Print & Packaging Converting",
    machineUsed: "GCC Digital Finishing Equipment",
    application: "Die-Less Cutting & Creasing",
    image: "/images/success-stories/packaging-converter-case.svg",
    description:
      "A specialty print converter adopted automated sheet feeding and optical registration to process multi-SKU folding cartons and kiss-cut labels without waiting for physical die plates.",
    testimonial:
      "Optical mark recognition and automated feeding allowed our operators to move from print proof to finished carton samples in a fraction of traditional setup time.",
    author: "Print Finishing Manager — Specialty Packaging Converter",
  },
];

export const whyChooseGCCPillars = [
  {
    number: "01",
    title: "Established Since 1989",
    description:
      "Over three decades of dedicated visual-tech and laser equipment engineering from our Taiwan headquarters and global branches.",
  },
  {
    number: "02",
    title: "ISO-Certified Quality Systems",
    description:
      "Quality-audited manufacturing processes (ISO 9001) delivering repeatable mechanical stability across multi-shift industrial environments.",
  },
  {
    number: "03",
    title: "Unified Workflow Ecosystem",
    description:
      "Seamless compatibility across laser engraving, cutting, marking, UV printing, contour plotting, and automated digital finishing.",
  },
  {
    number: "04",
    title: "Global Support & Distributor Network",
    description:
      "Regional hubs in Taiwan, USA, Europe, and China backed by authorized distributors, training programs, and genuine service parts.",
  },
];
