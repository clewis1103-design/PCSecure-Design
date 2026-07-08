import { ServiceModule } from "../types";

export const SERVICES_DATA: ServiceModule[] = [
  {
    id: "cybersecurity",
    title: "Zero-Trust Cybersecurity & Threat Mitigation",
    shortDescription: "Complete enterprise shielding: hardware-enforced MFA access control, NGFW firewalls, continuous penetration tests, and vulnerability hardening.",
    iconName: "ShieldAlert",
    threatLevelTitle: "Computed Enterprise Threat Index",
    parameters: [
      { label: "Active Endpoint Nodes", min: 5, max: 500, default: 50, unit: "nodes" },
      { label: "Remote Workers Percentage", min: 0, max: 100, default: 40, unit: "%" },
      { label: "Secured Enterprise Storage", min: 1, max: 100, default: 10, unit: "TB" },
    ],
    features: [
      "Hardware-enforced MFA (YubiKey) & Single Sign-On (SSO) gateways",
      "Next-Generation Firewall (NGFW) configuration and active intrusion blockades",
      "Proactive external and internal network penetration testing",
      "24/7 Managed Detection & Response (MDR) log auditing",
      "Employee phishing drills and security hygiene training"
    ]
  },
  {
    id: "cloud",
    title: "High-Availability Cloud Engineering",
    shortDescription: "Architect resilient AWS, Google Cloud, and Azure container networks with serverless scalability and zero failover down-time.",
    iconName: "Cloud",
    threatLevelTitle: "Cloud Scaling Efficiency Meter",
    parameters: [
      { label: "Active Servers/VMs", min: 2, max: 150, default: 12, unit: "instances" },
      { label: "Monthly Cloud Budget", min: 500, max: 50000, default: 2500, unit: "USD" },
      { label: "Target Availability SLA", min: 99, max: 99.999, default: 99.9, unit: "%" },
    ],
    features: [
      "Serverless container deployment using GKE (Kubernetes) & Cloud Run",
      "Infrastructure as Code (IaC) automated deployments using Terraform",
      "Active-Active multi-region database replication and continuous syncing",
      "Rigorous FinOps cloud spend audit and cost minimization schedules",
      "Secure global CDN edge routing and isolated private subnets"
    ]
  },
  {
    id: "website-design",
    title: "Conversion-Focused B2B Web Design",
    shortDescription: "We design highly polished, standard-setting websites designed specifically to convert raw visitors into leads, pipelines, and revenue.",
    iconName: "Palette",
    threatLevelTitle: "UX/UI Experience Grade",
    parameters: [
      { label: "Planned Custom Layouts", min: 3, max: 30, default: 8, unit: "pages" },
      { label: "Layout & Theme Revisions", min: 2, max: 10, default: 5, unit: "cycles" },
      { label: "Vector Branding Assets", min: 4, max: 40, default: 12, unit: "graphics" },
    ],
    features: [
      "Interactive high-fidelity wireframes and click-through Figma prototypes",
      "Deep visitor journey-mapping and lead generation structural reviews",
      "Custom brand typography systems, color tokens, and asset guidebooks",
      "Responsive, touch-optimized visual grid frameworks designed for mobile",
      "Interactive component animations and smooth layout entrance transitions"
    ]
  },
  {
    id: "web-development",
    title: "Headless React & Custom Web Engineering",
    shortDescription: "Fast frontends built with React 18, Vite, and Tailwind CSS. We develop lightweight, scalable headless architectures with zero legacy bloat.",
    iconName: "Code2",
    threatLevelTitle: "Technical Readiness Score",
    parameters: [
      { label: "Interactive Web Views", min: 2, max: 40, default: 12, unit: "views" },
      { label: "Third-Party API Integrations", min: 0, max: 10, default: 3, unit: "endpoints" },
      { label: "Core Security Testing", min: 5, max: 10, default: 8, unit: "score" },
    ],
    features: [
      "Lightweight Single Page App (SPA) structures with instant client routing",
      "Robust state control via React hooks and stable custom context managers",
      "Search-engine-friendly server prerendering and optimized asset bundle sizes",
      "Secure API proxy channels and strict Content Security Policies (CSP)",
      "Continuous Integration and Automated Quality Deployment (CI/CD) pipelines"
    ]
  },
  {
    id: "seo-marketing",
    title: "Turbo-Rank SEO & Search Authority",
    shortDescription: "Deploy our systematic search engine domination framework: local maps GBP auditing, on-page speed tuning, and high-DA guest-post placement.",
    iconName: "TrendingUp",
    threatLevelTitle: "Organic Domination Lift Tracker",
    parameters: [
      { label: "Target Focused Keywords", min: 5, max: 100, default: 20, unit: "keywords" },
      { label: "Core Web Vitals PageSpeed", min: 70, max: 100, default: 92, unit: "score" },
      { label: "Premium Link Acquisitions", min: 2, max: 30, default: 8, unit: "contextual backlinks/mo" },
    ],
    features: [
      "White-hat guest-post outreach securing contextual backlinks on high-DA domains",
      "Full Core Web Vitals speed tuning (asset minification & lazy image loading)",
      "Google Business Profile (GBP) optimization for local map pack dominance",
      "Structured microdata schema injection (JSON-LD) for rich snippet features",
      "Competitor keyword gap audits and search engine results page (SERP) audits"
    ]
  },
  {
    id: "managed-it",
    title: "SLA-Backed Managed Support & Backups",
    shortDescription: "Your complete external IT department with under 10-minute turnaround SLA guarantees and automated server backup verification.",
    iconName: "Cpu",
    threatLevelTitle: "Helpdesk SLA Rating",
    parameters: [
      { label: "Supported Team Users", min: 5, max: 300, default: 35, unit: "users" },
      { label: "Guaranteed Response SLA", min: 15, max: 240, default: 60, unit: "minutes" },
      { label: "On-Site Support Days", min: 0, max: 5, default: 1, unit: "days/week" },
    ],
    features: [
      "SLA-backed Tier-3 technical helpdesk available 24/7/365",
      "Automated Mobile Device Management (MDM) with remote device patching",
      "Continuous dual-location Veeam server backups with daily failover test runs",
      "Hardware lifecycle audits, hardware procurement, and setup checklists",
      "Secure corporate Virtual Private Network (VPN) setups for remote employees"
    ]
  },
  {
    id: "compliance",
    title: "Compliance Governance & Auditing",
    shortDescription: "Achieve and verify compliance with international regulations (SOC2, HIPAA, PCI-DSS, ISO27001) using rigorous automated readiness audits.",
    iconName: "FileCheck",
    threatLevelTitle: "Compliance Readiness Grade",
    parameters: [
      { label: "Regulatory Framework Rigor", min: 1, max: 10, default: 6, unit: "severity scale" },
      { label: "Yearly Audit Frequency", min: 1, max: 4, default: 1, unit: "audits" },
      { label: "Average Employee Size", min: 10, max: 500, default: 75, unit: "staff" },
    ],
    features: [
      "SOC 2 Type II, HIPAA, and ISO 27001 compliance preparedness auditing",
      "CCPA & GDPR continuous data privacy flow-mapping and audit records",
      "Comprehensive corporate threat modeling workshops and risk registers",
      "Rigorous vendor security assessment frameworks (vendor risk governance)",
      "Detailed executive summary risk postures and boardroom-ready reports"
    ]
  }
];
