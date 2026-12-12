export const CATEGORIES = [
  { id: "all", label: "All Builds" },
  { id: "ai", label: "AI & EdTech" },
  { id: "food", label: "Food & QR Ordering" },
  { id: "booking", label: "Rentals & Booking" },
  { id: "realestate", label: "Real Estate" },
  { id: "contrib", label: "Contributed" },
];

export const PROJECTS = [
  {
    id: "cograde",
    title: "CoGrade",
    subtitle: "AI-Assisted Answer Sheet Grading Platform",
    category: "ai",
    categoryLabel: "AI & EdTech",
    role: "Contributor",
    featured: false,
    hasAdmin: false,
    updatedAt: "Nov 18, 2026",
    repoName: "cograde",
    repoUrl: "https://github.com/espranav10/cograde",
    visibility: "private",
    liveUrl: "https://cograde-one.vercel.app",
    host: "Vercel",
    siteSlug: "cograde-one",
    accent: "emerald",
    previewType: "grading",
    image: "./assets/previews/cograde.png",
    imageAlt: "Screenshot of CoGrade AI-assisted answer sheet grading platform",
    ctaText: "Try Grading App ↗",
    cardHook: "Upload exam papers and answer scripts for AI rubric generation and confidence-scored batch grading.",
    summary:
      "Contributed to an AI-assisted grading platform that ingests exam question papers and student answer sheets, detects roll numbers, generates approval-gated rubrics, and runs batch concept grading with confidence scores.",
    caseStudy: {
      problem:
        "Grading large batches of handwritten or scanned exam scripts is slow and inconsistent, and teachers cannot blindly trust black-box AI scores without rubric oversight.",
      solution:
        "Built approval-gated rubric generation, automated PDF ingestion and roll-number detection, and confidence-scored batch concept grading backed by FastAPI and PostgreSQL (Neon Lakebase).",
      impact:
        "Keeps instructors in full control of marking criteria while flagging low-confidence answers for quick human review instead of manual script-by-script scoring.",
    },
    whatIBuilt: [
      "Contributed to the FastAPI + PostgreSQL (Neon Lakebase) backend with Alembic migrations, JWT auth, and pytest coverage.",
      "Worked on question-paper PDF ingestion, roll-number detection, and structured rubric workflows.",
      "Contributed to the Next.js / React / TypeScript frontend supporting rubric review/approval and confidence-scored batch grading.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Neon Lakebase", "Next.js", "React", "TypeScript", "Alembic", "JWT", "pytest"],
    statusNote: "Live on Vercel · Contributor",
  },
  {
    id: "momo-buggy-qr",
    title: "Momo Buggy — QR Table Ordering",
    subtitle: "Interactive Dine-In Ordering & Kitchen Admin",
    category: "food",
    categoryLabel: "Food & QR Ordering",
    featured: true,
    hasAdmin: true,
    updatedAt: "Dec 7, 2026",
    repoName: "Interactive-Restaurant-Website-QR-TableOrdering",
    repoUrl: "https://github.com/espranav10/Interactive-Restaurant-Website-QR-TableOrdering",
    visibility: "private",
    liveUrl: "https://interactive-restaurant-qr-ordering.netlify.app/",
    adminUrl: "https://interactive-restaurant-qr-ordering.netlify.app/admin",
    host: "Netlify",
    siteSlug: "interactive-restaurant-qr-ordering",
    accent: "amber",
    previewType: "qr-menu",
    image: "./assets/previews/momo-buggy-qr.png",
    imageAlt: "Screenshot of Momo Buggy interactive restaurant QR table ordering website",
    ctaText: "Try QR Menu ↗",
    cardHook: "Scan-to-order dine-in menu with animated dish cards, allergen filters, and a live /admin kitchen board.",
    summary:
      "Next.js 16 restaurant platform built for Momo Buggy Chelakkara featuring table-specific QR ordering, animated dish showcase, allergen filters, and an /admin kitchen panel.",
    caseStudy: {
      problem:
        "Peak-hour dine-in rushes create order bottlenecks, verbal miscommunication on spice/allergen preferences, and slow menu updates on printed cards.",
      solution:
        "Shipped a Next.js 16 + Supabase QR table-ordering experience with table-aware codes, allergen filters, Zod-validated order payloads, and a real-time /admin kitchen panel.",
      impact:
        "Enables diners to browse and order directly from their table phone while kitchen staff manage incoming tickets and menu availability in one browser view.",
    },
    whatIBuilt: [
      "Customized a Next.js 16 + Supabase restaurant system with dine-in QR code table ordering (qrcode) and live menu categories.",
      "Designed animated dish showcases using GSAP and Motion alongside shadcn/ui and Tailwind CSS v4.",
      "Included schema-validated workflows with Zod, PLpgSQL database policies, Vitest unit tests, and an /admin dashboard.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PLpgSQL", "Tailwind CSS v4", "shadcn/ui", "GSAP", "Motion", "Zod", "qrcode", "Vitest"],
    statusNote: "Live on Netlify",
  },
  {
    id: "pranavs-rent-a-car",
    title: "Pranav's Rent A Car (Aura Drive)",
    subtitle: "Self-Drive & Chauffeur Fleet Platform",
    category: "booking",
    categoryLabel: "Rentals & Booking",
    featured: false,
    hasAdmin: false,
    updatedAt: "Nov 21, 2026",
    repoName: "rent-a-car",
    repoUrl: "https://github.com/espranav10/rent-a-car",
    visibility: "private",
    liveUrl: "https://pranavsrentacar.netlify.app/",
    host: "Netlify",
    siteSlug: "pranavsrentacar",
    accent: "cyan",
    previewType: "fleet",
    image: "./assets/previews/pranavs-rent-a-car.png",
    imageAlt: "Screenshot of Pranav's Rent A Car self-drive and chauffeur fleet platform",
    ctaText: "Browse Fleet ↗",
    cardHook: "Live self-drive and chauffeur car fleet for Guruvayur, Thrissur & Kochi airport with WhatsApp booking.",
    summary:
      "Production rental fleet web app serving Guruvayur, Thrissur, and COK/CCJ airport handovers with Supabase-backed vehicle listings and instant WhatsApp booking.",
    caseStudy: {
      problem:
        "Local car rental operators rely on fragmented WhatsApp chats and outdated PDFs, forcing travelers to wait for manual price and availability confirmations.",
      solution:
        "Built a fast React 19 + Supabase fleet showcase tailored to Guruvayur, Thrissur, and COK/CCJ airport handovers with structured SQL seed pipelines and pre-filled WhatsApp reservation links.",
      impact:
        "Turns casual website visitors into ready-to-confirm WhatsApp booking inquiries complete with selected vehicle and pickup details.",
    },
    whatIBuilt: [
      "Built a multi-location self-drive and chauffeur vehicle showcase tailored for Kerala and airport handovers.",
      "Authored Supabase SQL schema and seed scripts (supabase_setup.sql, supabase_seed_fleet.sql) for live fleet availability.",
      "Integrated Express server utilities, @google/genai tooling, Motion transitions, and direct WhatsApp reservation links.",
    ],
    stack: ["React 19", "Vite 8", "TypeScript", "Tailwind CSS v4", "Supabase", "Express", "@google/genai", "Motion", "WhatsApp Booking Flows"],
    statusNote: "Live on Netlify",
  },
  {
    id: "car-menu",
    title: "Car Menu (+Admin Dashboard)",
    subtitle: "Vehicle Catalog, Trip Estimator & Admin",
    category: "booking",
    categoryLabel: "Rentals & Booking",
    featured: true,
    hasAdmin: true,
    updatedAt: "Nov 21, 2026",
    repoName: "Car-Menu",
    repoUrl: "https://github.com/espranav10/Car-Menu",
    visibility: "private",
    liveUrl: "https://pranavs-car-menu.netlify.app/",
    adminUrl: "https://pranavs-car-menu.netlify.app/#admin",
    host: "Netlify",
    siteSlug: "pranavs-car-menu",
    accent: "cyan",
    previewType: "estimator",
    image: "./assets/previews/car-menu.png",
    imageAlt: "Screenshot of Aura Drive car fleet menu and trip cost estimator",
    ctaText: "Open Car Menu ↗",
    cardHook: "Filter vehicles by fuel and transmission, estimate trip costs, and manage fleet pricing in #admin.",
    summary:
      "Interactive vehicle selection menu with transmission, fuel, and category filtering, trip cost estimation, WhatsApp booking handoff, and an admin dashboard for managing fleet listings.",
    caseStudy: {
      problem:
        "Customers comparing automatic vs. manual cars or multi-day trip budgets struggle with static rate cards, while operators need a simple way to update daily pricing without touching code.",
      solution:
        "Created a filterable vehicle catalog with an instant trip cost estimator, WhatsApp handoff, and a live #admin panel connected directly to Supabase fleet tables.",
      impact:
        "Gives renters transparent upfront trip estimates before messaging and lets fleet owners toggle availability or pricing in seconds.",
    },
    whatIBuilt: [
      "Created multi-criteria fleet filtering (transmission, fuel type, vehicle category) and a trip cost estimator.",
      "Built an admin dashboard to manage vehicles, pricing, and availability in Supabase.",
      "Connected React 19 frontend to Supabase fleet tables with Motion animations and WhatsApp reservation links.",
    ],
    stack: ["React 19", "Vite 8", "TypeScript", "Tailwind CSS v4", "Supabase", "@google/genai", "Express", "Motion", "WhatsApp Booking Flows"],
    statusNote: "Live on Netlify",
  },
  {
    id: "wellness-whatsapp-booking",
    title: "Massage & Wellness Studio (Thrissur)",
    subtitle: "Treatment Menu & WhatsApp Booking Engine",
    category: "booking",
    categoryLabel: "Rentals & Booking",
    featured: true,
    hasAdmin: true,
    updatedAt: "Nov 21, 2026",
    repoName: "Massage-Wellness-Studio--whatsapp-booking",
    repoUrl: "https://github.com/espranav10/Massage-Wellness-Studio--whatsapp-booking",
    visibility: "private",
    liveUrl: "https://massage-wellness-studio-whatsapbook.netlify.app/",
    host: "Netlify",
    siteSlug: "massage-wellness-studio-whatsapbook",
    accent: "sage",
    previewType: "wellness",
    image: "./assets/previews/wellness-whatsapp-booking.png",
    imageAlt: "Screenshot of Massage & Wellness Studio Thrissur treatment menu and WhatsApp booking page",
    ctaText: "Try Booking Flow ↗",
    cardHook: "Localized Thrissur treatment catalog and one-tap WhatsApp/phone appointment booking engine.",
    summary:
      "Localized massage and wellness studio platform in Thrissur featuring treatment menus, studio ritual sections, FAQ, WhatsApp/phone booking flow, and an /admin/ owner dashboard.",
    caseStudy: {
      problem:
        "Local wellness studios lose mobile bookings when clients have to create accounts or fill long web forms instead of booking the way they already communicate.",
      solution:
        "Adapted @profitstudio/booking-engine with a Supabase/PLpgSQL backend, localized Thrissur treatment menus, one-tap WhatsApp/phone booking handoff, and a protected /admin/ dashboard.",
      impact:
        "Removes booking friction for mobile clients while giving studio owners structured control over treatments, durations, and pricing.",
    },
    whatIBuilt: [
      "Adapted the @profitstudio/booking-engine starter with PLpgSQL/Supabase schema and localized Thrissur studio content.",
      "Built direct WhatsApp/phone appointment flows alongside a protected /admin/ staff dashboard.",
    ],
    stack: ["TypeScript", "Vite", "PLpgSQL", "Supabase", "@profitstudio/booking-engine", "WhatsApp Booking Flows"],
    statusNote: "Live on Netlify",
  },
  {
    id: "lemarin",
    title: "LeMarin — Pet Grooming Studio",
    subtitle: "Appointment Scheduling Web App",
    category: "booking",
    categoryLabel: "Rentals & Booking",
    featured: false,
    hasAdmin: false,
    updatedAt: "Aug 24, 2026",
    repoName: "lemarin",
    repoUrl: "https://github.com/espranav10/lemarin",
    visibility: "private",
    liveUrl: "https://lemarin.netlify.app/",
    host: "Netlify",
    siteSlug: "lemarin",
    accent: "indigo",
    previewType: "calendar",
    image: "./assets/previews/lemarin.png",
    imageAlt: "Screenshot of LeMarin pet grooming studio appointment scheduling web app",
    ctaText: "Try Pet Booking ↗",
    cardHook: "Date-aware pet grooming appointment scheduler built with React Router, date-fns, and Supabase.",
    summary:
      "Appointment scheduling and service booking web app for a pet grooming studio using date-fns scheduling utilities and Supabase persistence.",
    caseStudy: {
      problem:
        "Pet grooming appointments vary by coat/service duration and calendar availability, making phone-only scheduling prone to double-bookings.",
      solution:
        "Built a responsive multi-step service and calendar slot scheduler powered by React Router v8, date-fns slot logic, Express helpers, and Supabase persistence.",
      impact:
        "Streamlines grooming bookings into a clear self-service flow with accurate date validation and instant service selection.",
    },
    whatIBuilt: [
      "Built date-aware appointment booking flows using date-fns, React Router v8, and Motion.",
      "Integrated Supabase storage and Express server support for service slot management.",
    ],
    stack: ["React 19", "Vite 6", "React Router v8", "TypeScript", "Tailwind CSS v4", "Supabase", "Express", "date-fns", "Motion"],
    statusNote: "Live on Netlify",
  },
  {
    id: "thanal",
    title: "Thanal (KAADU)",
    subtitle: "A Field Guide to Kerala's Plants & Butterflies",
    category: "contrib",
    categoryLabel: "Contributed",
    role: "Contributor",
    featured: true,
    hasAdmin: false,
    updatedAt: "Oct 5, 2026",
    repoName: "ft-sinaney/thanal",
    repoUrl: "https://github.com/ft-sinaney/thanal",
    visibility: "public",
    liveUrl: "https://thanal.netlify.app/",
    host: "Netlify",
    siteSlug: "thanal",
    accent: "emerald",
    previewType: "field-guide",
    image: "./assets/previews/thanal.png",
    imageAlt: "Screenshot of Thanal KAADU interactive field guide to Kerala's plants and butterflies",
    ctaText: "Explore Field Guide ↗",
    cardHook: "Interactive guide to 69 Kerala plants and 3 butterflies with in-browser QR scanning and 200 animation frames.",
    summary:
      "Contributed to an interactive digital biodiversity guide (KAADU) for Kerala's flora and butterflies, cataloguing 69 plant species and 3 butterfly species with QR code scanning and a 200-frame tree-growth animation.",
    caseStudy: {
      problem:
        "Nature trail visitors and students need instant species identification on mobile phones without installing a native app or relying on heavy frameworks on patchy networks.",
      solution:
        "Contributed to a zero-build HTML5 + vanilla JavaScript field guide featuring in-browser jsQR camera scanning, structured botanical records, and a 200-frame canvas tree-growth animation.",
      impact:
        "Makes 69 Kerala plant species and 3 butterfly species immediately accessible via trailside QR scans in any mobile browser—open-sourced on GitHub.",
    },
    whatIBuilt: [
      "Contributed to the zero-build HTML5 + vanilla JavaScript interactive field guide architecture (index.html, js/app.js, js/data.js).",
      "Supports in-browser QR code species scanning via jsQR (js/jsqr.js) for quick plant and butterfly identification.",
      "Includes 200 tree-growth animation frames, responsive leaf backgrounds, and structured local/scientific species records (photo-checklist.csv).",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "jsQR", "Canvas / Frames"],
    statusNote: "Live on Netlify · Public GitHub Repo",
  },
  {
    id: "real-estate-listing",
    title: "Real Estate Listings",
    subtitle: "Properties for Sale & Rent",
    category: "realestate",
    categoryLabel: "Real Estate",
    featured: false,
    hasAdmin: true,
    updatedAt: "Dec 12, 2026",
    repoName: "real-estate-listing",
    repoUrl: "https://github.com/espranav10/real-estate-listing",
    visibility: "private",
    liveUrl: "https://real-estate-listing-pranav.netlify.app/",
    adminUrl: "https://real-estate-listing-pranav.netlify.app/admin",
    host: "Netlify",
    siteSlug: "real-estate-listing-pranav",
    accent: "emerald",
    previewType: "realestate",
    image: "./assets/previews/real-estate-listing.png",
    imageAlt: "Screenshot of Real Estate Listings web app showing live property cards and search filters",
    ctaText: "Browse Listings ↗",
    cardHook: "Searchable For Sale & For Rent property catalog with price/bedroom filters and a Staff Sign In (/admin) portal.",
    summary:
      "Real estate catalog for browsing residential, commercial, villa, and land listings for sale or rent with multi-criteria filtering, property detail pages, and a Staff Sign In (/admin) portal.",
    caseStudy: {
      problem:
        "Independent real estate agencies need a clean, searchable property catalog that handles both rentals and sales while allowing agents to publish new listings without developer intervention.",
      solution:
        "Engineered a React 19 + Vite 8 + Supabase property platform with multi-facet filters (type, city, budget, bedrooms, sort), full detail pages, and a protected /admin Staff Sign In portal.",
      impact:
        "Helps buyers and renters narrow down matching properties in seconds while giving agency staff a self-contained inventory portal.",
    },
    whatIBuilt: [
      "Built a React 19 + Vite 8 + Tailwind CSS v4 property browser supporting For Sale and For Rent catalogs.",
      "Implemented filtering by property type (House, Apartment, Villa, Commercial, Land), city, price range, bedroom count, and sort order.",
      "Connected Supabase persistence, Express endpoints, Motion transitions, and @google/genai tooling with a Staff Sign In portal.",
    ],
    stack: ["React 19", "Vite 8", "TypeScript", "Tailwind CSS v4", "Supabase", "@google/genai", "Express", "Motion"],
    statusNote: "Live on Netlify",
  },
];

export const SERVICES = [
  {
    number: "01",
    title: "Full-Stack Web Products",
    description:
      "End-to-end TypeScript, React, Next.js, and Supabase/PostgreSQL applications with clean schemas, responsive UI, and fast edge deployment.",
    deliverables: "Custom dashboards · Auth & roles · Production deployment",
  },
  {
    number: "02",
    title: "QR Ordering & Local Booking Engines",
    description:
      "Conversion-focused web platforms for restaurants, rental fleets, wellness studios, and real estate teams—complete with WhatsApp handoffs and owner admin panels.",
    deliverables: "QR menus · Trip & service estimators · /admin portals",
  },
  {
    number: "03",
    title: "AI Workflows & Product Prototypes",
    description:
      "Practical AI-assisted pipelines using @google/genai and Python/FastAPI for document ingestion, structured rubric review, and smart customer tooling.",
    deliverables: "Gemini API integrations · Human-in-the-loop review · Rapid MVPs",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01. Scope & Architecture",
    detail:
      "Align on real user workflows, data schema, and deployment goals before writing a single component—keeping scope lean and measurable.",
  },
  {
    step: "02. Build & Iterate Live",
    detail:
      "Ship working preview URLs on Netlify or Vercel early so you can test flows on real phones and give feedback while features are being built.",
  },
  {
    step: "03. Launch & Handover",
    detail:
      "Deliver clean repository documentation, admin dashboard walkthroughs, and SQL/env setup so your team can operate confidently from day one.",
  },
];

export const STACK_CATEGORY_RULES = [
  {
    title: "Frontend & Motion",
    description:
      "Responsive React, Next.js, and zero-build web interfaces engineered for smooth interaction and fast mobile loads.",
    match: [
      "TypeScript",
      "React 19",
      "React",
      "Next.js 16",
      "Next.js",
      "Vite 8",
      "Vite 6",
      "Vite",
      "React Router v8",
      "Tailwind CSS v4",
      "shadcn/ui",
      "GSAP",
      "Motion",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Canvas / Frames",
    ],
  },
  {
    title: "Backend, Auth & Data",
    description:
      "Relational schemas, server-side validation, authentication, and operational admin dashboards backed by PostgreSQL.",
    match: [
      "Supabase",
      "PLpgSQL",
      "PostgreSQL",
      "Neon Lakebase",
      "Python",
      "FastAPI",
      "Express",
      "Alembic",
      "Zod",
      "JWT",
    ],
  },
  {
    title: "AI, QR & Vertical Engines",
    description:
      "Generative AI tooling, camera QR scanning, date-aware booking engines, and localized WhatsApp conversion flows.",
    match: [
      "@google/genai",
      "qrcode",
      "jsQR",
      "date-fns",
      "@profitstudio/booking-engine",
      "WhatsApp Booking Flows",
    ],
  },
  {
    title: "Testing & Hosting",
    description:
      "Automated frontend/backend test suites and live Git-driven deployments verified across Netlify and Vercel.",
    match: ["Vitest", "pytest"],
    includeHostingCounts: true,
  },
];
