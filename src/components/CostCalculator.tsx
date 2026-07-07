import { useState } from "react";
import { Calculator, Shield, HelpCircle, ArrowRight, DollarSign, Receipt } from "lucide-react";

export default function CostCalculator() {
  const [endpoints, setEndpoints] = useState<number>(25);
  const [vms, setVms] = useState<number>(5);
  const [includeWeb, setIncludeWeb] = useState<boolean>(false);
  const [webPages, setWebPages] = useState<number>(8);
  const [includeSeo, setIncludeSeo] = useState<boolean>(false);
  const [seoKeywords, setSeoKeywords] = useState<number>(20);
  const [supportTier, setSupportTier] = useState<"standard" | "premium" | "compliance">("premium");

  // Calculate fees dynamically
  const endpointRate = 15; // $15 per node/endpoint
  const vmRate = 85;       // $85 per virtual machine
  const webPageRate = 125;  // $125 per layout/view
  const seoKeywordRate = 45; // $45 per target keyword & backlink campaign
  
  let baseFee = 250;
  let multiplier = 1.0;
  let tierLabel = "Standard SLA IT Support";

  if (supportTier === "premium") {
    baseFee = 750;
    multiplier = 1.4; // 40% security uplift
    tierLabel = "Premium 24/7 Managed Security Shield";
  } else if (supportTier === "compliance") {
    baseFee = 1500;
    multiplier = 1.8; // 80% audit uplift
    tierLabel = "Enterprise Continuous Compliance Audit Vault";
  }

  const endpointFee = endpoints * endpointRate;
  const vmFee = vms * vmRate;
  const webFee = includeWeb ? webPages * webPageRate : 0;
  const seoFee = includeSeo ? seoKeywords * seoKeywordRate : 0;
  
  const subtotal = baseFee + endpointFee + vmFee + webFee + seoFee;
  const totalMonthlyFee = Math.round(subtotal * multiplier);

  const handleApplyQuote = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });

      let webText = "";
      if (includeWeb) {
        webText = `\n- Web Design/Development: Enabled (${webPages} views/pages)`;
      }
      let seoText = "";
      if (includeSeo) {
        seoText = `\n- Turbo-Rank Organic SEO Suite: Enabled (${seoKeywords} target keywords)`;
      }

      // Prepopulate contact message
      const textElement = document.getElementById("message-input") as HTMLTextAreaElement;
      if (textElement) {
        textElement.value = `I am requesting a consultation based on the PCSecure Interactive Budget Planner.
Estimated Configuration Details:
- Active Endpoints: ${endpoints} nodes
- Cloud Virtual Servers: ${vms} instances${webText}${seoText}
- Requested Support Tier: ${tierLabel}
- Calculated Monthly Budget Quote: ~$${totalMonthlyFee}/mo`;
        textElement.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  };

  return (
    <section id="calculator" className="py-20 px-4 sm:px-8 bg-slate-50 relative scroll-mt-20 border-b border-slate-100">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-brand-secondary/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-secondary/10 border border-brand-secondary/20 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-brand-secondary">
            <Calculator className="h-3.5 w-3.5 text-brand-accent" />
            <span className="tracking-widest uppercase">Budget Optimization</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
            Consulting Budget Planner
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed font-light">
            Adjust sliders to align infrastructure size, website development scales, and SEO keywords with security. Receive instant estimated transparent pricing profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Inputs Section */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <h3 className="font-display font-bold text-lg text-brand-primary">1. Core Infrastructure Variables</h3>
              
              {/* Endpoint Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-700 font-medium">Secured Network Nodes (Endpoints)</span>
                  <span className="text-brand-secondary font-bold font-mono text-sm">{endpoints} endpoints</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="500"
                  value={endpoints}
                  onChange={(e) => setEndpoints(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>5 nodes</span>
                  <span>500 nodes</span>
                </div>
              </div>

              {/* Cloud VM Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-700 font-medium">Active Cloud Virtual Machines (VMs)</span>
                  <span className="text-brand-secondary font-bold font-mono text-sm">{vms} instances</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={vms}
                  onChange={(e) => setVms(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>0 instances</span>
                  <span>100 instances</span>
                </div>
              </div>

              {/* Optional Web & Digital Marketing Addons */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <h3 className="font-display font-bold text-sm text-brand-primary">2. Web & Marketing Expansion (Optional)</h3>
                
                {/* Web Design Toggle */}
                <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={includeWeb}
                        onChange={(e) => setIncludeWeb(e.target.checked)}
                        className="rounded text-brand-secondary focus:ring-brand-secondary h-4 w-4 border-slate-300"
                      />
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Bespoke Website Design & Dev</span>
                    </label>
                    <span className="text-xs text-brand-secondary font-mono font-bold">$125 / page</span>
                  </div>
                  
                  {includeWeb && (
                    <div className="space-y-2 pt-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Planned Views/Layouts</span>
                        <span className="text-slate-700 font-mono font-semibold">{webPages} pages</span>
                      </div>
                      <input
                        type="range"
                        min="3"
                        max="30"
                        value={webPages}
                        onChange={(e) => setWebPages(parseInt(e.target.value))}
                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                      />
                      <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                        <span>3 pages</span>
                        <span>30 pages</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* SEO & Marketing Toggle */}
                <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={includeSeo}
                        onChange={(e) => setIncludeSeo(e.target.checked)}
                        className="rounded text-brand-secondary focus:ring-brand-secondary h-4 w-4 border-slate-300"
                      />
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Turbo-Rank Organic SEO Suite</span>
                    </label>
                    <span className="text-xs text-brand-secondary font-mono font-bold">$45 / target keyword</span>
                  </div>
                  
                  {includeSeo && (
                    <div className="space-y-2 pt-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Target Keywords & Placements</span>
                        <span className="text-slate-700 font-mono font-semibold">{seoKeywords} keywords</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="100"
                        value={seoKeywords}
                        onChange={(e) => setSeoKeywords(parseInt(e.target.value))}
                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                      />
                      <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                        <span>5 keywords</span>
                        <span>100 keywords</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Support Tier Selection */}
              <div className="space-y-3 pt-2">
                <h3 className="font-display font-bold text-sm text-brand-primary">3. Select Cybersecurity Rigor Level</h3>
                <div className="grid grid-cols-1 gap-3">
                  
                  {/* Standard */}
                  <div
                    onClick={() => setSupportTier("standard")}
                    className={`p-4 rounded-xl border cursor-pointer select-none transition-all ${
                      supportTier === "standard" ? "bg-brand-secondary/10 border-brand-secondary text-brand-primary font-bold shadow-sm" : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-wider font-mono">Standard IT Helpdesk</span>
                      <span className="text-xs text-slate-500 font-mono">1.0x mult</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1.5 font-light">SLA-backed tier-3 helpdesk, hardware configuration, and standard local device support.</p>
                  </div>

                  {/* Premium */}
                  <div
                    onClick={() => setSupportTier("premium")}
                    className={`p-4 rounded-xl border cursor-pointer select-none transition-all ${
                      supportTier === "premium" ? "bg-brand-secondary/10 border-brand-secondary text-brand-primary font-bold shadow-sm" : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-wider font-mono text-brand-secondary">24/7 Managed Cyber Shield</span>
                      <span className="text-xs text-brand-secondary font-mono font-bold">1.4x mult</span>
                    </div>
                    <p className="text-[11px] text-slate-700 mt-1.5 font-light">Adds 24/7 managed detection & threat hunting, active endpoint shielding, global MFA enforcement, and secure VPN routing.</p>
                  </div>

                  {/* Compliance */}
                  <div
                    onClick={() => setSupportTier("compliance")}
                    className={`p-4 rounded-xl border cursor-pointer select-none transition-all ${
                      supportTier === "compliance" ? "bg-brand-secondary/10 border-brand-secondary text-brand-primary font-bold shadow-sm" : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-wider font-mono text-brand-secondary">Compliance Audit Readiness Vault</span>
                      <span className="text-xs text-brand-secondary font-mono font-bold">1.8x mult</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1.5 font-light">Adds continuous automated audits (SOC2, HIPAA, ISO), risk register management, documentation maps, and black-box penetration tests.</p>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Transparent Invoice Receipt Column */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/5 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6">
              
              {/* Receipt Header */}
              <div className="flex items-center space-x-2.5 pb-4 border-b border-slate-100">
                <Receipt className="h-5 w-5 text-brand-secondary animate-pulse" />
                <div>
                  <h3 className="font-display font-bold text-base text-brand-primary">Estimated Invoice Breakdown</h3>
                  <p className="text-[10px] text-slate-400 font-mono uppercase">Calculated in real-time</p>
                </div>
              </div>

              {/* Line Items */}
              <div className="space-y-4 font-mono text-xs">
                
                <div className="flex justify-between text-slate-500">
                  <span>Base Architecture Fee:</span>
                  <span className="text-slate-800 font-bold">${baseFee}</span>
                </div>

                <div className="flex justify-between text-slate-500">
                  <span>Endpoint Support ({endpoints} nodes):</span>
                  <span className="text-slate-800 font-bold">${endpointFee}</span>
                </div>

                <div className="flex justify-between text-slate-500">
                  <span>Cloud Instance Support ({vms} VMs):</span>
                  <span className="text-slate-800 font-bold">${vmFee}</span>
                </div>

                {includeWeb && (
                  <div className="flex justify-between text-slate-500">
                    <span>Web Design & Dev ({webPages} pages):</span>
                    <span className="text-slate-800 font-bold">${webFee}</span>
                  </div>
                )}

                {includeSeo && (
                  <div className="flex justify-between text-slate-500">
                    <span>Turbo-Rank SEO Suite ({seoKeywords} keywords):</span>
                    <span className="text-slate-800 font-bold">${seoFee}</span>
                  </div>
                )}

                <div className="h-[1px] bg-slate-100 my-2" />

                <div className="flex justify-between text-slate-500">
                  <span>Rigor Uplift Multiplier:</span>
                  <span className="text-brand-secondary font-bold">x {multiplier}</span>
                </div>

              </div>

            </div>

            {/* Total Section */}
            <div className="space-y-6 pt-6 border-t border-slate-100 mt-8">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-slate-400 font-mono uppercase">Estimated Monthly:</span>
                <div className="flex items-baseline text-brand-primary">
                  <span className="text-sm font-mono text-brand-secondary font-bold mr-0.5">$</span>
                  <span className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
                    {totalMonthlyFee.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500 font-mono ml-1">/mo</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 text-[10px] text-slate-500 font-mono leading-normal">
                Note: This budget planner represents a predictive estimate based on standard support SLAs. Final pricing is customized during architecture consultation.
              </div>

              <button
                onClick={handleApplyQuote}
                className="w-full flex items-center justify-center space-x-2 bg-brand-secondary hover:bg-brand-primary text-white font-bold text-xs py-3.5 rounded-xl transition-all transform hover:-translate-y-0.5 shadow-md shadow-brand-secondary/15"
              >
                <span>Book Call with This Estimate</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
