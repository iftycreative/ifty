/**
 * Portfolio Data Store
 * Structured data for projects, case studies, testimonials, and services.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "NextGen Ifty",
    shortName: "nextgenifty.dev",
    role: "Lead UI/UX Designer & Digital Growth Strategist",
    tagline: "Helping visionary brands scale through high-converting interfaces, modern visual identities, and data-driven marketing campaigns.",
    experienceYears: 6,
    projectsCompleted: 150,
    happyClients: 65,
    clientSatisfaction: "99.4%",
    location: "Atiar Tower, Boropul, Rajbari (Serving Global Clients)",
    email: "nextgenifty@gmail.com",
    phone: "+880 1705-785392",
    whatsapp: "https://wa.me/8801705785392?text=Hi%20NextGen%20Ifty,%20I'd%20like%20to%20discuss%20a%20project",
    availability: "Available for Q3/Q4 Projects & Advisory",
    socials: {
      linkedin: "https://linkedin.com/in/nextgenifty",
      behance: "https://behance.net/nextgenifty",
      dribbble: "https://dribbble.com/nextgenifty",
      github: "https://github.com/nextgenifty",
      twitter: "https://twitter.com/nextgenifty"
    }
  },

  services: [
    {
      id: "brand-identity",
      icon: "palette",
      title: "Brand Identity & Graphic Systems",
      badge: "High Demand",
      description: "Complete visual identities that position your business as an industry leader with timeless logos, typography, and cohesive brand guidelines.",
      deliverables: ["Custom Logo Design & Vector Kits", "Brand Guidelines & Color Psychology", "Social Media Kits & Marketing Assets", "Print, Packaging & Merch Design"],
      tools: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma"]
    },
    {
      id: "uiux-design",
      icon: "layout",
      title: "UI/UX & Product Design",
      badge: "Core Expertise",
      description: "User-centric web and mobile application designs engineered for peak engagement, frictionless usability, and maximum conversions.",
      deliverables: ["Interactive Figma Prototypes & Design Systems", "Web Apps & Mobile (iOS / Android) UI", "Wireframing & Information Architecture", "UX Audit & Usability Testing"],
      tools: ["Figma", "FigJam", "ProtoPie", "Tailwind CSS"]
    },
    {
      id: "digital-marketing",
      icon: "trending-up",
      title: "Digital Marketing & Ad Creatives",
      badge: "ROI Focused",
      description: "Data-driven multi-channel digital marketing campaigns backed by scroll-stopping ad visual creative production to drive qualified sales.",
      deliverables: ["Meta (Facebook/IG) & Google Ads Visuals", "Conversion Funnel Optimization", "Content Strategy & Copywriting", "Audience Targeting & Analytics Tracking"],
      tools: ["Meta Ads Manager", "Google Analytics 4", "Canva Pro", "CapCut"]
    },
    {
      id: "web-dev",
      icon: "code",
      title: "Web Development & Landing Pages",
      badge: "Fast & SEO-Ready",
      description: "Lightning-fast, mobile-responsive landing pages and web apps built with modern code, smooth micro-interactions, and search engine optimization.",
      deliverables: ["Ultra-Fast Landing Pages", "Modern HTML5 / CSS3 / JavaScript", "Custom CMS Integration", "Core Web Vitals & SEO Setup"],
      tools: ["JavaScript", "HTML5/CSS3", "React/Next.js", "Vite"]
    }
  ],

  projects: [
    {
      id: "fintech-vault",
      title: "ApexPay — Global Neo-Banking Mobile App",
      category: "uiux",
      categoryLabel: "UI/UX & Product",
      client: "Apex Financial Singapore 🇸🇬",
      year: "2025",
      summary: "End-to-end mobile banking interface redesign targeting Gen Z & millennial investors with biometric auth and AI spending insights.",
      metrics: {
        metric1: "+148% Daily Active Users",
        metric2: "4.9★ App Store Rating",
        metric3: "-35% Drop-off Rate"
      },
      imageType: "fintech",
      featured: true,
      tags: ["Mobile App", "FinTech", "Figma", "Design System"],
      caseStudy: {
        overview: "ApexPay is a Singapore-based fintech startup offering cross-border multi-currency accounts, digital asset savings, and peer-to-peer instant transfers. They required a total overhaul of their mobile application to eliminate customer onboarding friction and compete with global neobanks.",
        problem: "The legacy mobile app suffered from an intimidating multi-step KYC verification process, cluttered dashboard navigation, and an 82% abandonment rate among users aged 20-30.",
        solution: "Engineered a sleek dark-mode first design system with electric cyan and mint accents. We condensed KYC into an intuitive 3-step visual scanner, introduced modular spending widget cards, and added micro-haptic interactions for money transfers.",
        deliverables: ["120+ High-Fidelity UI Screens in Figma", "Atomic Design System & Component Library", "Interactive Clickable Micro-Prototype", "UX Research & Usability Reports"],
        testimonialQuote: "NextGen Ifty delivered a world-class banking experience that immediately elevated our brand perception. We raised our Series A partly thanks to this demo.",
        testimonialAuthor: "Marcus Tan, Head of Product @ ApexPay (Singapore)"
      }
    },
    {
      id: "luxe-aurora",
      title: "Aurora Botanicals — Luxury Organic Skincare",
      category: "branding",
      categoryLabel: "Branding & Graphic Design",
      client: "Aurora Organics LLC 🇺🇸",
      year: "2025",
      summary: "Comprehensive luxury brand identity, eco-conscious sustainable packaging, and digital visual guidelines for an organic skincare brand.",
      metrics: {
        metric1: "$1.2M Launch Revenue",
        metric2: "3x Instagram Growth",
        metric3: "100% Sustainable Recycled Pack"
      },
      imageType: "branding",
      featured: true,
      tags: ["Brand Identity", "Packaging", "Typography", "Illustrator"],
      caseStudy: {
        overview: "Aurora Botanicals creates premium, plant-based skincare formulations in California. They needed a holistic luxury visual identity that appealed to discerning buyers while emphasizing botanical purity and carbon neutrality.",
        problem: "The organic cosmetics space is heavily saturated with generic green leaf imagery. Aurora needed an elevated, editorial aesthetic that commanded a $90+ average order value on luxury shelves.",
        solution: "Crafted a bespoke serif wordmark combined with blind deboss gold foil packaging guidelines, terracotta earth-tone palettes, and minimalist botanical line art that feels like an art gallery artifact.",
        deliverables: ["Master Vector Logo Suite & Monogram", "Box & Bottle Packaging Dielines (8 SKUs)", "Brand Style Guide Book (48 Pages)", "E-Commerce Lifestyle Asset Library"],
        testimonialQuote: "The packaging and branding NextGen Ifty designed stopped customers in their tracks at Sephora and boutique retailers across the US.",
        testimonialAuthor: "Chloe Vance, Co-Founder @ Aurora Botanicals"
      }
    },
    {
      id: "hypergrowth-ads",
      title: "ScaleFlow — B2B SaaS Performance Ad Campaign",
      category: "marketing",
      categoryLabel: "Digital Marketing",
      client: "ScaleFlow Inc. 🇬🇧",
      year: "2024",
      summary: "Multi-channel paid acquisition ad campaign with 45+ high-converting static & animated creatives for Meta, LinkedIn, and Google Display.",
      metrics: {
        metric1: "3.8x Return on Ad Spend (ROAS)",
        metric2: "-42% Cost Per Acquisition (CPA)",
        metric3: "450+ Qualified B2B Demos"
      },
      imageType: "marketing",
      featured: true,
      tags: ["Meta Ads", "LinkedIn Ads", "Motion Design", "CRO Strategy"],
      caseStudy: {
        overview: "ScaleFlow is a London-based workflow automation SaaS. They were scaling their paid marketing budget from $15k to $75k/month and needed creative assets that could maintain low CPAs at scale.",
        problem: "Previous generic stock imagery resulted in ad fatigue within 7 days and a high CPA of $185 per qualified booking.",
        solution: "Produced 3 core creative angles: 'Before/After Chaos vs Zen', 'Feature Breakdown Carousels', and high-contrast dark-mode UI teaser animations. Implemented rigorous multivariate A/B testing framework.",
        deliverables: ["45 High-Converting Ad Formats (1:1, 9:16, 16:9)", "Animated Motion Hooks & Video Overlays", "Ad Copywriting Matrix with 12 Angles", "Weekly Performance Analytics Dashboard"],
        testimonialQuote: "Our ROAS skyrocketed to 3.8x within the first month. NextGen Ifty understands both visual design and paid conversion psychology deeply.",
        testimonialAuthor: "David Sterling, CMO @ ScaleFlow"
      }
    },
    {
      id: "cloudpulse-dashboard",
      title: "CloudPulse — AI Cloud Infrastructure Dashboard",
      category: "uiux",
      categoryLabel: "UI/UX & Web App",
      client: "CloudPulse Tech 🇺🇸",
      year: "2025",
      summary: "Modern developer observability and Kubernetes cluster monitoring dashboard with real-time telemetry graphs and anomaly detection.",
      metrics: {
        metric1: "60fps WebGL Graph Rendering",
        metric2: "99.9% Task Completion Rate",
        metric3: "Adopted by 500+ DevOps Teams"
      },
      imageType: "dashboard",
      featured: true,
      tags: ["Web App", "SaaS", "Data Visualization", "Figma"],
      caseStudy: {
        overview: "CloudPulse wanted to make complex server telemetry data effortless to comprehend for Site Reliability Engineers and enterprise DevOps teams through a high-performance visual dashboard.",
        problem: "Legacy monitoring tools like Grafana were perceived as cluttered and steep to learn for junior engineers.",
        solution: "Built a modular card-based UI with dark glassmorphic styling, intuitive color-coded server health heatmaps, and quick-action command palette overlays.",
        deliverables: ["Full SaaS Design System in Figma", "Complex Data Visualization Widget System", "Dark / Light Mode Responsive Tokens", "Developer Handoff Documentation"],
        testimonialQuote: "Our engineers loved the clarity of the design tokens and component handoff. It reduced our frontend build time by weeks.",
        testimonialAuthor: "Sarah Jenkins, VP Engineering @ CloudPulse"
      }
    },
    {
      id: "shoppro-rebrand",
      title: "Velox Express — Cross-Border Courier Rebrand",
      category: "branding",
      categoryLabel: "Graphic Design & Branding",
      client: "Velox Logistics 🇧🇩 / 🇦🇪",
      year: "2024",
      summary: "Dynamic corporate identity rebrand for a modern air-freight and e-commerce fulfillment carrier operating between South Asia and the Middle East.",
      metrics: {
        metric1: "+210% Brand Recall",
        metric2: "Fleet Rebranded in 4 Countries",
        metric3: "Complete Corporate Identity"
      },
      imageType: "logistics",
      featured: false,
      tags: ["Corporate Identity", "Fleet Graphics", "Uniforms", "Print"],
      caseStudy: {
        overview: "Velox needed to modernize their outdated logistics brand identity to secure enterprise shipping contracts with global e-commerce retailers.",
        problem: "The old identity felt like a traditional 90s trucking company rather than an automated, tech-powered fast logistics network.",
        solution: "Created an energetic speed-winged chevron monogram in neon cyan and midnight navy, paired with high-visibility vehicle wraps, warehouse signage, and custom courier uniforms.",
        deliverables: ["Master Vector Logo & Sub-brands", "Vehicle Fleet Livery & Signage", "Staff Uniforms, ID Badges & Stationeries", "Comprehensive Brand Guidelines"],
        testimonialQuote: "The new identity transformed our credibility with international clients in Dubai and Dhaka immediately.",
        testimonialAuthor: "Tariq Mahmud, Managing Director @ Velox Express"
      }
    },
    {
      id: "zenith-landing",
      title: "Zenith AI — High-Converting Product Landing Page",
      category: "webdev",
      categoryLabel: "Web Development & UI",
      client: "Zenith AI Labs 🇸🇬",
      year: "2025",
      summary: "Ultra-fast, interactive 3D landing page with 98+ Google Lighthouse score, custom interactive feature calculators, and lead capture funnels.",
      metrics: {
        metric1: "99/100 Lighthouse Performance",
        metric2: "24.6% Lead Conversion Rate",
        metric3: "< 0.6s First Contentful Paint"
      },
      imageType: "landing",
      featured: false,
      tags: ["Landing Page", "HTML5/CSS3", "JavaScript", "Animation"],
      caseStudy: {
        overview: "Zenith AI wanted an extraordinary, fast landing page for their AI voice agent platform ahead of their Product Hunt #1 of the day campaign.",
        problem: "Competitors all had slow, template-based websites that failed to communicate the speed and precision of their AI engine.",
        solution: "Crafted a bespoke, vanilla JavaScript & CSS responsive site with dynamic particle canvas, interactive live audio waveform simulator, and streamlined signup.",
        deliverables: ["Custom Responsive Frontend Code", "Lighthouse & SEO Optimization", "Interactive Pricing & ROI Calculator", "CRM & Webhook Integrations"],
        testimonialQuote: "We reached #1 on Product Hunt with over 4,000 upvotes! The site never broke and converted like crazy.",
        testimonialAuthor: "Kavita Rao, Head of Growth @ Zenith AI"
      }
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Marcus Tan",
      role: "Head of Product",
      company: "ApexPay Singapore",
      country: "Singapore",
      flag: "🇸🇬",
      rating: 5,
      avatarInitials: "MT",
      quote: "NextGen Ifty is truly in the top 1% of digital designers. He completely revamped our mobile banking interface from scratch, making complex financial transactions feel effortless. Our daily active users surged by 148% within three months."
    },
    {
      id: 2,
      name: "Chloe Vance",
      role: "Founder & Creative Director",
      company: "Aurora Botanicals",
      country: "United States",
      flag: "🇺🇸",
      rating: 5,
      avatarInitials: "CV",
      quote: "Finding a designer who understands both world-class luxury aesthetics and packaging manufacturing standards is rare. NextGen Ifty brought our vision to life with sheer elegance. The feedback from our retail partners has been phenomenal."
    },
    {
      id: 3,
      name: "David Sterling",
      role: "Chief Marketing Officer",
      company: "ScaleFlow UK",
      country: "United Kingdom",
      flag: "🇬🇧",
      rating: 5,
      avatarInitials: "DS",
      quote: "Working with NextGen Ifty was a breath of fresh air. His ad creatives directly halved our customer acquisition costs on LinkedIn and Meta. He doesn't just create pretty graphics; he designs for conversions and bottom-line revenue."
    },
    {
      id: 4,
      name: "Tariq Mahmud",
      role: "Managing Director",
      company: "Velox Logistics Group",
      country: "Bangladesh & UAE",
      flag: "🇧🇩",
      rating: 5,
      avatarInitials: "TM",
      quote: "NextGen Ifty managed our complete brand overhaul across Bangladesh and our Dubai operations. His professionalism, timely communication, and international design quality set a standard that few agencies can match."
    },
    {
      id: 5,
      name: "Sarah Jenkins",
      role: "VP of Engineering",
      company: "CloudPulse Tech",
      country: "United States",
      flag: "🇺🇸",
      rating: 5,
      avatarInitials: "SJ",
      quote: "Our engineers were blown away by how clean and organized his Figma design systems were. NextGen Ifty saved us months of development friction and delivered a stunning developer console."
    }
  ],

  clientLogos: [
    { name: "ApexPay SG", subtitle: "FinTech" },
    { name: "Aurora Botanicals", subtitle: "Luxury Beauty" },
    { name: "ScaleFlow UK", subtitle: "B2B SaaS" },
    { name: "Velox Express", subtitle: "Global Logistics" },
    { name: "CloudPulse", subtitle: "Cloud AI" },
    { name: "Zenith AI", subtitle: "Voice AI" },
    { name: "Nordic Venture", subtitle: "Capital" },
    { name: "OmniStore", subtitle: "E-Commerce" }
  ],

  stats: [
    { label: "Projects Completed", value: 150, suffix: "+", description: "Across 14 countries" },
    { label: "Happy Global Clients", value: 65, suffix: "+", description: "99.4% Positive Feedback" },
    { label: "Years of Experience", value: 6, suffix: "+", description: "Design & Marketing" },
    { label: "Client Ad Spend Managed", value: 850, prefix: "$", suffix: "K+", description: "Proven High ROAS" }
  ]
};
