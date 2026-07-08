import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Play, Pause, ExternalLink, ArrowRight, Sparkles, Check } from "lucide-react";

interface SlideItem {
  id: string;
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  tag: string;
  accentClass: string;
  borderClass: string;
  textAccent: string;
  stats: { label: string; value: string }[];
  bullets: string[];
}

const SLIDES: SlideItem[] = [
  {
    id: "website-design",
    category: "Bespoke Web Design",
    title: "Conversion-Focused Corporate Interfaces & Systems",
    description: "We design websites specifically optimized to generate qualified leads and enterprise sales pipelines. Employing collaborative Figma design tokens, user journey testing, and high-fidelity clickable mockups.",
    imageUrl: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&w=1200&q=80",
    tag: "UI/UX & Brand Design",
    accentClass: "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20",
    borderClass: "border-brand-secondary/30",
    textAccent: "text-brand-secondary",
    stats: [
      { label: "Pipeline Conversion Boost", value: "+142%" },
      { label: "Custom Design Blueprints", value: "8-30 Pages" },
      { label: "Interactive Prototype", value: "Figma-Ready" }
    ],
    bullets: [
      "Pixel-perfect responsive screen templates",
      "Unified B2B component kits and visual guides",
      "Heatmap-researched navigation architectures"
    ]
  },
  {
    id: "web-development",
    category: "Headless React Engineering",
    title: "High-Performance Speed & Headless Tech Stacks",
    description: "We code blazing fast frontends with React 18, Vite, and Tailwind. By decoupling backend content delivery from client presentation layers, we guarantee ultra-low latency.",
    imageUrl: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80",
    tag: "Next-Gen Engineering",
    accentClass: "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20",
    borderClass: "border-brand-secondary/30",
    textAccent: "text-brand-secondary",
    stats: [
      { label: "Core Web Vitals Speed Score", value: "99/100" },
      { label: "React View Scalability", value: "Infinite" },
      { label: "Global Edge CDN Delivery", value: "0ms Delay" }
    ],
    bullets: [
      "Modular components with strict TypeScript types",
      "Clean, modern, highly performant React hooks",
      "Optimized build assets with zero legacy weight"
    ]
  },
  {
    id: "seo-marketing",
    category: "Organic SEO & Search Authority",
    title: "Sustained Organic Search Domination & Competitor Gap Injections",
    description: "We build high-trust ranking profiles with PageSpeed tuning, structured JSON-LD microdata, and persistent contextual guest-post placement on premium publications.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    tag: "Search Authority",
    accentClass: "bg-emerald-50 text-emerald-600 border-emerald-200",
    borderClass: "border-emerald-300",
    textAccent: "text-emerald-600",
    stats: [
      { label: "Organic Clicks Increase", value: "+324%" },
      { label: "Target Focused Keywords", value: "Up to 100" },
      { label: "Paid Acq. Ad Spend Saved", value: "48% Saved" }
    ],
    bullets: [
      "Rigorous competitor keyword gap analysis",
      "Fully structured schema for rich snippet insertions",
      "High-authority editorial guest post placements"
    ]
  },
  {
    id: "managed-it",
    category: "Enterprise Cloud & Security",
    title: "Zero-Trust Infrastructure & Managed IT Architectures",
    description: "We design secure container networks, enforce hardware MFA access rules, and support your teams with guaranteed under-10-minute helpdesk SLAs.",
    imageUrl: "https://images.unsplash.com/photo-1551808525-51a94da548ce?auto=format&fit=crop&w=1200&q=80",
    tag: "Managed Cloud Architecture",
    accentClass: "bg-indigo-50 text-indigo-600 border-indigo-200",
    borderClass: "border-indigo-300",
    textAccent: "text-indigo-600",
    stats: [
      { label: "Priority Helpdesk Response SLA", value: "<10 Min" },
      { label: "Active Endpoint Nodes", value: "50-500" },
      { label: "VPC Availability SLA", value: "99.99%" }
    ],
    bullets: [
      "SOC 2 compliance logs and HIPAA data controls",
      "Immutable multi-region backup replication databases",
      "Mobile Device Management (MDM) endpoint configurations"
    ]
  }
];

export default function ShowcaseSlider() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [direction, setDirection] = useState<number>(0); // -1 for left, 1 for right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % SLIDES.length);
      }, 7000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const handlePrev = () => {
    setIsPlaying(false);
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const selectSlide = (index: number) => {
    setIsPlaying(false);
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const currentSlide = SLIDES[activeIndex];

  const handleScrollToCalculator = () => {
    const target = document.getElementById("calculator");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="showcase-slider" className="py-20 bg-slate-50 border-b border-slate-200/80 relative overflow-hidden">
      {/* Visual Ambient Details */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 bg-brand-secondary/10 border border-brand-secondary/20 px-3 py-1 rounded-full text-[10px] font-mono font-bold text-brand-secondary w-fit uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 text-brand-accent animate-spin" />
              <span>Interactive Showcase</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
              PCSecure Semicolon-Style Studio Showcase
            </h2>
            <p className="text-slate-600 max-w-2xl text-sm leading-relaxed font-light">
              We merge pixel-perfect creative aesthetics with heavy-duty secure infrastructure. Toggle our live interactive showcase to see design layouts and technical results.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex items-center space-x-3 self-start md:self-auto bg-white border border-slate-200 p-2 rounded-xl shadow-sm">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors"
              title={isPlaying ? "Pause autoplay" : "Play autoplay"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 text-brand-secondary" />}
            </button>
            <div className="h-4 w-[1px] bg-slate-200" />
            <button
              onClick={handlePrev}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-700 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-600 select-none px-1">
              0{activeIndex + 1} / 0{SLIDES.length}
            </span>
            <button
              onClick={handleNext}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-700 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Slider Container */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden min-h-[500px] lg:min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
          
          {/* Active Progress Indicator Line */}
          {isPlaying && (
            <motion.div 
              key={`progress-${activeIndex}`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 7, ease: "linear" }}
              className="absolute top-0 left-0 h-1 bg-gradient-to-r from-brand-secondary to-brand-accent z-20"
            />
          )}

          {/* Left Text Column */}
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-8 relative bg-white z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Category Tag */}
                <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold ${currentSlide.accentClass} border`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary" />
                  <span>{currentSlide.category}</span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-primary tracking-tight leading-snug">
                  {currentSlide.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {currentSlide.description}
                </p>

                {/* Bullet Highlights */}
                <ul className="space-y-2 pt-2">
                  {currentSlide.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                      <div className="mt-0.5 bg-emerald-50 p-0.5 rounded-full text-emerald-600 border border-emerald-150">
                        <Check className="h-3 w-3" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Action Trigger Row */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <button
                onClick={handleScrollToCalculator}
                className="group flex items-center space-x-2 text-xs font-bold text-brand-secondary uppercase tracking-wider hover:text-brand-primary transition-colors"
              >
                <span>Customize This Service Scale</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-brand-accent" />
              </button>
            </div>
          </div>

          {/* Center Graphic & Picture Column */}
          <div className="lg:col-span-7 bg-slate-900 relative min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] overflow-hidden group">
            {/* Visual Grid Layer overlay on top of slide */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none z-10" />
            
            {/* Dark vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20 z-10 pointer-events-none" />

            {/* Smooth Slide Transition Container */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.imageUrl}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <img
                  src={currentSlide.imageUrl}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover group-hover:scale-105 duration-10000 transition-transform ease-out"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </AnimatePresence>

            {/* Float Overlay Stats Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`stats-${currentSlide.id}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="absolute bottom-6 left-6 right-6 z-15 bg-slate-950/80 backdrop-blur-md border border-white/10 p-5 rounded-xl shadow-2xl"
              >
                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold">
                    ESTIMATED LAUNCH SCOPE & OUTCOMES
                  </span>
                  <span className="text-[10px] font-mono text-brand-accent bg-brand-secondary/20 px-2 py-0.5 rounded border border-brand-secondary/30">
                    SLA CONFIRMED
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {currentSlide.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="flex flex-col">
                      <span className="font-display font-extrabold text-white text-base sm:text-xl">
                        {stat.value}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400 uppercase mt-0.5 leading-tight">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom Slide Nav Toggles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {SLIDES.map((slide, sIdx) => (
            <button
              key={slide.id}
              onClick={() => selectSlide(sIdx)}
              className={`text-left p-4 rounded-xl border transition-all ${
                activeIndex === sIdx
                  ? "bg-white border-brand-secondary shadow-md ring-1 ring-brand-secondary"
                  : "bg-white/60 border-slate-200 hover:bg-white hover:border-slate-350"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-mono font-bold tracking-wider uppercase ${activeIndex === sIdx ? "text-brand-secondary" : "text-slate-400"}`}>
                  STAGE 0{sIdx + 1}
                </span>
                {activeIndex === sIdx && (
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-ping" />
                )}
              </div>
              <p className="font-display font-bold text-xs text-brand-primary mt-1 line-clamp-1">
                {slide.category}
              </p>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
