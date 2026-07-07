import { ServiceModule } from "../types";

export const SERVICES_DATA: ServiceModule[] = [
  {
    id: "cybersecurity",
    title: "Zero-Trust Security & Cyber Shield",
    shortDescription: "End-to-end network, cloud, and endpoint security customized to protect enterprise integrity.",
    iconName: "ShieldAlert",
    threatLevelTitle: "Vulnerability Threat Index",
    parameters: [
      { label: "Active Network Endpoints", min: 5, max: 500, default: 50, unit: "nodes" },
      { label: "Remote Workers Percentage", min: 0, max: 100, default: 40, unit: "%" },
      { label: "Estimated Data Volume", min: 1, max: 100, default: 10, unit: "TB" },
    ],
    features: [
      "24/7 Managed Detection and Response (MDR)",
      "Next-Generation Firewall (NGFW) Configuration & Monitoring",
      "Multi-Factor Authentication (MFA) & SSO Architecture",
      "Periodic Penetration Testing & Threat Hunting",
      "Ransomware Protection & Anti-Phishing Training"
    ]
  },
  {
    id: "cloud",
    title: "Enterprise Cloud Modernization",
    shortDescription: "Leverage scalable AWS, Google Cloud, and Azure architectures tailored to eliminate down-time.",
    iconName: "Cloud",
    threatLevelTitle: "Cloud Scaling Efficiency Meter",
    parameters: [
      { label: "Active Servers/VMs", min: 2, max: 150, default: 12, unit: "instances" },
      { label: "Monthly Cloud Budget", min: 500, max: 50000, default: 2500, unit: "USD" },
      { label: "Target Availability SLA", min: 99, max: 99.999, default: 99.9, unit: "%" },
    ],
    features: [
      "Serverless & Microservices Containerization (Kubernetes)",
      "Infrastructure as Code (IaC) using Terraform",
      "Multi-region Redundancy & Active-Active Failover",
      "Cloud Cost Optimization (FinOps Audit)",
      "Secure API Gateways & Edge Routing (CDN)"
    ]
  },
  {
    id: "website-design",
    title: "Bespoke Website Design & Branding",
    shortDescription: "Visual brand assets, high-converting interactive wireframes, and modern Figma design systems.",
    iconName: "Palette",
    threatLevelTitle: "Design Delivery Assessment",
    parameters: [
      { label: "Planned Design Layouts", min: 3, max: 30, default: 8, unit: "pages" },
      { label: "Layout & Theme Revisions", min: 2, max: 10, default: 5, unit: "cycles" },
      { label: "Vector Branding Assets", min: 4, max: 40, default: 12, unit: "graphics" },
    ],
    features: [
      "Custom Figma UI/UX High-Fidelity Wireframes",
      "Comprehensive Digital Brand Style Guidelines",
      "Interactive Prototyping & Flow Mapping",
      "Custom Illustrations & High-Resolution Asset Packs",
      "Mobile-First Layout Optimizations"
    ]
  },
  {
    id: "web-development",
    title: "Custom Web & App Development",
    shortDescription: "Production-ready frontends and backends built with React, Vite, Tailwind CSS, and Node.js.",
    iconName: "Code2",
    threatLevelTitle: "Development Launch Schedule",
    parameters: [
      { label: "Functional Web Views", min: 2, max: 40, default: 12, unit: "views" },
      { label: "Third-Party API Integrations", min: 0, max: 10, default: 3, unit: "endpoints" },
      { label: "Core Security Testing", min: 5, max: 10, default: 8, unit: "score" },
    ],
    features: [
      "Responsive React, Vite & Tailwind Development",
      "Fast & Secured Backend API Engineering",
      "Search Engine Friendly Server-Side Rendering",
      "Continuous Integration & Automated Testing (CI/CD)",
      "Secure Relational Database Design"
    ]
  },
  {
    id: "seo-marketing",
    title: "Turbo-Rank SEO & Organic Dominance",
    shortDescription: "Rank on Page 1 of Google. We deliver elite keyword authority, on-page performance speed boosts, and premium guest-post link building.",
    iconName: "TrendingUp",
    threatLevelTitle: "Rank Authority Calculator",
    parameters: [
      { label: "Target Focused Keywords", min: 5, max: 100, default: 20, unit: "keywords" },
      { label: "Core Web Vitals PageSpeed", min: 70, max: 100, default: 92, unit: "score" },
      { label: "Premium Link Acquisitions", min: 2, max: 30, default: 8, unit: "contextual backlinks/mo" },
    ],
    features: [
      "High-DA Guest Post Outreach & Contextual Backlink Placement",
      "PageSpeed & Core Web Vitals Optimization (Minification & Lazy Loading)",
      "Google Business Profile (GBP) & Local Map Pack Domination",
      "Structured Schema Markup (JSON-LD) for Rich Snippet Injections",
      "In-Depth Competitor Keyword Gap Discovery & SERP Hijacking Audits"
    ]
  },
  {
    id: "managed-it",
    title: "SLA-Backed Managed IT Services",
    shortDescription: "Your complete external IT department with fast turnaround guarantees and dedicated helpdesk support.",
    iconName: "Cpu",
    threatLevelTitle: "Operational Readiness Level",
    parameters: [
      { label: "Total Team Users", min: 5, max: 300, default: 35, unit: "users" },
      { label: "Guaranteed Response SLA", min: 15, max: 240, default: 60, unit: "minutes" },
      { label: "On-Site Support Days", min: 0, max: 5, default: 1, unit: "days/week" },
    ],
    features: [
      "SLA-backed Tier-3 Technical Helpdesk Response",
      "Automated MDM (Mobile Device Management) & OS Patching",
      "Secure Virtual Private Networks (VPN) & Zero-Trust Access",
      "Hardware Lifecycle Management & Procurement",
      "Local & Cloud Automated Backup Verification"
    ]
  },
  {
    id: "compliance",
    title: "Compliance & Cyber-Risk Audit",
    shortDescription: "Meet rigorous industry standards (SOC2, HIPAA, PCI-DSS, ISO27001) with fully automated auditing reports.",
    iconName: "FileCheck",
    threatLevelTitle: "Compliance Readiness Assessment",
    parameters: [
      { label: "Industry Framework Rigor", min: 1, max: 10, default: 6, unit: "severity scale" },
      { label: "Yearly Audit Frequency", min: 1, max: 4, default: 1, unit: "audits" },
      { label: "Average Employee Size", min: 10, max: 500, default: 75, unit: "staff" },
    ],
    features: [
      "SOC2 Type II, HIPAA, ISO 27001 Preparedness Audit",
      "GDPR & CCPA Data Privacy Mapping and Compliance",
      "Risk Register Drafting & Threat Modeling Workshops",
      "Vendor Security Assessments (Vendor Risk Management)",
      "Detailed Executive Posture and Compliance Reports"
    ]
  }
];
