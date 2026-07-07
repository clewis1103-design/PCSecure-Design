import { PortfolioItem } from "../types";

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "fintech-security",
    title: "SOC2 Compliance & Zero-Trust Architecture",
    category: "Security",
    client: "Apex Ledger (FinTech Platform)",
    description: "Re-engineered a sprawling legacy infrastructure into a state-of-the-art Zero-Trust network to fulfill SOC2 compliance and secure transactions.",
    metrics: [
      { label: "SOC2 Audit Readiness", value: "100%" },
      { label: "Intrusive Attack Surface Reduction", value: "85%" },
      { label: "MFA Adoption Rate", value: "100%" }
    ],
    threatOvercome: "Apex Ledger was facing massive compliance hurdles with strict enterprise partners, alongside high volumes of credential stuffing attempts targeting database endpoints.",
    solution: "PCSecure deployed Cloudflare Enterprise Access tunnels, unified identity management under Single Sign-On (SSO) with strict hardware MFA keys, and locked down all SQL endpoints within private virtual VPC networks.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "medcloud-hipaa",
    title: "Secure High-Availability HIPAA Cloud Migration",
    category: "Cloud",
    client: "CareVitals (EHR Provider)",
    description: "Migrated over 1.2 million electronic health records from local physical servers to Google Cloud, setting up immutable database structures under strict HIPAA encryption mandates.",
    metrics: [
      { label: "Average App Latency", value: "-48%" },
      { label: "Cloud Failover Downtime", value: "0ms" },
      { label: "HIPAA Encryption Audit Score", value: "100%" }
    ],
    threatOvercome: "On-premise hardware limits led to application sluggishness, vulnerability to ransomware, and risk of critical patient data loss from localized hardware degradation.",
    solution: "PCSecure structured a fully redundant Google Cloud Platform landing zone using GKE (Kubernetes), Cloud SQL PostgreSQL with automated replicas, and enabled Google Cloud Key Management (KMS) for envelope encryption of all PHI fields.",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "logistics-it",
    title: "Continuous Disaster Recovery & Managed Helpdesk",
    category: "IT Support",
    client: "Global Cargo Solutions",
    description: "Took over IT operations for 18 warehouse terminals, establishing real-time MDM security profiles and automated dual-location backups.",
    metrics: [
      { label: "Average SLA Helpdesk Response", value: "9 mins" },
      { label: "Simulated Recovery Time (RTO)", value: "32 mins" },
      { label: "Critical Operations Uptime", value: "99.98%" }
    ],
    threatOvercome: "Untracked employee hardware resulted in malware outbreaks, and unverified tape backups threatened data loss across logistical hubs.",
    solution: "PCSecure implemented Microsoft Intune MDM for automated remote patching, configured continuous Veeam cloud backups, and provided 24/7 direct chat & phone helpdesk support with custom SLA response times.",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "biotech-auditing",
    title: "ISO 27001 Readiness Audit & Pentesting",
    category: "Custom Software",
    client: "TheraGene Laboratories",
    description: "Engineered a secure custom document management repository and executed deep-level network penetration testing to comply with international research protection standards.",
    metrics: [
      { label: "Vulnerabilities Identified & Patched", value: "42" },
      { label: "Audit Certification Timeline", value: "4 months" },
      { label: "Access Revocation Time", value: "<1 min" }
    ],
    threatOvercome: "Unvetted third-party collaboration tools risked the theft of trade secrets, intellectual property, and proprietary genome sequence algorithms.",
    solution: "PCSecure custom-built an encrypted web workspace using Node.js/React with granular role-based access control, integrated continuous logging, and executed external black-box and white-box network penetration tests.",
    imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "luxdeco-branding",
    title: "Figma UI/UX & High-Converting Brand Design",
    category: "Web Design",
    client: "LuxDeco Living (E-commerce)",
    description: "Designed a premium luxury e-commerce interface and built dynamic layout specifications in Figma to boost mobile retention and conversion rates.",
    metrics: [
      { label: "Mobile Conversion Rate", value: "+142%" },
      { label: "Avg Session Length", value: "+58s" },
      { label: "UI Asset Load Speed", value: "-65%" }
    ],
    threatOvercome: "Low-fidelity layouts, unoptimized web graphics, and poorly structured desktop navigation resulted in high customer drop-offs and lost cart revenue.",
    solution: "PCSecure's creative studio delivered 15 pixel-perfect high-fidelity responsive layout templates, defined standard styling token maps, and provided compressed premium vector visual assets.",
    imageUrl: "https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "paysafe-dev",
    title: "High-Performance Secure Headless React App",
    category: "Custom Software",
    client: "PaySafe Global (Fintech)",
    description: "Architected a custom headless payment client using React 18, Vite, and Tailwind CSS, fully integrated with safe microservices APIs.",
    metrics: [
      { label: "Vite PageSpeed Index", value: "99/100" },
      { label: "Active API Endpoints", value: "14" },
      { label: "Security Compliance", value: "100%" }
    ],
    threatOvercome: "An outdated legacy site structure was vulnerable to cross-site scripting (XSS) attacks and crashed frequently during heavy spikes in transactions.",
    solution: "PCSecure engineered a lightweight single-page application (SPA), implemented strict content security policies, and deployed to Cloudflare Edge CDN with zero server dependencies.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "zenhealth-seo",
    title: "Turbo-Rank Organic SEO & Backlink Dominance",
    category: "Marketing",
    client: "ZenHealth Supplements",
    description: "Deployed the full Turbo-Rank SEO suite comprising Core Web Vitals speed tuning, local maps GBP auditing, and systematic high-DA backlink acquisition campaigns.",
    metrics: [
      { label: "Monthly Organic Clicks", value: "+324%" },
      { label: "Target Keywords on Page 1", value: "112 keywords" },
      { label: "Customer Acquisition Cost", value: "-48.5%" }
    ],
    threatOvercome: "High dependency on volatile paid search advertising channels led to a ballooning customer acquisition cost, low margins, and near-zero organic brand traffic.",
    solution: "PCSecure deployed Turbo-Rank technical schemas (JSON-LD), optimized all image layers and asset bundles to achieve a perfect 100/100 Core Web Vitals score, and executed a white-hat contextual guest-post campaign acquiring 45+ high-authority niche placements.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
  }
];
