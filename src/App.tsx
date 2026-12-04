import { SpeedInsights } from '@vercel/speed-insights/react';
import Header from "./components/Header";
import Hero from "./components/Hero";
import ShowcaseSlider from "./components/ShowcaseSlider";
import ServiceModules from "./components/ServiceModules";
import SecurityAssessor from "./components/SecurityAssessor";
import Portfolio from "./components/Portfolio";
import CostCalculator from "./components/CostCalculator";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingChat from "./components/FloatingChat";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-850 flex flex-col font-sans selection:bg-brand-secondary selection:text-white">
      {/* Structural Header Navigation */}
      <Header />

      {/* Main content flow */}
      <main className="flex-grow">
        {/* Cinematic Tech Hero */}
        <Hero />

        {/* Beautiful Interactive Studio Showcase Slider */}
        <ShowcaseSlider />

        {/* Dynamic Sliders and Service Estimations */}
        <ServiceModules />

        {/* Full-Stack Gemini-Powered Security Vulnerability Posture Assessor */}
        <SecurityAssessor />

        {/* Case Studies Case Portfolios */}
        <Portfolio />

        {/* Dynamic Support Budget Cost Estimator */}
        <CostCalculator />

        {/* Booking Consultation and Contact Panel */}
        <ContactSection />
      </main>

      {/* Corporate Coordinate Footer */}
      <Footer />

      {/* Floating Interactive Chat Bubble Support Agent Widget */}
      <FloatingChat />

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
