import React, { useState, useEffect } from "react";
import { ShieldCheck, ShieldAlert, CheckCircle, AlertTriangle, RefreshCw, Layers, ArrowRight, ClipboardList, HelpCircle, Server } from "lucide-react";
import { AssessmentForm, AssessmentResult } from "../types";

const INITIAL_FORM: AssessmentForm = {
  companyName: "",
  industry: "Technology",
  employees: "10-50",
  hasMFA: "no",
  backupFrequency: "none",
  securityTraining: "no",
  hasFirewall: "no",
  complianceNeeds: [],
  additionalInfo: ""
};

const INDUSTRIES = [
  "Technology", "Finance / Banking", "Healthcare / Medical", "Logistics & Transport", "Retail / E-Commerce", "Professional Services", "Manufacturing / Industrial", "Education"
];

const COMPLIANCE_OPTIONS = [
  { id: "SOC2", label: "SOC 2 (Type II)" },
  { id: "HIPAA", label: "HIPAA (Medical PHI)" },
  { id: "PCIDSS", label: "PCI-DSS (Payment Cards)" },
  { id: "ISO27001", label: "ISO 27001 (International)" },
  { id: "GDPR", label: "GDPR / CCPA (Data Privacy)" }
];

export default function SecurityAssessor() {
  const [form, setForm] = useState<AssessmentForm>(INITIAL_FORM);
  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>("");
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Loading animation messages
  useEffect(() => {
    if (!loading) return;
    
    const messages = [
      "Establishing cryptographic secure tunnel...",
      "Analyzing endpoint distribution parameters...",
      "Matching industry compliance requirements...",
      "Scanning input defense parameters for vulnerability gaps...",
      "Synthesizing threat vector scores via Gemini LLM...",
      "Drafting priority remediation roadmap checklists..."
    ];

    setLoadingMessage(messages[0]);
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % messages.length;
      setLoadingMessage(messages[idx]);
    }, 2500);

    return () => clearInterval(interval);
  }, [loading]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (id: string) => {
    setForm(prev => {
      const active = prev.complianceNeeds.includes(id);
      const updated = active
        ? prev.complianceNeeds.filter(c => c !== id)
        : [...prev.complianceNeeds, id];
      return { ...prev, complianceNeeds: updated };
    });
  };

  const handleNextStep = () => {
    if (step === 1 && !form.companyName.trim()) {
      alert("Please specify your Company Name to proceed.");
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        throw new Error("Assessment request failed. Please try again.");
      }

      const data: AssessmentResult = await res.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setResult(null);
    setStep(1);
    setError(null);
  };

  const handleRemediateScroll = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection && result) {
      contactSection.scrollIntoView({ behavior: "smooth" });

      // Prepopulate contact message
      const textElement = document.getElementById("message-input") as HTMLTextAreaElement;
      if (textElement) {
        textElement.value = `I recently ran PCSecure's AI Technology Assessor for ${form.companyName}.
We scored a ${result.riskScore}/100 with a '${result.riskLevel}' Risk Rating.
We would like to book an immediate priority consultation call with your software architects.`;
        textElement.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  };

  // Color mappings for scores
  const getScoreColor = (score: number) => {
    if (score >= 75) return { border: "border-cyber-red", text: "text-cyber-red", bg: "bg-cyber-red/10", label: "Critical" };
    if (score >= 50) return { border: "border-cyber-gold", text: "text-cyber-gold", bg: "bg-cyber-gold/10", label: "High Exposure" };
    if (score >= 30) return { border: "border-cyber-blue", text: "text-cyber-blue", bg: "bg-cyber-blue/10", label: "Medium Risk" };
    return { border: "border-cyber-green", text: "text-cyber-green", bg: "bg-cyber-green/10", label: "Optimized" };
  };

  const scoreTheme = result ? getScoreColor(result.riskScore) : { border: "border-gray-800", text: "text-gray-400", bg: "bg-gray-900", label: "" };

  return (
    <section id="assessor" className="py-20 px-4 sm:px-8 bg-white relative scroll-mt-20 border-b border-slate-100">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-brand-secondary/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-secondary/10 border border-brand-secondary/20 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-brand-secondary">
            <ClipboardList className="h-3.5 w-3.5 text-brand-accent animate-pulse" />
            <span className="tracking-widest uppercase text-[10px]">Strategic AI Diagnostic</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
            AI Technology & SEO Growth Assessor
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed font-light">
            Assess your corporate technology and search exposure instantly. Our custom-trained model analyzes your current stack against elite models from Webstacks, Orbit Media, and American Eagle, providing an actionable roadmap.
          </p>
        </div>

        {/* Loading Terminal Animation */}
        {loading && (
          <div className="bg-brand-primary border border-brand-primary/10 rounded-2xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden min-h-[350px] flex flex-col justify-center items-center text-white">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-secondary to-transparent animate-scanline" />
            <RefreshCw className="h-10 w-10 text-brand-accent animate-spin" />
            <div className="space-y-2 max-w-md">
              <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-widest">Evaluating Risk Profile</h3>
              <p className="font-mono text-sm text-brand-accent">{loadingMessage}</p>
            </div>
            <div className="w-64 bg-white/5 rounded-full h-1">
              <div className="bg-brand-secondary h-1 rounded-full w-[65%] animate-pulse" />
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-brand-accent/10 border border-brand-accent/30 p-6 rounded-2xl text-center space-y-4 shadow-xl">
            <ShieldAlert className="h-10 w-10 text-brand-accent mx-auto animate-bounce" />
            <h3 className="font-display font-bold text-lg text-brand-primary">Analysis Interrupted</h3>
            <p className="text-slate-650 text-sm">{error}</p>
            <button
              onClick={handleReset}
              className="bg-brand-primary hover:bg-brand-secondary px-5 py-2.5 rounded-xl text-xs text-white font-mono font-bold"
            >
              Restart Audit Wizard
            </button>
          </div>
        )}

        {/* Assessment Wizard Form */}
        {!loading && !result && !error && (
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xl">
            
            {/* Step Breadcrumbs */}
            <div className="flex justify-between items-center pb-6 border-b border-slate-200 mb-8 font-mono text-[10px] text-slate-500">
              <div className="flex items-center space-x-2">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 1 ? "bg-brand-secondary text-white" : "bg-slate-200 text-slate-500"}`}>1</span>
                <span className={step === 1 ? "text-brand-primary font-bold" : ""}>Company Profile</span>
              </div>
              <div className="h-[1px] bg-slate-200 flex-1 mx-4" />
              <div className="flex items-center space-x-2">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 2 ? "bg-brand-secondary text-white" : "bg-slate-200 text-slate-500"}`}>2</span>
                <span className={step === 2 ? "text-brand-primary font-bold" : ""}>Access & Training</span>
              </div>
              <div className="h-[1px] bg-slate-200 flex-1 mx-4" />
              <div className="flex items-center space-x-2">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 3 ? "bg-brand-secondary text-white" : "bg-slate-200 text-slate-500"}`}>3</span>
                <span className={step === 3 ? "text-brand-primary font-bold" : ""}>Backup & Standards</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* STEP 1: Company Profile */}
              {step === 1 && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Company Name</label>
                      <input
                        type="text"
                        name="companyName"
                        value={form.companyName}
                        onChange={handleTextChange}
                        placeholder="e.g. Apex Logistical Hubs"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-brand-secondary font-light"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Industry Sector</label>
                      <select
                        name="industry"
                        value={form.industry}
                        onChange={handleTextChange}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-850 focus:outline-none focus:border-brand-secondary"
                      >
                        {INDUSTRIES.map(ind => (
                          <option key={ind} value={ind}>{ind}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Employee Size</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {["1-9 staff", "10-50 staff", "51-200 staff", "201+ staff"].map(size => {
                        const isSel = form.employees === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setForm(prev => ({ ...prev, employees: size }))}
                            className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                              isSel ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary" : "bg-white border-slate-200 text-slate-650 hover:border-slate-350"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-1">
                      <label className="text-xs font-semibold text-slate-700">Contextual Info / Legacy Systems (Optional)</label>
                      <HelpCircle className="h-3.5 w-3.5 text-slate-400" title="Mention if you use any old software, local hard-drives, or have previous security incidents." />
                    </div>
                    <textarea
                      name="additionalInfo"
                      value={form.additionalInfo}
                      onChange={handleTextChange}
                      rows={3}
                      placeholder="e.g. We use legacy terminal servers, have several remote databases on SQL Server 2016, and had a small phishing incident last year."
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-brand-secondary font-light"
                    />
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="group flex items-center space-x-2 bg-brand-secondary hover:bg-brand-primary text-white font-semibold text-xs px-5 py-3 rounded-xl transition-all shadow-md shadow-brand-secondary/15"
                    >
                      <span>Continue Diagnostic</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Active Cyber Defenses */}
              {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="space-y-4">
                    
                    {/* MFA Question */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <div className="max-w-md space-y-1">
                        <h4 className="text-sm font-bold text-brand-primary">Is Multi-Factor Authentication (MFA) fully enforced?</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-light">Enforced across all active staff logins, including corporate email, cloud networks, and remote terminals.</p>
                      </div>
                      <div className="flex space-x-2 mt-3 sm:mt-0">
                        {[{ k: "yes", label: "Full MFA" }, { k: "no", label: "No / Partial" }].map(opt => (
                          <button
                            key={opt.k}
                            type="button"
                            onClick={() => setForm(prev => ({ ...prev, hasMFA: opt.k }))}
                            className={`px-4 py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                              form.hasMFA === opt.k ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary" : "bg-white border-slate-200 text-slate-500"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Firewall Question */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <div className="max-w-md space-y-1">
                        <h4 className="text-sm font-bold text-brand-primary">Is an Edge network firewall active?</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-light">Dedicated hardware or enterprise-tier edge proxy active, filtering incoming port scans and direct database access.</p>
                      </div>
                      <div className="flex space-x-2 mt-3 sm:mt-0">
                        {[{ k: "yes", label: "Active Firewall" }, { k: "no", label: "Unsecured" }].map(opt => (
                          <button
                            key={opt.k}
                            type="button"
                            onClick={() => setForm(prev => ({ ...prev, hasFirewall: opt.k }))}
                            className={`px-4 py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                              form.hasFirewall === opt.k ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary" : "bg-white border-slate-200 text-slate-500"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Staff Awareness Question */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <div className="max-w-md space-y-1">
                        <h4 className="text-sm font-bold text-brand-primary">Do employees undergo Security Training?</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-light">Interactive phishing simulations, cyber awareness training, or security compliance manuals given to staff yearly.</p>
                      </div>
                      <div className="flex space-x-2 mt-3 sm:mt-0">
                        {[{ k: "yes", label: "Staff Trained" }, { k: "no", label: "No Training" }].map(opt => (
                          <button
                            key={opt.k}
                            type="button"
                            onClick={() => setForm(prev => ({ ...prev, securityTraining: opt.k }))}
                            className={`px-4 py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                              form.securityTraining === opt.k ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary" : "bg-white border-slate-200 text-slate-500"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  <div className="flex justify-between pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="text-xs font-mono font-bold text-slate-500 hover:text-brand-primary transition-colors"
                    >
                      &larr; Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="group flex items-center space-x-2 bg-brand-secondary hover:bg-brand-primary text-white font-semibold text-xs px-5 py-3 rounded-xl transition-all shadow-md"
                    >
                      <span>Next: Compliance & Backups</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Disaster Recovery & Compliance Goals */}
              {step === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  
                  <div className="space-y-5">
                    
                    {/* Backup Cadence */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-750">How frequently is critical business data backed up?</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { k: "daily", label: "Daily Snapshot" },
                          { k: "weekly", label: "Weekly Schedule" },
                          { k: "monthly", label: "Monthly Capture" },
                          { k: "none", label: "No Backup / Manual" }
                        ].map(backup => {
                          const isSel = form.backupFrequency === backup.k;
                          return (
                            <button
                              key={backup.k}
                              type="button"
                              onClick={() => setForm(prev => ({ ...prev, backupFrequency: backup.k }))}
                              className={`py-3 px-2 rounded-xl border text-xs font-bold transition-all ${
                                isSel ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary" : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                              }`}
                            >
                              {backup.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Target Compliance Frameworks */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-750">Target Industry Compliance standards (Select all that apply)</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {COMPLIANCE_OPTIONS.map(opt => {
                          const isSel = form.complianceNeeds.includes(opt.id);
                          return (
                            <div
                              key={opt.id}
                              onClick={() => handleCheckboxChange(opt.id)}
                              className={`flex items-center space-x-3 p-3 rounded-xl border cursor-pointer select-none transition-all ${
                                isSel ? "bg-brand-secondary/10 border-brand-secondary/60 text-brand-primary font-bold" : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
                              }`}
                            >
                              <div className={`w-4 h-4 rounded flex items-center justify-center border ${isSel ? "border-brand-secondary bg-brand-secondary" : "border-slate-300 bg-transparent"}`}>
                                {isSel && <span className="text-[10px] text-white font-extrabold">✓</span>}
                              </div>
                              <span className="text-xs font-mono font-medium">{opt.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  <div className="flex justify-between pt-6 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="text-xs font-mono font-bold text-slate-500 hover:text-brand-primary transition-colors"
                    >
                      &larr; Back
                    </button>
                    <button
                      type="submit"
                      className="flex items-center space-x-2 bg-brand-accent hover:bg-brand-accent/90 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-all transform hover:-translate-y-0.5 shadow-md shadow-brand-accent/20"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>Synthesize Cyber Risk Report</span>
                    </button>
                  </div>

                </div>
              )}

            </form>
          </div>
        )}

        {/* RESULTS SCREEN */}
        {!loading && result && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Header / Score Gauge section */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-secondary/5 rounded-full blur-3xl pointer-events-none" />
              
              {/* Radial Gauge */}
              <div className="md:col-span-4 flex flex-col items-center justify-center text-center">
                <div className={`w-32 h-32 rounded-full border-4 ${scoreTheme.border} ${scoreTheme.bg} flex flex-col items-center justify-center relative shadow-lg bg-white`}>
                  <span className="text-slate-500 text-[10px] font-mono tracking-widest uppercase font-semibold">RISK SCORE</span>
                  <span className={`font-display font-bold text-4xl mt-0.5 ${scoreTheme.text}`}>{result.riskScore}</span>
                  <span className="text-slate-500 text-[10px] font-mono font-semibold">/ 100</span>
                </div>
                <div className={`mt-4 px-3 py-1.5 rounded-full text-xs font-mono font-bold ${scoreTheme.bg} ${scoreTheme.text} border ${scoreTheme.border}/30`}>
                  {result.riskLevel} Threat Rating
                </div>
              </div>

              {/* Executive Summary Text */}
              <div className="md:col-span-8 space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs text-brand-secondary uppercase tracking-widest font-bold">Audit Executive Summary</span>
                  <span className="text-slate-300">|</span>
                  <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">{form.companyName}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-brand-primary">PCSecure Architect Architecture Opinion</h3>
                <p className="text-slate-650 text-xs sm:text-sm leading-relaxed font-light">
                  {result.executiveSummary}
                </p>
              </div>
            </div>

            {/* Identified Vulnerabilities Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="h-4 w-4 text-brand-accent animate-bounce" />
                <h3 className="font-display font-bold text-lg text-brand-primary">Active Vulnerabilities Identified</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.vulnerabilities.map((vuln, i) => {
                  let badgeCol = "bg-brand-accent/10 text-brand-accent border-brand-accent/20";
                  if (vuln.severity === "Medium") badgeCol = "bg-cyber-gold/10 text-cyber-gold border-cyber-gold/20";
                  if (vuln.severity === "Low") badgeCol = "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20";

                  return (
                    <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors flex flex-col justify-between shadow-sm">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="font-display font-bold text-sm text-brand-primary">{vuln.title}</h4>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold border uppercase tracking-wider ${badgeCol}`}>
                            {vuln.severity}
                          </span>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed font-light">{vuln.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recommendations Strategic Roadmap */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center space-x-2 pb-4 border-b border-slate-100">
                <Layers className="h-5 w-5 text-brand-secondary" />
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-primary">Prioritized Remediation Roadmap</h3>
                  <p className="text-xs text-slate-500 font-light">Your tactical phases organized by threat criticality.</p>
                </div>
              </div>

              <div className="space-y-6">
                {result.recommendations.map((rec, i) => {
                  let phaseColor = "text-brand-accent bg-brand-accent/10 border-brand-accent/20";
                  if (rec.priority === "Phase 1") phaseColor = "text-cyber-gold bg-cyber-gold/10 border-cyber-gold/20";
                  if (rec.priority === "Phase 2") phaseColor = "text-brand-secondary bg-brand-secondary/10 border-brand-secondary/20";

                  return (
                    <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start pb-6 border-b border-slate-100 last:pb-0 last:border-0">
                      
                      <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
                        <span className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border uppercase tracking-wider ${phaseColor}`}>
                          {rec.priority}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Priority</span>
                      </div>

                      <div className="md:col-span-9 space-y-3">
                        <h4 className="font-display font-bold text-sm text-brand-primary">{rec.title}</h4>
                        <div className="space-y-2">
                          {rec.steps.map((step, sIdx) => (
                            <div key={sIdx} className="flex items-start text-xs text-slate-600">
                              <span className="text-brand-secondary mr-2 font-bold">▪</span>
                              <span className="font-light">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Strategic Consultation CTA Panel - Beautiful Dark Navy Gradient Card */}
            <div className="bg-gradient-to-br from-brand-primary to-brand-navy border border-brand-primary/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl text-white">
              <div className="space-y-2 text-center sm:text-left">
                <h4 className="font-display font-bold text-lg text-white">Remediate Gaps with PCSecure</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light max-w-md">Schedule a priority diagnostic call. Our veteran systems engineers can assist with implementing these roadmap steps and boosting your Core Web Vitals.</p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
                <button
                  onClick={handleRemediateScroll}
                  className="bg-brand-accent hover:bg-brand-accent/90 hover:scale-[1.01] text-white font-bold text-xs px-6 py-3 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-lg shadow-brand-accent/20"
                >
                  <span>Remediate Risk Portfolio</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={handleReset}
                  className="bg-brand-navy/60 hover:bg-brand-navy border border-white/10 text-slate-350 text-xs font-mono px-4 py-3 rounded-xl transition-all"
                >
                  Restart Diagnostic Wizard
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
