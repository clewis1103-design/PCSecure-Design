import React, { useState } from "react";
import { Phone, Mail, Calendar, Clock, MapPin, CheckCircle2, ArrowRight, ShieldCheck, MessageSquare } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState<string>("09:30 AM");
  const [day, setDay] = useState<string>("Tomorrow");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState("");
  const [validationError, setValidationError] = useState("");

  const timeSlots = ["09:00 AM", "11:30 AM", "01:30 PM", "04:00 PM"];
  const days = ["Tomorrow", "In 2 Days", "Next Monday"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setValidationError("Please complete all required fields (Name, Phone, and Email).");
      return;
    }

    // Generate random reference code
    const rand = Math.floor(1000 + Math.random() * 9000);
    setRefCode(`SMI-${rand}`);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-8 bg-white border-t border-b border-slate-100 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-150 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-emerald-600">
            <Calendar className="h-3.5 w-3.5 text-emerald-500" />
            <span className="tracking-widest uppercase">Secure Calendar Access</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
            Schedule an Enterprise Consultation
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed font-light">
            Book a digital roadmap appointment with our lead systems engineers & search specialists. Or reach us directly via phone and email lines below.
          </p>
        </div>

        {submitted ? (
          /* Submission Success State Console */
          <div className="bg-slate-50 border border-emerald-500/20 rounded-2xl p-8 max-w-2xl mx-auto text-center space-y-6 shadow-xl animate-scaleUp">
            <div className="w-16 h-16 bg-emerald-55/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
              <ShieldCheck className="h-8 w-8 text-emerald-600 animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-display font-bold text-2xl text-brand-primary">Consultation Booked</h3>
              <p className="text-sm text-slate-600 font-light">
                Thank you, <span className="text-brand-primary font-bold">{name}</span>. Your security assessment review slot is successfully locked.
              </p>
            </div>

            <div className="p-5 bg-white rounded-xl border border-slate-200 max-w-md mx-auto grid grid-cols-2 gap-4 font-mono text-xs text-left shadow-sm">
              <div>
                <span className="text-slate-400 uppercase block text-[10px] font-bold">Reference ID:</span>
                <span className="text-emerald-600 font-bold text-sm">{refCode}</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase block text-[10px] font-bold">Assigned Lead:</span>
                <span className="text-slate-700 font-bold">Senior Systems Architect</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase block text-[10px] font-bold">Selected Day:</span>
                <span className="text-slate-700 font-bold">{day}</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase block text-[10px] font-bold">Scheduled Time:</span>
                <span className="text-slate-700 font-bold">{slot}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed font-light max-w-md mx-auto">
              Our principal team will dial your corporate number (<span className="text-slate-800 font-semibold">{phone}</span>) precisely at the selected slot. Please have any previous audit logs or network diagrams ready for review.
            </p>

            <button
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setPhone("");
                setMessage("");
                setValidationError("");
              }}
              className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 font-mono font-bold text-xs px-4 py-2 rounded-xl transition-colors shadow-sm"
            >
              Book Another Appointment
            </button>
          </div>
        ) : (
          /* Dual Column Contact Panel */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Direct Coordinates Column */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-4">
                <h3 className="font-display font-bold text-xl text-brand-primary">Direct Coordinates</h3>
                <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                  Have an ambitious engineering roadmap or need search traffic growth immediately? Reach out directly via our verified lines. Our systems support desk is active and monitored.
                </p>
              </div>

              {/* Coordinates List */}
              <div className="space-y-4">
                
                {/* Phone Call block */}
                <a
                  href="tel:818-208-7120"
                  className="flex items-center p-4 bg-slate-50 border border-slate-200 hover:border-brand-secondary/40 rounded-xl transition-all group shadow-sm hover:shadow-md"
                >
                  <div className="bg-brand-secondary/10 p-3 rounded-xl mr-4 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5 text-brand-secondary" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] font-mono tracking-widest uppercase font-bold">Verified Corporate Line</span>
                    <h4 className="font-display font-bold text-lg text-brand-primary group-hover:text-brand-secondary transition-colors">
                      818-208-7120
                    </h4>
                  </div>
                </a>

                {/* Email block */}
                <a
                  href="mailto:support@pcsecure.online"
                  className="flex items-center p-4 bg-slate-50 border border-slate-200 hover:border-brand-secondary/40 rounded-xl transition-all group shadow-sm hover:shadow-md"
                >
                  <div className="bg-brand-secondary/10 p-3 rounded-xl mr-4 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5 text-brand-secondary" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] font-mono tracking-widest uppercase font-bold">Encryption Mail support</span>
                    <h4 className="font-display font-bold text-base sm:text-lg text-brand-primary group-hover:text-brand-secondary transition-colors truncate max-w-xs sm:max-w-sm">
                      support@pcsecure.online
                    </h4>
                  </div>
                </a>

                {/* Main Operations Base */}
                <div className="flex items-center p-4 bg-slate-50 border border-slate-200 rounded-xl shadow-sm">
                  <div className="bg-brand-secondary/10 p-3 rounded-xl mr-4">
                    <MapPin className="h-5 w-5 text-brand-secondary" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] font-mono tracking-widest uppercase font-bold">Operations Base</span>
                    <h4 className="font-display font-bold text-sm text-brand-primary">
                      Los Angeles, California, USA
                    </h4>
                  </div>
                </div>

              </div>

              {/* Operating Schedules */}
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-3 font-mono text-xs text-slate-600 shadow-sm">
                <div className="flex items-center space-x-2 text-brand-secondary font-bold uppercase tracking-wider">
                  <Clock className="h-4 w-4" />
                  <span>Operation Hours</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Engineering Response:</span>
                    <span className="text-emerald-600 font-bold">24 / 7 / 365 On-Call</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Helpdesk Support:</span>
                    <span>08:00 AM - 06:00 PM PST</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Appointment Booking Column */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 relative shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <h3 className="font-display font-bold text-lg text-brand-primary pb-3 border-b border-slate-200">
                  Select Consultation Window
                </h3>

                {/* Day selector */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 block">1. Select Target Date</span>
                  <div className="grid grid-cols-3 gap-2">
                    {days.map(d => {
                      const isSel = day === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDay(d)}
                          className={`py-2 px-1 text-xs font-mono font-bold rounded-xl border transition-all ${
                            isSel ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary" : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slot Selector */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 block">2. Select Hour Slot (PST)</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {timeSlots.map(t => {
                      const isSel = slot === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSlot(t)}
                          className={`py-2 px-1 text-xs font-mono font-bold rounded-xl border transition-all ${
                            isSel ? "bg-brand-secondary/10 border-brand-secondary text-brand-secondary" : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="h-[1px] bg-slate-200 my-4" />

                {/* Form fields */}
                <div className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-brand-secondary font-light"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600">Corporate Phone Line</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 818-208-7120"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-brand-secondary font-mono font-light"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Corporate Email</label>
                    <input
                      type="email"
                      required
                      placeholder="support@pcsecure.online"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-brand-secondary font-light"
                    />
                  </div>

                  {/* Message box */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Project / Scope brief (Optional)</label>
                    <div className="relative">
                      <textarea
                        id="message-input"
                        rows={3}
                        placeholder="Detail any high-performance React codebases, organic SEO initiatives, or brand designs you are planning..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-brand-secondary font-light pr-10"
                      />
                      <MessageSquare className="absolute right-3.5 bottom-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                </div>

                {/* Inline error state */}
                {validationError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl p-3 font-mono font-bold">
                    {validationError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-brand-secondary hover:bg-brand-primary text-white font-bold text-xs py-3.5 rounded-xl transition-all transform hover:-translate-y-0.5 shadow-md shadow-brand-secondary/15"
                >
                  <span>Request Corporate Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

              </form>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
