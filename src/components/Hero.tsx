import { useState } from "react";
import { ShieldCheck, Cpu, ArrowRight, ShieldAlert, Wifi, Monitor, Terminal, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const [heroTab, setHeroTab] = useState<"design" | "terminal">("design");

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const statItems = [
    { value: "+142%", label: "Avg Conversion Lift" },
    { value: "100%", label: "Page 1 SEO Keywords" },
    { value: "0ms", label: "Failover Down-Time" },
    { value: "99/100", label: "Core Web Vitals Speed" }
  ];

  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 px-4 sm:px-8 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 overflow-hidden border-b border-slate-100">
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0e1b4f05_1px,transparent_1px),linear-gradient(to_bottom,#0e1b4f05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Futuristic Ambient Glowing Orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Typographic Content Column */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-brand-secondary/10 border border-brand-secondary/20 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold text-brand-secondary w-fit">
            <ShieldCheck className="h-4 w-4 text-brand-accent animate-pulse" />
            <span className="tracking-widest uppercase">Elite Web Development, SEO & Cloud Infrastructure</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-brand-primary tracking-tight leading-[1.1] text-balance">
            High-Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-accent">Digital Platforms</span> & Enterprise Shielding
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
            We engineer websites that generate lead volume, organic search authority, and secure cloud uptime. Combining the conversion-driven SEO systems of Orbit Media, the high-performance React architectures of Webstacks, and the robust enterprise scaling of American Eagle.
          </p>

          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
            <button
              onClick={() => scrollToSection("assessor")}
              className="group flex items-center justify-center space-x-2 bg-brand-secondary hover:bg-brand-primary text-white font-medium px-6 py-3.5 rounded-xl transition-all transform hover:-translate-y-0.5 shadow-md shadow-brand-secondary/25 cursor-pointer"
            >
              <span>Launch Site & SEO Planner</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium px-6 py-3.5 rounded-xl transition-all flex items-center justify-center shadow-sm cursor-pointer"
            >
              Explore Services
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200">
            {statItems.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-display font-bold text-2xl sm:text-3xl text-brand-primary">{stat.value}</span>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Diagnostic Display Column */}
        <div className="lg:col-span-5 relative">
          
          {/* Tab Switcher */}
          <div className="flex space-x-1 mb-4 bg-slate-200/80 p-1 rounded-xl w-fit border border-slate-300 shadow-inner">
            <button
              onClick={() => setHeroTab("design")}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                heroTab === "design"
                  ? "bg-white text-brand-secondary shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Monitor className="h-3.5 w-3.5 text-brand-secondary" />
              <span>UI/UX Showcase</span>
            </button>
            <button
              onClick={() => setHeroTab("terminal")}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                heroTab === "terminal"
                  ? "bg-white text-brand-secondary shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Terminal className="h-3.5 w-3.5 text-brand-secondary" />
              <span>Live Sec Terminal</span>
            </button>
          </div>

          <div className="bg-brand-primary border border-brand-primary/10 rounded-2xl p-5 shadow-2xl relative overflow-hidden select-none text-white min-h-[380px] flex flex-col justify-between">
            {heroTab === "design" ? (
              <div className="space-y-4 flex flex-col justify-between h-full">
                {/* Figma Design System View */}
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3 font-mono text-[10px] text-slate-400">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="ml-2 text-slate-300">branding_concept_v2.figma</span>
                    </div>
                    <span className="text-brand-accent font-mono font-bold tracking-wider">EXPORT READY</span>
                  </div>

                  {/* Simulated Figma canvas frame */}
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-white/10 shadow-lg group">
                    <img
                      src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
                      alt="Brand Design layout Figma preview"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Embedded spec tag */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                      <span className="text-[8px] font-mono font-bold bg-brand-secondary/90 text-white px-2 py-0.5 rounded border border-white/10 uppercase tracking-widest">
                        High-Fidelity Vector
                      </span>
                      <span className="text-[8px] font-mono font-bold bg-emerald-600/90 text-white px-2 py-0.5 rounded border border-white/10 uppercase tracking-widest">
                        React Responsive
                      </span>
                    </div>
                  </div>
                </div>

                {/* Technical Design specs */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-[10px] font-mono">
                  <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                    <span className="text-slate-400 block text-[8px] uppercase tracking-wider font-bold">Aesthetic Palettes</span>
                    <span className="text-emerald-400 font-semibold">Slate Light + Sapphire</span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                    <span className="text-slate-400 block text-[8px] uppercase tracking-wider font-bold">Typography System</span>
                    <span className="text-brand-accent font-semibold">Space Grotesk & Inter</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5 font-mono text-xs flex flex-col justify-between h-full">
                <div>
                  {/* Window bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4 font-mono text-[10px] text-slate-400">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-accent/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-cyber-gold/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-cyber-green/80" />
                      <span className="ml-2 text-slate-300">pcsecure_headless_builder.sh</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="text-emerald-400 font-bold uppercase tracking-widest text-[9px]">Build Success</span>
                    </div>
                  </div>

                  <div className="flex items-start justify-between text-slate-400">
                    <span>[HEADLESS-DEPLOY-ACTIVE]</span>
                    <span className="text-slate-500">Live Telemetry</span>
                  </div>
                  
                  <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl border border-white/10 mt-2">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-slate-200 font-medium">React 18 & Vite Frontend</span>
                    </div>
                    <span className="text-emerald-400 text-[10px] bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20 uppercase font-bold tracking-widest">99/100 Speed</span>
                  </div>

                  <div className="p-3 bg-brand-navy border border-white/5 rounded-xl space-y-2 text-[11px] mt-2">
                    <div className="flex justify-between text-slate-300">
                      <span>Serverless Edge CDN:</span>
                      <span className="text-emerald-400 font-bold">100% Active</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Google Crawl Optimization:</span>
                      <span className="text-sky-400 font-semibold">JSON-LD Schemas Live</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Page Time-to-First-Byte:</span>
                      <span className="text-brand-accent font-semibold">0.12 seconds</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1 mt-1">
                      <div className="bg-brand-secondary h-1 rounded-full w-[99%]" />
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 space-y-1 mt-2">
                    <p>&gt; run_lighthouse_audit --target=production</p>
                    <p className="text-emerald-400">&gt;&gt; OK: Performance 99 | Accessibility 100 | Best Practices 100 | SEO 100.</p>
                  </div>
                </div>

                {/* Action Promo */}
                <div 
                  onClick={() => scrollToSection("assessor")} 
                  className="mt-2 bg-gradient-to-r from-brand-secondary/20 to-transparent p-3 rounded-xl border border-brand-secondary/30 flex justify-between items-center cursor-pointer hover:border-brand-secondary/50 transition-colors"
                >
                  <div>
                    <h4 className="text-white text-xs font-semibold">Ready to scale your search traffic?</h4>
                    <p className="text-slate-300 text-[10px]">Create your custom growth plan in 2 mins</p>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-brand-accent animate-bounce" />
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
