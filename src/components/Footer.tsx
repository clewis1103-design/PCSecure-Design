import React from "react";
import { Shield, Phone, Mail, MapPin, Activity } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#030712] border-t border-slate-800 py-16 px-4 sm:px-8 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        
        {/* Branding division */}
        <div className="md:col-span-3 space-y-4">
          <a href="#" onClick={handleScrollToTop} className="flex items-center space-x-2 group w-fit">
            <div className="bg-gradient-to-tr from-brand-primary to-brand-secondary px-3 py-1 rounded-xl shadow-md group-hover:rotate-12 transition-all">
              <span className="font-mono text-white text-xs font-bold leading-none">;</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-white">
                PC<span className="text-brand-secondary">Secure</span><span className="text-brand-accent font-mono">;</span>
              </span>
              <span className="text-[8px] font-mono tracking-widest text-slate-400 uppercase -mt-0.5 font-bold">
                Enterprise Web, SEO & Security
              </span>
            </div>
          </a>
          <p className="text-slate-350 text-xs leading-relaxed font-light">
            PCSecure delivers high-end custom React engineering, organic SEO keyword growth, conversion-driven brand designs, and high-availability serverless deployments.
          </p>
          <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-mono">
            <Activity className="h-3 w-3 text-emerald-400 animate-pulse" />
            <span>PCSecure Network: Nominal</span>
          </div>
        </div>

        {/* Directory links column 1 */}
        <div className="md:col-span-2 space-y-4 text-xs">
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200">Our Pillars</h4>
          <ul className="space-y-2 font-light text-slate-300">
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Web Design</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">React Engineering</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Search Authority</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Zero-Trust Cloud</a></li>
          </ul>
        </div>

        {/* Directory links column 2 (Web & Marketing) */}
        <div className="md:col-span-2 space-y-4 text-xs">
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200">Creative & Growth</h4>
          <ul className="space-y-2 font-light text-slate-300">
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Figma Layouts</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">API Integrations</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">On-Page PageSpeed</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Conversion Audits</a></li>
          </ul>
        </div>

        {/* Directory links column 3 */}
        <div className="md:col-span-2 space-y-4 text-xs">
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200">Standards</h4>
          <ul className="space-y-2 font-light text-slate-300">
            <li><span className="hover:text-brand-secondary transition-colors cursor-default">99/100 Mobile Speed</span></li>
            <li><span className="hover:text-brand-secondary transition-colors cursor-default">Figma Design Kits</span></li>
            <li><span className="hover:text-brand-secondary transition-colors cursor-default">Serverless Edge CDN</span></li>
            <li><span className="hover:text-brand-secondary transition-colors cursor-default">SLA Support response</span></li>
          </ul>
        </div>

        {/* Contact Coordinates Column */}
        <div className="md:col-span-3 space-y-4 text-xs">
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200">Direct Lines</h4>
          <div className="space-y-3 font-mono text-slate-300">
            <a href="tel:818-208-7120" className="flex items-center space-x-2 hover:text-brand-secondary transition-colors">
              <Phone className="h-3.5 w-3.5 text-brand-secondary" />
              <span>818-208-7120 (Line)</span>
            </a>
            <a href="mailto:support@pcsecure.online" className="flex items-center space-x-2 hover:text-brand-secondary transition-colors">
              <Mail className="h-3.5 w-3.5 text-brand-secondary" />
              <span className="truncate">support@pcsecure.online</span>
            </a>
            <div className="flex items-start space-x-2">
              <MapPin className="h-3.5 w-3.5 text-brand-secondary mt-0.5 flex-shrink-0" />
              <span className="leading-tight">Los Angeles, California, USA</span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 font-mono">
        <p>&copy; {currentYear} PCSecure LLC. All digital blueprints deployed.</p>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <span className="hover:text-slate-300 cursor-default">Quality Commitment</span>
          <span>&middot;</span>
          <span className="hover:text-slate-300 cursor-default">System Status: Active</span>
        </div>
      </div>
    </footer>
  );
}
