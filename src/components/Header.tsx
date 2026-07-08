import React, { useState, useEffect } from "react";
import { Phone, Shield, Mail, Menu, X, Activity } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [threatLevel, setThreatLevel] = useState("SECURE / MONITORING");
  const [threatColor, setThreatColor] = useState("text-emerald-400");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    // Dynamic metrics simulation for realistic digital performance & security vibe
    const levels = [
      { status: "SYSTEMS ACTIVE / 99.99% SECURE ENTERPRISE CLOUD UPTIME", color: "text-emerald-400" },
      { status: "CORE WEB VITALS OPTIMIZED: 99/100 PERFORMANCE INDEX", color: "text-sky-400" },
      { status: "TURBO-RANK SEO ACTIVE: GUEST-POST BACKLINK OUTREACH CAMPAIGNS ONLINE", color: "text-brand-accent" },
    ];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % levels.length;
      setThreatLevel(levels[idx].status);
      setThreatColor(levels[idx].color);
    }, 8000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Studio Showcase", href: "#showcase-slider" },
    { label: "AI Risk Assessor", href: "#assessor" },
    { label: "Selected Work", href: "#portfolio" },
    { label: "Budget Planner", href: "#calculator" },
    { label: "Let's Talk", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Dynamic Security Ticker Banner - Sleek Dark Navy */}
      <div className="bg-brand-navy border-b border-brand-primary/40 text-[11px] py-1.5 px-4 flex justify-between items-center text-slate-300 select-none">
        <div className="flex items-center space-x-2 overflow-hidden truncate">
          <Activity className="h-3.5 w-3.5 text-brand-accent animate-pulse" />
          <span className="font-mono tracking-wider text-slate-400 uppercase text-[10px]">Threat Intelligence:</span>
          <span className={`font-mono font-medium transition-colors duration-500 ${threatColor}`}>
            {threatLevel}
          </span>
        </div>
        <div className="hidden sm:flex items-center space-x-4 font-mono text-[10px]">
          <a href="mailto:support@pcsecure.online" className="flex items-center space-x-1 hover:text-brand-accent transition-colors">
            <Mail className="h-3 w-3" />
            <span>support@pcsecure.online</span>
          </a>
          <span className="text-slate-700">|</span>
          <a href="tel:818-208-7120" className="flex items-center space-x-1 hover:text-brand-accent transition-colors">
            <Phone className="h-3 w-3" />
            <span>818-208-7120</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`px-4 sm:px-8 py-4 flex justify-between items-center transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-md"
            : "bg-white/70 backdrop-blur-sm border-b border-slate-100/30"
        }`}
      >
        {/* Brand Logo */}
        <a href="#" className="flex items-center space-x-2.5 group">
          <div className="bg-gradient-to-tr from-brand-primary to-brand-secondary px-3 py-1.5 rounded-xl shadow-md group-hover:rotate-12 transition-all duration-300 flex items-center justify-center">
            <span className="font-mono text-white text-base font-extrabold leading-none">;</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-brand-primary flex items-center leading-none">
              PC<span className="text-brand-secondary">Secure</span><span className="text-brand-accent font-mono font-bold">;</span>
            </span>
            <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase mt-0.5">
              Enterprise Web, SEO & Security
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs font-semibold uppercase tracking-wider text-slate-750 hover:text-brand-secondary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-accent hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="tel:8182087120"
            className="flex items-center space-x-2 bg-brand-primary hover:bg-brand-secondary text-white px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shadow-sm"
          >
            <Phone className="h-4.5 w-4.5 text-brand-accent animate-pulse" />
            <span>818-208-7120</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-brand-primary transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-sm bg-white border-l border-slate-200 p-6 z-40 shadow-2xl transition-transform duration-300 transform md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-2.5">
            <div className="bg-brand-primary px-2 py-0.5 rounded-lg flex items-center justify-center">
              <span className="font-mono text-white text-xs font-bold leading-none">;</span>
            </div>
            <span className="font-display font-bold text-lg text-brand-primary leading-none">
              PC<span className="text-brand-secondary">Secure</span><span className="text-brand-accent font-mono">;</span>
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-500 hover:text-brand-primary"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-col space-y-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-base font-semibold text-slate-700 hover:text-brand-secondary transition-colors border-b border-slate-100 pb-2 uppercase tracking-wide"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-6 space-y-4 font-mono text-xs text-slate-550">
            <a href="tel:818-208-7120" className="flex items-center space-x-2 hover:text-brand-primary transition-colors">
              <Phone className="h-4 w-4 text-brand-accent" />
              <span>818-208-7120 (Direct Call)</span>
            </a>
            <a href="mailto:support@pcsecure.online" className="flex items-center space-x-2 hover:text-brand-primary transition-colors">
              <Mail className="h-4 w-4 text-brand-secondary" />
              <span>support@pcsecure.online</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
