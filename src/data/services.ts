import type { ServiceItem, ServiceCategory } from "@/types";

export const servicesData: ServiceItem[] = [
  // ==========================================
  // CATEGORY A — DESIGN & BRANDING
  // ==========================================
  {
    id: "srv-graphic-design",
    slug: "graphic-design",
    title: "Graphic Design",
    category: "Design & Branding",
    iconName: "Palette",
    shortDescription: "High-impact visual communication, marketing collateral, and publication layouts engineered for modern businesses.",
    heroHeading: "Professional Graphic Design Services That Command Visual Authority",
    fullDescription:
      "CreativeZefa crafts high-impact graphic design solutions that elevate brand presence across physical and digital touchpoints. From marketing decks, lookbooks, and corporate brochures to retail display graphics and packaging systems, our designs combine creative artistry with strategic messaging to convert viewers into loyal brand advocates.",
    seoTitle: "Professional Graphic Design Services | CreativeZefa",
    seoDescription:
      "Elevate your brand with professional graphic design services from CreativeZefa. Marketing materials, digital campaigns, and print-ready collateral for global businesses.",
    features: [
      "Brand collateral and promotional asset design",
      "Editorial, lookbook, and corporate brochure layouts",
      "Digital advertising banners and multi-platform campaign visual kits",
      "Trade show, banner, and point-of-sale display graphics",
      "Strict typographic hierarchy and brand color harmony",
    ],
    benefits: [
      "Consistent, memorable brand presence across all customer channels",
      "Accelerated delivery cycles for high-volume marketing schedules",
      "Strict print and digital quality compliance to eliminate production errors",
    ],
    deliverables: ["Editable Master Files (AI/PSD/INDD)", "High-Resolution PDF/X-1a Files", "Web-Optimized Assets (PNG/JPG/SVG)"],
    industriesServed: ["Corporate Businesses", "Marketing Agencies", "E-commerce Brands", "Startups"],
    howItWorks: [
      { step: "01", title: "Briefing & Analysis", description: "We examine your target audience, campaign goals, and existing brand guidelines." },
      { step: "02", title: "Creative Layout & Drafting", description: "Our designers craft tailored visual compositions with strict grid alignment." },
      { step: "03", title: "Review & Refinement", description: "We incorporate your feedback, fine-tuning typography, colors, and balance." },
      { step: "04", title: "Production Export", description: "Master print and web-ready packages are exported and packaged for handoff." },
    ],
    relatedServices: ["logo-design", "apparel-graphic-design", "vector-artwork"],
    faqs: [
      {
        question: "Can you design according to our existing brand style guide?",
        answer: "Yes, we meticulously adhere to your brand guidelines, typography rules, color formulas, and visual standards.",
      },
      {
        question: "What file formats will I receive upon project completion?",
        answer: "You receive editable master source files (AI, PSD, or InDesign) alongside ready-to-use print PDFs and web PNGs.",
      },
      {
        question: "Do you offer rush turnaround for urgent marketing campaigns?",
        answer: "Yes, rush turnarounds (24-48 hours) are available depending on project scope.",
      },
    ],
  },
  {
    id: "srv-logo-design",
    slug: "logo-design",
    title: "Logo Design",
    category: "Design & Branding",
    iconName: "Sparkles",
    shortDescription: "Distinctive, memorable, and timeless brand identity marks built to scale across any medium.",
    heroHeading: "Custom Logo Design & Brand Identity Systems Built to Scale",
    fullDescription:
      "A great logo is more than just a graphic; it is the cornerstone of your business identity. At CreativeZefa, our logo design process begins with research and conceptual exploration, resulting in iconic, mathematically balanced emblems, wordmarks, and identity systems that retain clarity from an app icon to a skyscraper billboard.",
    seoTitle: "Custom Logo Design & Logo Recreation | CreativeZefa",
    seoDescription:
      "Distinctive custom logo design and precision logo recreation by CreativeZefa. Scalable vector brand marks engineered for physical print, embroidery, and digital screens.",
    features: [
      "Concept exploration with multiple distinct creative directions",
      "Vector grid geometry and mathematical kerning alignment",
      "Full colorway variants: primary, reverse, monochrome, and single-color",
      "Comprehensive typography pairing and logo usage guidelines",
      "Favicon, app icon, and social profile adaptations",
    ],
    benefits: [
      "Immediate brand recognition in crowded competitive markets",
      "Scales infinitely without degradation or loss of detail",
      "Full intellectual property ownership and trademark-ready vector files",
    ],
    deliverables: ["Vector Master (AI, EPS, SVG, PDF)", "Transparent PNGs (Light & Dark)", "Brand Identity Guidelines Sheet"],
    industriesServed: ["Startups", "Corporate Businesses", "Apparel Brands", "Small Businesses"],
    howItWorks: [
      { step: "01", title: "Brand Discovery", description: "We uncover your brand values, target demographic, and industry positioning." },
      { step: "02", title: "Concept Sketches", description: "We develop multiple distinct conceptual directions on vector grid systems." },
      { step: "03", title: "Vector Precision Polish", description: "Selected concept is refined with mathematical bezier curves and kerning." },
      { step: "04", title: "Identity Suite Delivery", description: "Complete lockups, color variations, and usage guides are delivered." },
    ],
    relatedServices: ["vector-artwork", "graphic-design", "apparel-graphic-design"],
    faqs: [
      {
        question: "How many logo concepts do you present?",
        answer: "Our standard logo package includes 3 distinct conceptual directions developed from exploratory research.",
      },
      {
        question: "Will the logo be ready for embroidery and apparel printing?",
        answer: "Yes, our production-first philosophy guarantees that your logo translates seamlessly onto merchandise, embroidery, and signage.",
      },
    ],
  },
  {
    id: "srv-apparel-graphic-design",
    slug: "apparel-graphic-design",
    title: "Apparel Graphic Design",
    category: "Design & Branding",
    iconName: "Shirt",
    shortDescription: "Trendsetting streetwear typography, vintage graphics, and merchandise illustrations for clothing brands.",
    heroHeading: "Custom Apparel Graphic Design & Streetwear Merchandise Art",
    fullDescription:
      "Fashion and merchandise require an innate understanding of streetwear culture, textile aesthetics, and printing methods. CreativeZefa designs high-demand apparel graphics for independent clothing lines, touring musicians, and lifestyle brands—ranging from vintage distressed aesthetics to futuristic cyber typography.",
    seoTitle: "Custom Apparel & T-Shirt Graphic Design | CreativeZefa",
    seoDescription:
      "Trendsetting apparel graphic design and custom t-shirt graphics by CreativeZefa. Streetwear artwork, rap tees, and vintage graphics optimized for DTF and screen printing.",
    features: [
      "Bespoke streetwear illustrations, vintage washes, and typography layouts",
      "Accurate garment placement guides and print scale blueprints",
      "Color-separated master artwork ready for screen print or DTF",
      "Custom neck label, hang tag, and packaging design",
      "Photorealistic apparel mockups for e-commerce and pre-order campaigns",
    ],
    benefits: [
      "Commercial-grade designs that sell out drops and pre-orders",
      "Designed specifically for garment print techniques to avoid muddy inks",
      "Turnkey production packages ready for blank distributors and printers",
    ],
    deliverables: ["Vector Production Master (AI)", "Placement Tech Pack PDF", "High-Resolution 3D Mockups"],
    industriesServed: ["Apparel Brands", "Printing Companies", "E-commerce Brands", "Startups"],
    howItWorks: [
      { step: "01", title: "Moodboard & Style Alignment", description: "We align on garment aesthetics, silhouette, and current streetwear trends." },
      { step: "02", title: "Vector Artwork Creation", description: "Master illustrations and typography are illustrated at 1:1 garment scale." },
      { step: "03", title: "Color Separation & Mockup", description: "We prepare print-ready channels and photorealistic garment mockups." },
      { step: "04", title: "Tech Pack Delivery", description: "Full vector files and print placement dimension guides are delivered." },
    ],
    relatedServices: ["dtf-printing", "screen-printing", "gang-sheet-design"],
    faqs: [
      {
        question: "Do you provide realistic mockups for my clothing store?",
        answer: "Yes, every apparel project includes high-resolution 3D garment mockups suitable for e-commerce stores and social media previews.",
      },
      {
        question: "Are your apparel graphics sized for actual garment dimensions?",
        answer: "Yes, all artwork is built at 1:1 scale (in inches or cm) with exact print-bed positioning callouts.",
      },
    ],
  },

  // ==========================================
  // CATEGORY B — VECTOR & PRODUCTION
  // ==========================================
  {
    id: "srv-vector-artwork",
    slug: "vector-artwork",
    title: "Vector Artwork",
    category: "Vector & Production",
    iconName: "PenTool",
    shortDescription: "Precision-engineered vector illustrations, intricate line art, and scalable technical graphics.",
    heroHeading: "Professional Vector Artwork Services For Precision Manufacturing",
    fullDescription:
      "Vector artwork demands mathematical accuracy, clean bezier curve geometry, and flawless anchor point optimization. CreativeZefa provides bespoke vector illustration and production-ready vector drafting for apparel decorators, commercial sign makers, product manufacturers, and digital publishers.",
    seoTitle: "Professional Vector Artwork Services | CreativeZefa",
    seoDescription:
      "High-precision professional vector artwork services by CreativeZefa. Clean bezier curves, minimal nodes, and closed paths calibrated for vinyl cutters, lasers, and presses.",
    features: [
      "Clean anchor point distribution without jagged curves",
      "Closed paths and optimized geometry for CNC and cutting plotters",
      "Layer-separated vector art organized by color and element",
      "Pantone (PMS) spot-color assignment upon request",
      "Infinite scalability without pixelation or resolution loss",
    ],
    benefits: [
      "Ready for any production equipment including vinyl cutters, lasers, and presses",
      "Minimal file weight through optimized path nodes",
      "Versatile application across apparel, packaging, and digital media",
    ],
    deliverables: ["Clean AI Master", "EPS File (CS6/CC Compatible)", "SVG & Print-Ready PDF"],
    industriesServed: ["Printing Companies", "Apparel Brands", "Embroidery Businesses", "Small Businesses"],
    howItWorks: [
      { step: "01", title: "Asset Inspection", description: "We analyze reference art, cut requirements, or physical dimensions." },
      { step: "02", title: "Bezier Path Drafting", description: "Curves are drawn with optimal anchor node distribution and closed lines." },
      { step: "03", title: "Color & Layer Organizing", description: "Elements are grouped logically by layer and assigned Pantone or CMYK codes." },
      { step: "04", title: "Equipment Test File Export", description: "Master vectors are exported in AI, EPS, SVG, and high-res PDF." },
    ],
    relatedServices: ["raster-to-vector", "print-ready-artwork", "dtf-printing"],
    faqs: [
      {
        question: "Can your vector files be used for vinyl cutting and engraving?",
        answer: "Yes, we ensure all paths are joined, closed, and optimized specifically for cutters, routers, and laser engravers.",
      },
      {
        question: "Do you support Pantone spot colors?",
        answer: "Yes, we can map your artwork to specific Pantone Solid Coated or Uncoated color codes.",
      },
    ],
  },
  {
    id: "srv-raster-to-vector",
    slug: "raster-to-vector",
    title: "Raster to Vector Conversion",
    category: "Vector & Production",
    iconName: "RefreshCw",
    shortDescription: "Manual redraw and vector conversion of low-res images, hand sketches, and legacy logos into crisp vectors.",
    heroHeading: "Manual Pixel-Perfect Raster to Vector Conversion Services",
    fullDescription:
      "Automated trace software produces sloppy paths, jagged edges, and unusable anchor points. At CreativeZefa, our vector specialists manually redraw and vectorize your low-resolution JPGs, scans, blurry photos, and sketches by hand, delivering pristine vector paths calibrated for commercial print, embroidery, and engraving.",
    seoTitle: "Raster to Vector Conversion Services | CreativeZefa",
    seoDescription:
      "Expert raster to vector conversion services with 100% manual redraw by CreativeZefa. Convert low-res images, logos, and sketches into sharp, production-ready vector files.",
    features: [
      "100% manual redraw by experienced vector artists (no automated auto-trace)",
      "Exact font matching and precision typography reconstruction",
      "Removal of JPEG compression artifacts, pixelation, and background haze",
      "Layer separation by color channel for seamless printing",
      "Color correction and contrast sharpening",
    ],
    benefits: [
      "Rescue legacy logos and low-res artwork without quality loss",
      "Production-ready files accepted by any commercial printer or decorator",
      "Fast 24-hour turnaround options available",
    ],
    deliverables: ["Vector AI & EPS", "High-Resolution Transparent PNG", "PDF Vector Proof"],
    industriesServed: ["Printing Companies", "Embroidery Businesses", "Small Businesses", "Apparel Brands"],
    howItWorks: [
      { step: "01", title: "Resolution Audit", description: "We assess the raster file, identify fonts, and determine original colors." },
      { step: "02", title: "Manual Redraw", description: "Master illustrators manually trace curves with smooth mathematical bezier nodes." },
      { step: "03", title: "Font & Detail Restoration", description: "Typography is matched or reconstructed and fine details are sharpened." },
      { step: "04", title: "Multi-Format Export", description: "Scalable vector master files are exported and quality verified." },
    ],
    relatedServices: ["print-ready-artwork", "vector-artwork", "screen-printing"],
    faqs: [
      {
        question: "Why should I choose manual redraw over automatic software tracing?",
        answer: "Auto-tracing generates thousands of jagged, unorganized nodes that ruin printing and vinyl cutting. Our manual redraw ensures smooth curves, organized layers, and minimal anchor points.",
      },
      {
        question: "Can you match fonts from blurry artwork?",
        answer: "Yes, we utilize our extensive font foundry archive and manual bezier drawing to accurately reconstruct or match typography.",
      },
    ],
  },
  {
    id: "srv-print-ready-artwork",
    slug: "print-ready-artwork",
    title: "Print-Ready Artwork",
    category: "Vector & Production",
    iconName: "Printer",
    shortDescription: "Color-separated, press-calibrated artwork configured for offset, digital, packaging, and commercial presses.",
    heroHeading: "Commercial Print-Ready Artwork & Prepress Services",
    fullDescription:
      "Avoid costly press downtime and ruined print runs. CreativeZefa prepares, preflights, and color-separates your digital artwork to exact commercial printing specifications. We configure precise bleeds, safety margins, CMYK profiles, spot colors, traps, and overprint settings.",
    seoTitle: "Professional Print-Ready Artwork Services | CreativeZefa",
    seoDescription:
      "Commercial print-ready artwork services and prepress file preparation by CreativeZefa. Accurate CMYK conversion, spot colors, traps, and bleed margins.",
    features: [
      "Accurate CMYK conversion with ICC color profile embedding",
      "Custom bleed, crop mark, and slug area configuration",
      "Trap and choke adjustments to prevent press misregistration",
      "Pantone Solid Coated spot color channel separation",
      "PDF/X-1a, PDF/X-4 compliance and font outline conversion",
    ],
    benefits: [
      "Eliminate expensive reprinting costs and misprints",
      "Instant sign-off from commercial prepress and print houses",
      "True-to-life color consistency between screen and print",
    ],
    deliverables: ["Press-Compliant PDF/X", "Separated Master AI File", "Color Proof Simulation"],
    industriesServed: ["Printing Companies", "Corporate Businesses", "Apparel Brands", "Marketing Agencies"],
    howItWorks: [
      { step: "01", title: "Preflight Inspection", description: "We check resolution, color spaces, embedded fonts, and bleed dimensions." },
      { step: "02", title: "Color Management", description: "RGB art is converted to target CMYK or Pantone spot channels with proper curves." },
      { step: "03", title: "Trapping & Bleed Setup", description: "Chokes, spreads, trim marks, and safe-zones are calibrated." },
      { step: "04", title: "PDF/X Verification", description: "Certified PDF/X files are exported and checked through digital rip simulation." },
    ],
    relatedServices: ["dtf-printing", "screen-printing", "vector-artwork"],
    faqs: [
      {
        question: "What is the difference between RGB and CMYK for print?",
        answer: "RGB is used for digital screens, while CMYK is required for physical inks. We convert RGB artwork into CMYK and spot inks to guarantee color accuracy.",
      },
      {
        question: "Do you supply print proofs?",
        answer: "Yes, we provide digital press-simulation proofs showing bleed margins, trim lines, and safety zones.",
      },
    ],
  },
  {
    id: "srv-dtf-printing",
    slug: "dtf-printing",
    title: "DTF Printing Design",
    category: "Vector & Production",
    iconName: "Layers",
    shortDescription: "Optimized direct-to-film digital graphics with precise underbase choke, halftone fades, and vibrant color.",
    heroHeading: "Specialized DTF Printing Artwork Preparation & Solutions",
    fullDescription:
      "Direct-to-Film (DTF) transfer technology requires specialized digital art preparation. CreativeZefa designs and optimizes artwork specifically for DTF printers—accounting for white ink underbase choke, transparent gradient halftoning, edge sharpening, and high-density color profiles.",
    seoTitle: "DTF Printing & Artwork Solutions | CreativeZefa",
    seoDescription:
      "Specialized DTF printing artwork solutions by CreativeZefa. Negative white underbase choke, smooth gradient halftones, and high-density 300 DPI transparent PNGs.",
    features: [
      "White underbase choke calibration to prevent white halo outlines",
      "Halftone screen conversion for smooth gradient transitions",
      "300 DPI high-density transparent PNG master generation",
      "Color boost calibration for polyester and cotton fabric absorption",
      "Clean edge smoothing for durable hot-peel and cold-peel film transfers",
    ],
    benefits: [
      "No white ink bleed or jagged transfer borders",
      "Vibrant prints with soft hand-feel on dark garments",
      "Ready to load directly into RIP software such as CADlink, AcroRIP, or Ergosoft",
    ],
    deliverables: ["Transparent 300 DPI PNG", "Vector Master with Underbase Layer", "RIP Setup Notes"],
    industriesServed: ["Printing Companies", "Apparel Brands", "Small Businesses", "Startups"],
    howItWorks: [
      { step: "01", title: "Art & Gradient Audit", description: "We analyze transparent gradients and shadow fades for film transfer viability." },
      { step: "02", title: "Underbase Choke Setup", description: "A negative choke layer is engineered so white ink never spills past color edges." },
      { step: "03", title: "Halftone Rasterization", description: "Smoke, fades, and glows are converted to printable halftone dot arrays." },
      { step: "04", title: "High-DPI Master Export", description: "Pristine 300 DPI transparent PNGs and vector files are generated." },
    ],
    relatedServices: ["gang-sheet-design", "screen-printing", "apparel-graphic-design"],
    faqs: [
      {
        question: "Why does my DTF print show a white border around the design?",
        answer: "This is caused by lack of white underbase choke. Our files include built-in negative choke so white ink never peeks past the color edges.",
      },
      {
        question: "Can you handle photorealistic designs for DTF?",
        answer: "Yes, we specialize in photographic and complex multi-color designs optimized for DTF transfers.",
      },
    ],
  },
  {
    id: "srv-screen-printing",
    slug: "screen-printing",
    title: "Screen Printing Art",
    category: "Vector & Production",
    iconName: "Grid",
    shortDescription: "Simulated process, spot color, and index color separations with registration marks for textile screen printing.",
    heroHeading: "Master Color Separation for Screen Printing & Artwork Solutions",
    fullDescription:
      "Screen printing on dark textiles demands professional color separation. CreativeZefa separates complex multi-color illustrations, photorealistic art, and spot-color designs into precise film output channels. We handle simulated process separations, index separations, manual trapping, and registration.",
    seoTitle: "Screen Printing & Artwork Solutions | CreativeZefa",
    seoDescription:
      "Master screen printing artwork solutions and color separations by CreativeZefa. Simulated process, spot colors, halftone angles, and underbase registration.",
    features: [
      "Spot color, simulated process (SimProcess), and CMYK separations",
      "Optimized halftone frequency (LPI), angle, and dot shapes",
      "Base white and highlight white channel generation",
      "Precise registration marks, color callouts, and center lines",
      "Manual butt-registration and overlap trapping",
    ],
    benefits: [
      "Drastically reduces setup and press trial times",
      "Achieve photorealistic prints with fewer screen counts",
      "Compatible with manual, semi-automatic, and automatic press setups",
    ],
    deliverables: ["Separated Film PDF Channels", "Master PSD/AI Separation File", "Press Setup Spec Sheet"],
    industriesServed: ["Printing Companies", "Apparel Brands", "Marketing Agencies"],
    howItWorks: [
      { step: "01", title: "Image Channel Breakdown", description: "We analyze tonal values and identify the minimal required ink sequence." },
      { step: "02", title: "Underbase & Highlight Extraction", description: "Underbase white and highlight flash channels are generated." },
      { step: "03", title: "LPI & Angle Halftoning", description: "Frequency (LPI) and angles are calibrated to avoid moiré patterns." },
      { step: "04", title: "Registration Marks & Film Export", description: "Individual film separation channels and print sheets are exported." },
    ],
    relatedServices: ["dtf-printing", "print-ready-artwork", "apparel-graphic-design"],
    faqs: [
      {
        question: "How many screen colors should I aim for on dark shirts?",
        answer: "We analyze your artwork to minimize screens while preserving fidelity, typically achieving stunning results in 4 to 8 colors including bases.",
      },
      {
        question: "Do you specify halftone LPI and angles?",
        answer: "Yes, our spec sheet specifies LPI, angle, and mesh count recommendations for each ink color.",
      },
    ],
  },
  {
    id: "srv-gang-sheet-design",
    slug: "gang-sheet-design",
    title: "Gang Sheet Design",
    category: "Vector & Production",
    iconName: "LayoutGrid",
    shortDescription: "High-density multi-artwork gang sheet nesting for DTF, UV DTF, and sticker roll printing.",
    heroHeading: "High-Density DTF Gang Sheet Design & Roll Nesting Services",
    fullDescription:
      "Maximize printing efficiency and eliminate wasted media on DTF and UV DTF roll printers. CreativeZefa builds mathematically nested gang sheet layouts. We organize multiple designs, chest logos, sleeve hits, and neck labels onto continuous roll widths (22-inch, 24-inch, etc.) with optimal margins and cutting guides.",
    seoTitle: "DTF Gang Sheet Design Services | CreativeZefa",
    seoDescription:
      "Maximize roll printer efficiency with DTF gang sheet design services by CreativeZefa. High-density nesting layouts, cutting guidelines, and zero media waste.",
    features: [
      "High-density nesting algorithm to fit maximum graphics per linear foot",
      "Support for standard roll widths: 22-inch, 24-inch, 13-inch, and custom sheets",
      "Accurate 0.25-inch cutting buffer lines between graphics",
      "Resolution integrity checks ensuring all elements meet 300 DPI",
      "Color profile unification across mixed graphic submissions",
    ],
    benefits: [
      "Saves up to 35% on media film and ink costs through tight nesting",
      "Ready to feed directly into large-format roll printers",
      "Eliminates cutting mistakes with clear alignment lines",
    ],
    deliverables: ["Continuous 300 DPI PNG (up to 240 inches length)", "Vector Master Layout (AI/PDF)", "Cut-Line Guide"],
    industriesServed: ["Printing Companies", "Apparel Brands", "Small Businesses"],
    howItWorks: [
      { step: "01", title: "Artwork Collection & Audit", description: "We gather all client graphics, verify resolution, and note required quantities." },
      { step: "02", title: "Roll Canvas Configuration", description: "Canvas is set to exact roll width (e.g. 22\" or 24\") and target length." },
      { step: "03", title: "High-Density Nesting", description: "Designs are nested tightly with safe cutting gaps and order labels." },
      { step: "04", title: "Master Roll Export", description: "High-resolution continuous PNG is exported ready for direct RIP printing." },
    ],
    relatedServices: ["dtf-printing", "print-ready-artwork", "apparel-graphic-design"],
    faqs: [
      {
        question: "What roll sizes can you build gang sheets for?",
        answer: "We support any roll width including 13-inch, 22-inch, 24-inch, 36-inch, or specific pre-cut sheet dimensions.",
      },
      {
        question: "How do I ensure my smaller logos do not get lost?",
        answer: "We group similar sizes and include visual label headers and cut-dividers for effortless sorting after printing.",
      },
    ],
  },

  // ==========================================
  // CATEGORY C — EMBROIDERY
  // ==========================================
  {
    id: "srv-embroidery-digitizing",
    slug: "embroidery-digitizing",
    title: "Embroidery Digitizing",
    category: "Embroidery",
    iconName: "Scissors",
    shortDescription: "Flawless stitch-path digitized files with custom pull compensation, underlays, and 3D puff mapping.",
    heroHeading: "Professional Embroidery Digitizing Services (DST, PES, EXP)",
    fullDescription:
      "Embroidery is a tactile craft where stitch density, underlay structure, and pull compensation dictate the outcome. CreativeZefa provides premium manual embroidery digitizing. Whether you need left chest logos, complex jacket backs, or 3D puff cap embroidery, our stitch files run smoothly without thread breaks or puckering.",
    seoTitle: "Professional Embroidery Digitizing | CreativeZefa",
    seoDescription:
      "Commercial embroidery digitizing services by CreativeZefa. Machine-tested stitch files (DST, PES, EXP) for caps, left chest, jacket backs, and 3D puff embroidery.",
    features: [
      "Custom underlay engineering for stable stitch foundations",
      "Precise push/pull compensation tuned to specific fabric types",
      "3D Puff foam digitizing with proper cap density and capping stitches",
      "Optimized jump stitches and trim commands to minimize production time",
      "Small-text lettering clarity down to 4mm heights",
    ],
    benefits: [
      "Zero thread breaks and reduced needle deflection on production machines",
      "Smooth, dense embroidery that holds up through industrial wash cycles",
      "Compatible with Tajima, Barudan, Brother, Melco, and Ricoma machines",
    ],
    deliverables: ["Machine File (DST, PES, EXP, or JEF)", "Visual Stitch Simulation PDF", "Thread Color & Run Sheet"],
    industriesServed: ["Embroidery Businesses", "Apparel Brands", "Corporate Businesses", "Small Businesses"],
    howItWorks: [
      { step: "01", title: "Garment & Fabric Review", description: "We examine whether the file is for caps, pique polos, fleece, or canvas." },
      { step: "02", title: "Underlay & Stitch Pathing", description: "Stitch directions, densities, and underlay foundations are manually mapped." },
      { step: "03", title: "Machine Simulation Check", description: "A virtual sew-out simulation validates stitch count, trims, and thread sequences." },
      { step: "04", title: "Format Packaging", description: "Production machine formats (DST, PES) and color run sheets are delivered." },
    ],
    relatedServices: ["embroidery-patches", "vector-artwork", "apparel-graphic-design"],
    faqs: [
      {
        question: "Which machine formats do you provide?",
        answer: "We supply industry-standard DST, PES, EXP, JEF, and Wilcom EMB master files depending on your machinery.",
      },
      {
        question: "Can you digitize small letters clearly?",
        answer: "Yes, we use specialized running stitch and micro-satin techniques to maintain crisp legibility on text down to 4-5mm.",
      },
    ],
  },
  {
    id: "srv-embroidery-patches",
    slug: "embroidery-patches",
    title: "Custom Embroidery Patches",
    category: "Embroidery",
    iconName: "Shield",
    shortDescription: "Custom patch layout and production files with merrowed borders, iron-on, velcro, or sew-on backing specs.",
    heroHeading: "Custom Embroidery Patches & Patch Design Solutions",
    fullDescription:
      "CreativeZefa designs and prepares complete digital production files for custom embroidered, woven, and PVC patches. From traditional merrowed-edge police and tactical badges to modern lifestyle patches, we configure backing specifications, twill percentages, and laser-cut borders.",
    seoTitle: "Custom Embroidery Patches & Patch Design | CreativeZefa",
    seoDescription:
      "Custom embroidery patches and factory production design by CreativeZefa. Merrowed borders, laser cutlines, PVC, woven, and velcro patch specifications.",
    features: [
      "Embroidered, woven, and PVC patch production design",
      "Merrowed border and laser-cut satin border configuration",
      "Custom shape die-lines with backing specifications (Velcro, Iron-On, Peel & Stick)",
      "Twill background color selection and embroidery percentage mapping",
      "Precise scale mockups and physical production spec blueprints",
    ],
    benefits: [
      "Ready for direct dispatch to patch manufacturing factories",
      "Accurate stitch count estimation prior to bulk production",
      "High perceived merchandise value for apparel brands",
    ],
    deliverables: ["Patch Digitized Master (DST)", "Die-Line Vector Guide", "Factory Production Spec Sheet"],
    industriesServed: ["Apparel Brands", "Corporate Businesses", "Embroidery Businesses", "Startups"],
    howItWorks: [
      { step: "01", title: "Patch Style & Border Selection", description: "We choose merrowed, heat-cut, or woven borders and backing types." },
      { step: "02", title: "Die-Line & Coverage Layout", description: "Outer cut paths and twill coverage percentages (50%, 75%, 100%) are mapped." },
      { step: "03", title: "Patch Digitizing", description: "Stitch paths are programmed for dense, rigid patch requirements." },
      { step: "04", title: "Factory Spec Package", description: "Machine files, thread codes, and die-line guides are delivered." },
    ],
    relatedServices: ["embroidery-digitizing", "apparel-graphic-design", "vector-artwork"],
    faqs: [
      {
        question: "What is the difference between 50%, 75%, and 100% embroidery coverage?",
        answer: "Coverage refers to how much of the twill fabric background is covered by embroidery thread. 100% coverage provides full thread texture, while partial coverage highlights twill texture.",
      },
      {
        question: "Do you supply the vector cut-lines for laser cutting?",
        answer: "Yes, our files include dedicated vector contour cut-lines for automated laser-cutting tables.",
      },
    ],
  },

  // ==========================================
  // CATEGORY D — DIGITAL & MARKETING
  // ==========================================
  {
    id: "srv-web-development",
    slug: "web-development",
    title: "Web Development",
    category: "Digital & Marketing",
    iconName: "Code",
    shortDescription: "High-performance, modern web applications and agency websites built with Next.js, React, and TypeScript.",
    heroHeading: "Professional Website Development & Engineering Services",
    fullDescription:
      "In a digital-first economy, your website must be lightning fast, responsive, and conversion-optimized. CreativeZefa engineers custom web applications using modern technologies including Next.js, React, TypeScript, and Tailwind CSS. We focus on Core Web Vitals, accessible UI components, and scalable architecture.",
    seoTitle: "Professional Website Development | CreativeZefa",
    seoDescription:
      "High-performance website development services by CreativeZefa. Custom Next.js, React, and TypeScript web applications engineered for speed, SEO, and conversions.",
    features: [
      "Server-side rendering (SSR) and static site generation (SSG) with Next.js App Router",
      "Fully responsive, mobile-first layouts with zero horizontal scroll",
      "Strict TypeScript type safety and maintainable component architecture",
      "Accessible (a11y) semantic HTML and keyboard navigation",
      "Core Web Vitals optimization for 95+ Google PageSpeed performance scores",
    ],
    benefits: [
      "Exceptional loading speeds that boost organic SEO rankings and conversions",
      "Clean, scalable codebase that grows effortlessly with your business",
      "Bulletproof security without vulnerable legacy plugins",
    ],
    deliverables: ["Production-Ready Source Code", "Deployment Pipeline Setup", "Technical Documentation"],
    industriesServed: ["Startups", "E-commerce Brands", "Corporate Businesses", "Marketing Agencies"],
    howItWorks: [
      { step: "01", title: "Architecture & User Journey", description: "We outline data models, wireframe key page flows, and select tech stacks." },
      { step: "02", title: "UI Engineering", description: "Pixel-perfect, accessible React components are developed in TypeScript." },
      { step: "03", title: "Testing & Core Web Vitals", description: "Rigorously tested across mobile/desktop viewports for 95+ performance." },
      { step: "04", title: "Deployment & CI/CD", description: "Application is deployed to modern cloud hosting with automated builds." },
    ],
    relatedServices: ["shopify-development", "wordpress-development", "graphic-design"],
    faqs: [
      {
        question: "Do you use templates or build custom code?",
        answer: "We build bespoke custom web solutions from scratch using modern frameworks, avoiding bloated pre-made themes.",
      },
      {
        question: "Is the website optimized for mobile phones and tablets?",
        answer: "Yes, every layout is engineered mobile-first and tested rigorously across standard device viewports.",
      },
    ],
  },
  {
    id: "srv-shopify-development",
    slug: "shopify-development",
    title: "Shopify Development",
    category: "Digital & Marketing",
    iconName: "ShoppingBag",
    shortDescription: "Bespoke Shopify storefronts, custom theme architecture, and high-converting e-commerce experiences.",
    heroHeading: "Custom Shopify Website Development & Architecture",
    fullDescription:
      "Scale your direct-to-consumer or B2B brand with a high-converting Shopify store. CreativeZefa crafts custom Liquid themes, bespoke product page builders, and seamless checkout integrations that elevate your brand image and maximize average order value.",
    seoTitle: "Shopify Website Development Services | CreativeZefa",
    seoDescription:
      "Scale your online sales with custom Shopify website development from CreativeZefa. Bespoke Liquid themes, fast checkout flows, and mobile e-commerce optimization.",
    features: [
      "Bespoke Shopify theme engineering (Liquid / Online Store 2.0)",
      "High-converting product detail pages (PDP) with custom options",
      "Cart drawer upsells, bundle builders, and threshold free-shipping meters",
      "App integration and speed optimization to eliminate code bloat",
      "Seamless payment gateway, inventory, and fulfillment sync",
    ],
    benefits: [
      "Accelerated checkout velocity and reduced cart abandonment",
      "Full client control through the native Shopify Theme Editor",
      "Mobile-optimized shopping flows designed for peak conversions",
    ],
    deliverables: ["Custom Shopify Theme", "Store Launch Configuration", "Admin Training Video & Guide"],
    industriesServed: ["E-commerce Brands", "Apparel Brands", "Startups", "Small Businesses"],
    howItWorks: [
      { step: "01", title: "Store Flow Mapping", description: "We analyze product catalogs, merchandising strategies, and checkout funnels." },
      { step: "02", title: "Theme Customization", description: "Liquid sections and interactive cart drawers are developed cleanly." },
      { step: "03", title: "App Optimization", description: "We configure essential e-commerce apps while removing script bottlenecks." },
      { step: "04", title: "Go-Live & Payment Test", description: "End-to-end checkout and payment processing tests are conducted before launch." },
    ],
    relatedServices: ["web-development", "wordpress-development", "apparel-graphic-design"],
    faqs: [
      {
        question: "Can I manage product inventory and content myself?",
        answer: "Yes, all our custom themes are built natively on Shopify OS 2.0, allowing you to edit sections, text, and imagery with zero coding.",
      },
      {
        question: "Can you migrate my existing store from WooCommerce or Magento to Shopify?",
        answer: "Yes, we handle complete data migration including customer records, products, order histories, and SEO redirects.",
      },
    ],
  },
  {
    id: "srv-wordpress-development",
    slug: "wordpress-development",
    title: "WordPress Development",
    category: "Digital & Marketing",
    iconName: "Globe",
    shortDescription: "Custom WordPress and WooCommerce builds with Gutenberg blocks, clean code, and zero page-builder bloat.",
    heroHeading: "WordPress Website Design & Development (Lightweight Gutenberg)",
    fullDescription:
      "Ditch sluggish, bloated page-builders. CreativeZefa develops lightweight, secure, and custom-coded WordPress solutions. We leverage modern Gutenberg block editors, custom post types, and WooCommerce infrastructure to give marketing teams complete publishing power without compromising speed.",
    seoTitle: "WordPress Website Design & Development | CreativeZefa",
    seoDescription:
      "Lightweight custom WordPress website design and development by CreativeZefa. Custom Gutenberg blocks, WooCommerce integration, and zero page-builder bloat.",
    features: [
      "Custom Gutenberg block development tailored to your brand",
      "Lightweight custom theme development without Elementor/Divi bloat",
      "WooCommerce setup with custom checkout flows and payment gateways",
      "Enterprise security hardening, SSL, and automated backup routines",
      "Advanced Custom Fields (ACF Pro) structural modeling",
    ],
    benefits: [
      "Fast page load times with clean semantic PHP and CSS",
      "Intuitive publishing interface for marketing teams",
      "High enterprise security posture and minimal plugin dependencies",
    ],
    deliverables: ["Custom WordPress Theme", "ACF Pro Configuration", "Hosting Setup & Deployment"],
    industriesServed: ["Corporate Businesses", "Small Businesses", "Marketing Agencies", "E-commerce Brands"],
    howItWorks: [
      { step: "01", title: "Content Architecture", description: "We plan custom post types, fields, and editor block requirements." },
      { step: "02", title: "Custom Block Coding", description: "Gutenberg editor blocks are built without external page-builder plugins." },
      { step: "03", title: "Security & Speed Audit", description: "Database queries, caching, and security headers are hardened." },
      { step: "04", title: "Content Migration & Launch", description: "Existing articles, media, and SEO redirects are deployed seamlessly." },
    ],
    relatedServices: ["web-development", "shopify-development", "graphic-design"],
    faqs: [
      {
        question: "Why do you recommend custom Gutenberg over Elementor?",
        answer: "Native Gutenberg blocks generate 70% less HTML and script bloat, resulting in superior Google PageSpeed scores and lower maintenance overhead.",
      },
      {
        question: "Do you offer post-launch maintenance?",
        answer: "Yes, we offer ongoing maintenance, security updates, and performance monitoring packages.",
      },
    ],
  },
  {
    id: "srv-ai-cinematic-videos",
    slug: "ai-cinematic-videos",
    title: "AI Cinematic Videos",
    category: "Digital & Marketing",
    iconName: "Video",
    shortDescription: "Cutting-edge generative AI storytelling, photorealistic commercial scenes, and cinematic video clips.",
    heroHeading: "Next-Generation AI Cinematic Video Production & Visuals",
    fullDescription:
      "Harness the forefront of generative artificial intelligence for breathtaking cinematic visual content. CreativeZefa combines cutting-edge AI video models with professional color grading, sound design, and art direction to produce surreal, photorealistic commercials, product trailers, and conceptual brand films.",
    seoTitle: "AI Cinematic Video Production | CreativeZefa",
    seoDescription:
      "Next-generation AI cinematic video production by CreativeZefa. High-end visual storytelling, photorealistic commercial concepts, and 4K color grading.",
    features: [
      "Curated generative AI video generation with consistent style prompting",
      "High-resolution 4K upscaling and motion interpolation",
      "Professional cinematic color grading and atmospheric lighting",
      "Custom sound effects (SFX), foley, and cinematic score integration",
      "Ideal for conceptual brand teasers, social ads, and product reveals",
    ],
    benefits: [
      "Produce Hollywood-level visuals at a fraction of traditional film production costs",
      "Rapid concept-to-final-render turnaround for campaign launches",
      "Limitless creative scenarios without physical location constraints",
    ],
    deliverables: ["4K Master MP4 Video", "Vertical & Horizontal Aspect Formats (16:9, 9:16)", "Audio Stems"],
    industriesServed: ["Apparel Brands", "Startups", "Marketing Agencies", "E-commerce Brands"],
    howItWorks: [
      { step: "01", title: "Creative Concept & Treatment", description: "We write scene treatments, visual prompts, and shot lists." },
      { step: "02", title: "Generative Generation", description: "Frames are generated with consistent characters, lighting, and textures." },
      { step: "03", title: "Post-Production Polish", description: "Color grading, 4K upscaling, and sound design are applied in DaVinci." },
      { step: "04", title: "Final Render Delivery", description: "Social (9:16) and commercial (16:9) master exports are delivered." },
    ],
    relatedServices: ["animation-motion-graphics", "social-media-management", "graphic-design"],
    faqs: [
      {
        question: "What makes AI video suitable for commercial brands?",
        answer: "AI video enables imaginative, surreal, and high-budget visual scenarios that would otherwise require massive film crews and sets.",
      },
      {
        question: "Can you match our brand color palette?",
        answer: "Yes, we apply professional post-production color grading in DaVinci Resolve to align AI clips with your brand aesthetic.",
      },
    ],
  },
  {
    id: "srv-animation-motion-graphics",
    slug: "animation-motion-graphics",
    title: "Animation & Motion Graphics",
    category: "Digital & Marketing",
    iconName: "Film",
    shortDescription: "Captivating 2D/3D motion graphics, logo reveals, explainer videos, and social video creative.",
    heroHeading: "Commercial Motion Graphics & Animation Services",
    fullDescription:
      "Bring your brand to life through captivating motion. CreativeZefa conceptualizes, storyboards, and animates 2D and 3D motion graphics that distill complex ideas into engaging visual narratives. From sleek logo stingers to full-length product explainers, motion graphics capture attention and drive engagement.",
    seoTitle: "Motion Graphics & Animation Services | CreativeZefa",
    seoDescription:
      "Dynamic motion graphics and animation services by CreativeZefa. Animated explainer videos, 3D product animation, and logo stings for marketing campaigns.",
    features: [
      "2D character and vector kinetic typography animation",
      "3D product modeling, texturing, and dynamic camera choreography",
      "Animated logo reveals and YouTube/podcast intro bumpers",
      "Full explainer video production from script and storyboard to voiceover",
      "Lottie / JSON web animations for lightweight interactive UI",
    ],
    benefits: [
      "Higher viewer retention rates on landing pages and social media",
      "Simplified explanation of complex products or services",
      "Versatile assets for digital ads, presentations, and trade shows",
    ],
    deliverables: ["ProRes / MP4 Masters", "Lottie JSON for Web", "Social Cutdowns (Reels/Shorts)"],
    industriesServed: ["Corporate Businesses", "Startups", "Marketing Agencies", "E-commerce Brands"],
    howItWorks: [
      { step: "01", title: "Storyboard & Script", description: "We develop the narrative, visual frames, and timing pacing." },
      { step: "02", title: "Illustration & Rigging", description: "Vector assets are created and rigged for fluid animation." },
      { step: "03", title: "Keyframing & Physics", description: "Motion curves, easing, camera movements, and SFX are synchronized." },
      { step: "04", title: "Master Export & Lottie", description: "High-bitrate video renders and web Lottie JSON files are supplied." },
    ],
    relatedServices: ["ai-cinematic-videos", "graphic-design", "social-media-management"],
    faqs: [
      {
        question: "Do you write the script and provide voiceovers for explainer videos?",
        answer: "Yes, we handle complete end-to-end production including scriptwriting, storyboarding, professional voiceover casting, and sound design.",
      },
      {
        question: "Can you provide animations for our website?",
        answer: "Yes, we export lightweight Lottie JSON animations that render cleanly in web browsers via code.",
      },
    ],
  },
  {
    id: "srv-social-media-management",
    slug: "social-media-management",
    title: "Social Media Management",
    category: "Digital & Marketing",
    iconName: "Share2",
    shortDescription: "Strategic content calendars, cohesive visual feed curation, and audience growth assets for digital platforms.",
    heroHeading: "Strategic Social Media Management & Creative Production",
    fullDescription:
      "Building a commanding brand presence requires consistent, premium visual storytelling. CreativeZefa blends data-driven content strategy with studio-grade design and motion assets. We curate your visual feeds, produce viral-ready video reels, and manage posting schedules to build an engaged global community.",
    seoTitle: "Social Media Management Services | CreativeZefa",
    seoDescription:
      "Creative social media management services by CreativeZefa. Strategic visual content calendars, aesthetic feed curation, and video reels for growing brands.",
    features: [
      "Monthly visual content calendar and strategic campaign planning",
      "Custom graphic carousels, infographics, and typography posts",
      "Short-form video editing for Instagram Reels, TikTok, and YouTube Shorts",
      "Grid curation and aesthetic feed harmonization",
      "Performance reporting, analytics breakdown, and audience growth insights",
    ],
    benefits: [
      "Consistent, professional social presence without internal bandwidth strain",
      "Stronger brand affinity and organic follower conversion",
      "High-engagement creative assets tailored to each platform's algorithms",
    ],
    deliverables: ["Monthly Content Calendar", "Ready-to-Post Asset Kit", "Analytics & Growth Report"],
    industriesServed: ["Apparel Brands", "E-commerce Brands", "Small Businesses", "Startups"],
    howItWorks: [
      { step: "01", title: "Channel Audit & Strategy", description: "We analyze current reach, target demographics, and competitor benchmarks." },
      { step: "02", title: "Monthly Content Calendar", description: "Content pillars, graphic templates, and posting cadence are planned." },
      { step: "03", title: "Asset Production", description: "Studio graphics, animated reels, and carousels are designed and batched." },
      { step: "04", title: "Publishing & Review", description: "Posts go live according to schedule followed by monthly analytics review." },
    ],
    relatedServices: ["graphic-design", "ai-cinematic-videos", "animation-motion-graphics"],
    faqs: [
      {
        question: "Which platforms do you manage?",
        answer: "We manage Instagram, TikTok, LinkedIn, YouTube, Facebook, and X (Twitter).",
      },
      {
        question: "Do we have to approve posts before they go live?",
        answer: "Yes, you have full preview and approval access to the monthly content schedule before anything is published.",
      },
    ],
  },
];

export function getAllServices(): ServiceItem[] {
  return servicesData;
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): ServiceItem[] {
  return servicesData.filter((service) => service.category === category);
}

export function getAllServiceSlugs(): string[] {
  return servicesData.map((service) => service.slug);
}
