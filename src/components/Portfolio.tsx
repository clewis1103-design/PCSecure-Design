import { useState } from "react";
import { FolderGit2, ArrowRight, X, TrendingUp, CheckCircle, ShieldAlert, Award } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolio";
import { PortfolioItem } from "../types";

export default function Portfolio() {
  const [filter, setFilter] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ["All", "Security", "Cloud", "IT Support", "Custom Software", "Web Design", "Marketing"];

  const filteredItems = filter === "All"
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter(item => item.category === filter);

  const handleToggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-8 bg-white border-t border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-secondary/10 border border-brand-secondary/20 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-brand-secondary">
            <FolderGit2 className="h-3.5 w-3.5 text-brand-accent" />
            <span className="tracking-widest uppercase">Verified Outcomes</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
            Consulting Case Studies
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed font-light">
            Review actual client infrastructure overhauls, security hardening campaigns, and high-availability cloud deployments engineered by our teams.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setExpandedId(null); // Close any expanded panel on filter change
              }}
              className={`px-4 py-2 text-xs font-mono rounded-xl border transition-all uppercase tracking-wider font-bold ${
                filter === cat
                  ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary shadow-sm"
                  : "bg-white border-slate-200 text-slate-500 hover:border-slate-350 hover:text-slate-750"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-slate-50 border rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${
                  isExpanded ? "border-brand-secondary/60 ring-1 ring-brand-secondary/20 shadow-lg" : "border-slate-200/80 hover:border-slate-300 hover:shadow-md"
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Card Header */}
                  <div className="flex justify-between items-center text-[11px] font-mono font-bold">
                    <span className="text-brand-secondary uppercase tracking-wider">{item.category}</span>
                    <span className="text-slate-400 font-normal">{item.client}</span>
                  </div>

                  {/* Portfolio Card Image Frame */}
                  {item.imageUrl && (
                    <div className="relative rounded-xl overflow-hidden aspect-video border border-slate-200/65 shadow-sm">
                      <img
                        src={item.imageUrl}
                        alt={`${item.client} project mockup`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-slate-950/70 backdrop-blur-sm px-2.5 py-1 rounded-md text-[8px] font-mono font-bold text-white uppercase tracking-widest border border-white/10">
                        Live System
                      </div>
                    </div>
                  )}

                  <h3 className="font-display font-bold text-lg sm:text-xl text-brand-primary group-hover:text-brand-secondary transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light line-clamp-3">
                    {item.description}
                  </p>

                  {/* Quantitative Badges Grid */}
                  <div className="grid grid-cols-3 gap-3 pt-3">
                    {item.metrics.map((m, idx) => (
                      <div key={idx} className="bg-white border border-slate-150 p-2.5 rounded-xl text-center shadow-sm">
                        <span className="block font-display font-bold text-base sm:text-lg text-brand-primary">{m.value}</span>
                        <span className="text-[9px] text-slate-500 font-medium block mt-0.5 leading-tight">{m.label}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Bottom Expansion Link */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <button
                    onClick={() => handleToggleExpand(item.id)}
                    className="text-xs font-mono font-bold text-brand-secondary hover:text-brand-primary transition-colors flex items-center space-x-1"
                  >
                    <span>{isExpanded ? "Minimize Deep Dive" : "View Threat & Solution"}</span>
                    <ArrowRight className={`h-3.5 w-3.5 transform transition-transform ${isExpanded ? "rotate-90 text-brand-primary" : ""}`} />
                  </button>
                  <Award className="h-4 w-4 text-slate-400" />
                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-slate-200 space-y-5 animate-fadeIn text-xs text-left">
                    
                    {/* Threat Overcome */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-brand-accent font-mono uppercase tracking-wider text-[10px] font-bold">
                        <ShieldAlert className="h-4 w-4" />
                        <span>The Threat Gaps Identified:</span>
                      </div>
                      <p className="text-slate-700 font-light leading-relaxed pl-6">
                        {item.threatOvercome}
                      </p>
                    </div>

                    {/* Solution Deployed */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-emerald-600 font-mono uppercase tracking-wider text-[10px] font-bold">
                        <CheckCircle className="h-4 w-4" />
                        <span>PCSecure Engineering Deployment:</span>
                      </div>
                      <p className="text-slate-700 font-light leading-relaxed pl-6">
                        {item.solution}
                      </p>
                    </div>

                    {/* Quick Call Out CTA */}
                    <div className="bg-brand-secondary/5 border border-brand-secondary/15 rounded-xl p-4 flex items-center justify-between mt-2">
                      <div className="space-y-0.5 animate-pulse">
                        <span className="font-bold text-brand-primary block">Need similar outcomes?</span>
                        <p className="text-[10px] text-slate-500 leading-none">Consult our architects to solve equivalent risks.</p>
                      </div>
                      <a
                        href="tel:8182087120"
                        className="bg-brand-secondary text-white text-[10px] font-mono font-bold px-3 py-1.5 rounded-xl hover:bg-brand-primary transition-all shadow-sm"
                      >
                        Call Architect
                      </a>
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
