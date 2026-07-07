import { useState } from "react";
import { ShieldAlert, Cloud, Cpu, FileCheck, CheckCircle2, ArrowRight, Palette, Code2, TrendingUp } from "lucide-react";
import { SERVICES_DATA } from "../data/services";
import { ServiceModule } from "../types";

export default function ServiceModules() {
  const [activeServiceId, setActiveServiceId] = useState<string>("cybersecurity");
  
  // Track slider states dynamically for each service's parameters
  const [cyberParams, setCyberParams] = useState({ nodes: 50, remote: 40, data: 10 });
  const [cloudParams, setCloudParams] = useState({ instances: 12, budget: 2500, sla: 99.9 });
  const [itParams, setItParams] = useState({ users: 35, sla: 60, days: 1 });
  const [complianceParams, setComplianceParams] = useState({ rigor: 6, audits: 1, staff: 75 });
  const [designParams, setDesignParams] = useState({ layouts: 8, revisions: 5, assets: 12 });
  const [devParams, setDevParams] = useState({ views: 12, apis: 3, security: 8 });
  const [seoParams, setSeoParams] = useState({ keywords: 20, speed: 90, blogs: 4 });

  const activeService = SERVICES_DATA.find(s => s.id === activeServiceId) || SERVICES_DATA[0];

  const handleSliderChange = (paramLabel: string, val: number) => {
    if (activeServiceId === "cybersecurity") {
      if (paramLabel.includes("Endpoints")) setCyberParams(prev => ({ ...prev, nodes: val }));
      if (paramLabel.includes("Remote")) setCyberParams(prev => ({ ...prev, remote: val }));
      if (paramLabel.includes("Data")) setCyberParams(prev => ({ ...prev, data: val }));
    } else if (activeServiceId === "cloud") {
      if (paramLabel.includes("Servers")) setCloudParams(prev => ({ ...prev, instances: val }));
      if (paramLabel.includes("Budget")) setCloudParams(prev => ({ ...prev, budget: val }));
      if (paramLabel.includes("Availability")) setCloudParams(prev => ({ ...prev, sla: val }));
    } else if (activeServiceId === "website-design") {
      if (paramLabel.includes("Layouts")) setDesignParams(prev => ({ ...prev, layouts: val }));
      if (paramLabel.includes("Revisions")) setDesignParams(prev => ({ ...prev, revisions: val }));
      if (paramLabel.includes("Assets")) setDesignParams(prev => ({ ...prev, assets: val }));
    } else if (activeServiceId === "web-development") {
      if (paramLabel.includes("Web Views")) setDevParams(prev => ({ ...prev, views: val }));
      if (paramLabel.includes("API")) setDevParams(prev => ({ ...prev, apis: val }));
      if (paramLabel.includes("Security")) setDevParams(prev => ({ ...prev, security: val }));
    } else if (activeServiceId === "seo-marketing") {
      if (paramLabel.includes("Keywords")) setSeoParams(prev => ({ ...prev, keywords: val }));
      if (paramLabel.includes("PageSpeed")) setSeoParams(prev => ({ ...prev, speed: val }));
      if (paramLabel.includes("Link Acquisitions") || paramLabel.includes("backlinks")) setSeoParams(prev => ({ ...prev, blogs: val }));
    } else if (activeServiceId === "managed-it") {
      if (paramLabel.includes("Users")) setItParams(prev => ({ ...prev, users: val }));
      if (paramLabel.includes("Response")) setItParams(prev => ({ ...prev, sla: val }));
      if (paramLabel.includes("On-Site")) setItParams(prev => ({ ...prev, days: val }));
    } else if (activeServiceId === "compliance") {
      if (paramLabel.includes("Rigor")) setComplianceParams(prev => ({ ...prev, rigor: val }));
      if (paramLabel.includes("Audit Frequency")) setComplianceParams(prev => ({ ...prev, audits: val }));
      if (paramLabel.includes("Employee Size")) setComplianceParams(prev => ({ ...prev, staff: val }));
    }
  };

  const getSliderValue = (paramLabel: string): number => {
    if (activeServiceId === "cybersecurity") {
      if (paramLabel.includes("Endpoints")) return cyberParams.nodes;
      if (paramLabel.includes("Remote")) return cyberParams.remote;
      if (paramLabel.includes("Data")) return cyberParams.data;
    } else if (activeServiceId === "cloud") {
      if (paramLabel.includes("Servers")) return cloudParams.instances;
      if (paramLabel.includes("Budget")) return cloudParams.budget;
      if (paramLabel.includes("Availability")) return cloudParams.sla;
    } else if (activeServiceId === "website-design") {
      if (paramLabel.includes("Layouts")) return designParams.layouts;
      if (paramLabel.includes("Revisions")) return designParams.revisions;
      if (paramLabel.includes("Assets")) return designParams.assets;
    } else if (activeServiceId === "web-development") {
      if (paramLabel.includes("Web Views")) return devParams.views;
      if (paramLabel.includes("API")) return devParams.apis;
      if (paramLabel.includes("Security")) return devParams.security;
    } else if (activeServiceId === "seo-marketing") {
      if (paramLabel.includes("Keywords")) return seoParams.keywords;
      if (paramLabel.includes("PageSpeed")) return seoParams.speed;
      if (paramLabel.includes("Link Acquisitions") || paramLabel.includes("backlinks")) return seoParams.blogs;
    } else if (activeServiceId === "managed-it") {
      if (paramLabel.includes("Users")) return itParams.users;
      if (paramLabel.includes("Response")) return itParams.sla;
      if (paramLabel.includes("On-Site")) return itParams.days;
    } else if (activeServiceId === "compliance") {
      if (paramLabel.includes("Rigor")) return complianceParams.rigor;
      if (paramLabel.includes("Audit Frequency")) return complianceParams.audits;
      if (paramLabel.includes("Employee Size")) return complianceParams.staff;
    }
    return 0;
  };

  // Dynamic calculations based on slider states
  const computeInteractiveMetrics = () => {
    if (activeServiceId === "cybersecurity") {
      // Threat vulnerability calculation
      const baseThreat = 30;
      const remoteRisk = cyberParams.remote * 0.45;
      const endpointRisk = Math.min(25, cyberParams.nodes * 0.1);
      const totalThreat = Math.min(98, Math.round(baseThreat + remoteRisk + endpointRisk));
      
      let badge = "Essential Guard";
      let badgeColor = "bg-amber-55/10 text-amber-600 border-amber-500/20";
      if (cyberParams.nodes > 200 || cyberParams.remote > 60 || cyberParams.data > 50) {
        badge = "Zero-Trust Fortress";
        badgeColor = "bg-rose-55/10 text-rose-600 border-rose-500/20";
      } else if (cyberParams.nodes > 50 || cyberParams.remote > 25) {
        badge = "Shield Advanced";
        badgeColor = "bg-sky-55/10 text-sky-600 border-sky-500/20";
      }

      return {
        metricValue: `${totalThreat}%`,
        metricSub: "Computed Attack Surface Index",
        metricExplain: "A combination of remote access vectors and total target endpoint nodes.",
        recommendedPlan: badge,
        planStyle: badgeColor,
        stats: [
          { label: "MDR Logs Scanned / Day", val: `${cyberParams.nodes * 120}K` },
          { label: "Required VPN Access Tunnels", val: `${Math.round(cyberParams.nodes * (cyberParams.remote / 100))}` },
          { label: "Est. Secure Backup Retentions", val: `${cyberParams.data * 3} snapshots` }
        ]
      };
    } else if (activeServiceId === "cloud") {
      // Cloud metrics
      const redundancyLevel = cloudParams.instances > 40 ? "Active-Active Multi-Region" : cloudParams.instances > 15 ? "Active-Passive Replicated" : "Single VPC Backup";
      const recoveryRTO = cloudParams.sla >= 99.99 ? "under 10 seconds" : cloudParams.sla >= 99.9 ? "under 30 minutes" : "under 4 hours";

      return {
        metricValue: redundancyLevel,
        metricSub: "Target Cloud Redundancy Level",
        metricExplain: `Calculated from your budget and target availability SLA of ${cloudParams.sla}%.`,
        recommendedPlan: cloudParams.budget > 10000 ? "Multi-Cloud Enterprise" : "High-Availability VPC",
        planStyle: "bg-[#1c2966]/10 text-brand-secondary border-brand-secondary/20",
        stats: [
          { label: "Recommended Terraform Sub-nets", val: `${Math.round(cloudParams.instances / 4) + 2}` },
          { label: "Disaster Recovery RTO Goal", val: recoveryRTO },
          { label: "Target Monthly Savings (FinOps)", val: `-$${Math.round(cloudParams.budget * 0.18)}` }
        ]
      };
    } else if (activeServiceId === "website-design") {
      const designDays = Math.max(3, Math.round(designParams.layouts * 0.8 + designParams.revisions * 1.2));
      const complexityLevel = designParams.layouts > 15 ? "Enterprise Design System" : designParams.layouts > 6 ? "Creative Professional Suite" : "Standard Brand Kit";

      return {
        metricValue: `${designDays} Days`,
        metricSub: "Target High-Fidelity Blueprint Delivery",
        metricExplain: `Figma prototype completion time calculated based on ${designParams.layouts} layouts & ${designParams.revisions} review cycles.`,
        recommendedPlan: complexityLevel,
        planStyle: "bg-emerald-50 border border-emerald-150 text-emerald-600",
        stats: [
          { label: "Vector Custom Graphics", val: `${designParams.assets} elements` },
          { label: "Planned Design Layouts", val: `${designParams.layouts} views` },
          { label: "Figma Component Roster", val: `${designParams.layouts * 4} items` }
        ]
      };
    } else if (activeServiceId === "web-development") {
      const devDays = Math.max(5, Math.round(devParams.views * 1.5 + devParams.apis * 3));
      const platformLevel = devParams.views > 20 || devParams.apis > 5 ? "Robust Full-Stack Application" : "High-Performance SPA Frontend";

      return {
        metricValue: `${devDays} Days`,
        metricSub: "Development & Deployment Timeframe",
        metricExplain: `Based on your configured ${devParams.views} web views and ${devParams.apis} custom server-side API endpoints.`,
        recommendedPlan: platformLevel,
        planStyle: "bg-indigo-50 border border-indigo-150 text-indigo-600",
        stats: [
          { label: "Production React Components", val: `${devParams.views * 3}` },
          { label: "API Integrations Scopes", val: `${devParams.apis} channels` },
          { label: "Code Quality Test Coverage", val: `${devParams.security * 10}%` }
        ]
      };
    } else if (activeServiceId === "seo-marketing") {
      const trafficUplift = Math.min(450, Math.round(seoParams.keywords * 3.5 + (seoParams.speed - 70) * 2.2 + seoParams.blogs * 12));
      const marketPlan = seoParams.keywords > 50 ? "Aggressive National SEO Dominance" : seoParams.keywords > 15 ? "Targeted Regional Brand Expansion" : "Local Business Citation Starter";

      return {
        metricValue: `+${trafficUplift}%`,
        metricSub: "Target Organic Traffic Lift",
        metricExplain: `Calculated traffic acceleration targeting ${seoParams.keywords} buyer keywords, reaching a ${seoParams.speed} PageSpeed score, and placing ${seoParams.blogs} high-DA contextual backlinks per month.`,
        recommendedPlan: marketPlan,
        planStyle: "bg-amber-50 border border-amber-150 text-amber-600",
        stats: [
          { label: "Target Focused Keywords", val: `${seoParams.keywords}` },
          { label: "High-DA Backlinks", val: `${seoParams.blogs} placements/mo` },
          { label: "Projected Search Impressions/Mo", val: `${(seoParams.keywords * seoParams.blogs * 3200).toLocaleString()} clicks` }
        ]
      };
    } else if (activeServiceId === "managed-it") {
      // SLA IT support
      const technicianEstimate = Math.max(1, Math.round(itParams.users / 30));

      return {
        metricValue: `${technicianEstimate} Staff`,
        metricSub: "Assigned Tech Headcount Target",
        metricExplain: "The optimal engineer roster required to safely back your response SLA.",
        recommendedPlan: itParams.sla < 30 ? "Platinum 24/7 Priority Support" : "Gold Premium Business",
        planStyle: "bg-emerald-50 border border-emerald-150 text-emerald-600",
        stats: [
          { label: "Assigned Dedicated SLA Lead", val: itParams.users > 80 ? "Yes" : "Optional" },
          { label: "Guaranteed Response Response", val: `${itParams.sla} mins` },
          { label: "On-Site Hardware Audits", val: `${itParams.days} days / week` }
        ]
      };
    } else {
      // Compliance
      const frameworkComplexity = complianceParams.rigor * complianceParams.audits;
      let securityTier = "Essential Compliance";
      if (frameworkComplexity > 15) securityTier = "Corporate Comprehensive Security Vault";
      else if (frameworkComplexity > 8) securityTier = "Standard SOC2 Readiness Core";

      return {
        metricValue: `${complianceParams.rigor * 15} hours`,
        metricSub: "Estimated Audit Preparation Hours",
        metricExplain: "The total hands-on time needed to synthesize security controls and build evidence logs.",
        recommendedPlan: securityTier,
        planStyle: "bg-violet-50 border border-violet-150 text-violet-600",
        stats: [
          { label: "Drafted Policy Documents", val: `${complianceParams.rigor * 3}` },
          { label: "Staff Survey Questionnaires", val: `${complianceParams.staff}` },
          { label: "Yearly Continuous Penetration Tests", val: `${complianceParams.audits}` }
        ]
      };
    }
  };

  const currentMetrics = computeInteractiveMetrics();

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldAlert": return <ShieldAlert className="h-5 w-5 text-brand-secondary" />;
      case "Cloud": return <Cloud className="h-5 w-5 text-brand-secondary" />;
      case "Palette": return <Palette className="h-5 w-5 text-brand-secondary" />;
      case "Code2": return <Code2 className="h-5 w-5 text-brand-secondary" />;
      case "TrendingUp": return <TrendingUp className="h-5 w-5 text-brand-secondary" />;
      case "Cpu": return <Cpu className="h-5 w-5 text-brand-secondary" />;
      case "FileCheck": return <FileCheck className="h-5 w-5 text-brand-secondary" />;
      default: return <ShieldAlert className="h-5 w-5 text-brand-secondary" />;
    }
  };

  const handleBookWithPrice = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      
      // Inject selected service details into the text area
      const textElement = document.getElementById("message-input") as HTMLTextAreaElement;
      if (textElement) {
        textElement.value = `I am interested in PCSecure's services.
Service: ${activeService.title}
Selected Configuration Highlights:
- Active Plan: ${currentMetrics.recommendedPlan}
- Projected Setup Value: ${currentMetrics.metricValue} (${currentMetrics.metricSub})`;
        textElement.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-8 bg-slate-50 border-t border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-secondary/10 border border-brand-secondary/20 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-brand-secondary">
            <CheckCircle2 className="h-3.5 w-3.5 text-brand-accent" />
            <span className="tracking-widest uppercase">Consulting Capabilities</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
            Interactive Service Modules
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
            Select an IT solution category below to dynamically adjust operational variables and see calculated infrastructure metrics, risk mitigation ratios, and SLA plans in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Navigation Tabs list */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            {SERVICES_DATA.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`flex items-start text-left p-4 rounded-xl border transition-all ${
                    isActive
                      ? "bg-white border-brand-secondary shadow-lg shadow-brand-secondary/5 translate-x-1"
                      : "bg-white/60 hover:bg-white border-slate-200/80 hover:border-slate-300"
                  }`}
                >
                  <div className={`p-2.5 rounded-xl mr-4 ${isActive ? "bg-brand-secondary/10 text-brand-secondary" : "bg-slate-100 text-slate-500"}`}>
                    {getServiceIcon(service.iconName)}
                  </div>
                  <div>
                    <h3 className={`font-display font-bold text-sm sm:text-base ${isActive ? "text-brand-primary" : "text-slate-700"}`}>
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-xs mt-1 line-clamp-1">
                      {service.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="p-4 bg-brand-primary/5 border border-brand-primary/10 rounded-xl mt-4 font-mono text-xs text-slate-600 space-y-3">
              <span className="text-brand-secondary font-bold tracking-widest block uppercase">PCSecure SLA Promise</span>
              <p className="leading-relaxed">All of our technical support contracts are backed by a strict, legally-binding Service Level Agreement (SLA). We guarantee response times under 15 minutes.</p>
            </div>
          </div>

          {/* Right: Detailed Service Workshop Panel */}
          <div className="lg:col-span-8 bg-white border border-slate-200 shadow-xl rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/5 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6">
              
              {/* Service header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <h3 className="font-display font-bold text-2xl text-brand-primary">{activeService.title}</h3>
                  <p className="text-slate-555 text-sm mt-1">{activeService.shortDescription}</p>
                </div>
                <div className="px-3 py-1.5 rounded-lg border font-mono text-xs font-semibold self-start sm:self-center bg-brand-accent/10 text-brand-accent border-brand-accent/20">
                  {currentMetrics.recommendedPlan}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                
                {/* Sliders Input Panel */}
                <div className="space-y-6">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
                    Adjust Operational Parameters
                  </h4>
                  {activeService.parameters.map((param) => {
                    const currentVal = getSliderValue(param.label);
                    return (
                      <div key={param.label} className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-700 font-medium">{param.label}</span>
                          <span className="text-brand-secondary font-bold font-mono">
                            {currentVal} {param.unit}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={param.min}
                          max={param.max}
                          step={param.min === 99 ? 0.001 : 1}
                          value={currentVal}
                          onChange={(e) => handleSliderChange(param.label, parseFloat(e.target.value))}
                          className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                        />
                        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                          <span>{param.min} {param.unit}</span>
                          <span>{param.max} {param.unit}</span>
                        </div>
                      </div>
                    );
                  })}

                  <div className="pt-2">
                    <h5 className="font-display font-bold text-sm text-brand-primary mb-2">Core Service Features:</h5>
                    <ul className="space-y-2">
                      {activeService.features.map((feat, i) => (
                        <li key={i} className="flex items-start text-xs text-slate-600">
                          <span className="text-brand-accent mr-2 font-bold">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Outputs Panel */}
                <div className="space-y-6 bg-slate-50 border border-slate-100 p-5 rounded-xl">
                  
                  <div>
                    <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      {activeService.threatLevelTitle || "Recalculated Metrics"}
                    </h4>
                    <div className="flex items-baseline space-x-2">
                      <span className="font-display font-bold text-4xl text-brand-primary tracking-tight">
                        {currentMetrics.metricValue}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-brand-secondary block mt-1">
                      {currentMetrics.metricSub}
                    </span>
                    <p className="text-[11px] text-slate-500 leading-normal mt-1.5 font-light">
                      {currentMetrics.metricExplain}
                    </p>
                  </div>

                  <div className="border-t border-slate-200/60 pt-5 space-y-4">
                    <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Projected Scope Analysis
                    </h4>
                    <div className="grid grid-cols-1 gap-3">
                      {currentMetrics.stats.map((st) => (
                        <div key={st.label} className="flex justify-between items-center py-2 px-3 bg-white rounded border border-slate-150 text-xs shadow-sm">
                          <span className="text-slate-500 font-light">{st.label}:</span>
                          <span className="font-mono font-bold text-slate-700">{st.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleBookWithPrice}
                    className="w-full flex items-center justify-center space-x-2 bg-brand-secondary text-white hover:bg-brand-primary py-2.5 rounded-xl text-xs font-semibold transition-all shadow-md shadow-brand-secondary/15"
                  >
                    <span>Secure This Service Setup</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
