import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, ShieldCheck, Sparkles, Loader2, ArrowRight } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "support";
  text: string;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  { text: "Web Engineering Help", prompt: "How can PCSecure help our startup design and build high-performance React web clients?" },
  { text: "Turbo-Rank SEO Suite", prompt: "Tell me more about PCSecure's Turbo-Rank SEO keyword ranking programs." },
  { text: "Figma Brand Design", prompt: "How does your creative design sprint translate brand values into high-converting Figma assets?" },
  { text: "Custom Project Quote", prompt: "I need a custom software development, brand design, and search growth quote." }
];

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "support",
      text: "Hello! Welcome to PCSecure Support. I am your automated Technology & Growth Assistant. How can I help you engineer, design, or rank your business assets today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of messages container
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
    }
  }, [messages, isOpen, isTyping]);

  // Open chat bubble after a short delay to invite engagement
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setHasUnread(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/support-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Chat server error");
      }

      const data = await response.json();
      
      const supportMessage: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "support",
        text: data.reply || "Thank you for your message. An engineer will follow up shortly.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, supportMessage]);
    } catch (err) {
      console.error("Support chat request failed:", err);
      // Fallback response
      const errorMessage: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "support",
        text: "I apologize, but our support network is experiencing heavy load. Please call us directly at 818-208-7120 or email support@pcsecure.online for immediate assistance.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div id="floating-support-chat" className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {/* Chat Window Panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mb-4 w-[360px] sm:w-[400px] h-[520px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col"
          >
            {/* Header branding */}
            <div className="bg-brand-primary p-4 text-white flex items-center justify-between shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-secondary/10 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex items-center space-x-3 z-10">
                <div className="bg-brand-secondary/30 p-2 rounded-lg border border-brand-secondary/20">
                  <ShieldCheck className="h-5 w-5 text-brand-accent animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm tracking-wide leading-none flex items-center gap-1.5">
                    PCSecure Support <Sparkles className="h-3 w-3 text-brand-accent" />
                  </h3>
                  <div className="flex items-center space-x-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">
                      Agent Online
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
                aria-label="Minimize support window"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Conversation Flow */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-light">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-sm shadow-sm border ${
                      m.sender === "user"
                        ? "bg-brand-secondary text-white border-brand-secondary"
                        : "bg-white text-slate-800 border-slate-200"
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                    <span
                      className={`text-[9px] font-mono block mt-1.5 text-right ${
                        m.sender === "user" ? "text-blue-100" : "text-slate-400"
                      }`}
                    >
                      {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-500 border border-slate-200 rounded-2xl p-3.5 text-sm shadow-sm flex items-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin text-brand-secondary" />
                    <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">
                      Engineer is responding...
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Chips (visible when history is clean/short) */}
            {messages.length === 1 && !isTyping && (
              <div className="p-3 bg-white border-t border-slate-100 grid grid-cols-2 gap-2">
                {QUICK_PROMPTS.map((qp, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(qp.prompt)}
                    className="text-left text-[11px] font-semibold text-brand-primary bg-slate-50 hover:bg-brand-secondary hover:text-white p-2 rounded-xl border border-slate-200 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <span>{qp.text}</span>
                      <ArrowRight className="h-3 w-3 opacity-60 ml-1 shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Input Submission Footer */}
            <form onSubmit={handleFormSubmit} className="p-3 bg-white border-t border-slate-100 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your engineering, SEO, or design query..."
                className="flex-grow bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition-all"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="bg-brand-secondary hover:bg-brand-primary disabled:bg-slate-100 text-white p-2.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
            
            <div className="bg-slate-50 border-t border-slate-100 py-1.5 px-3 flex justify-between items-center text-[9px] font-mono text-slate-400 uppercase tracking-widest">
              <span>Security Audited System</span>
              <span className="flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
                SSL Active
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Bubble Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-gradient-to-tr from-brand-primary to-brand-secondary text-white p-4.5 rounded-full shadow-2xl hover:shadow-brand-secondary/20 transition-all duration-300 border border-white/10 flex items-center justify-center cursor-pointer group"
        aria-label="Toggle live inquiry support"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <MessageSquare className="h-6 w-6" />
            
            {/* Unread Alert Glow Notification Indicator */}
            {hasUnread && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-accent text-[9px] font-mono font-bold items-center justify-center text-white">
                  1
                </span>
              </span>
            )}
            
            {/* Soft Hover Tooltip */}
            <span className="absolute right-16 bg-brand-primary text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md border border-white/5 pointer-events-none">
              Consult with AI Support
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}
