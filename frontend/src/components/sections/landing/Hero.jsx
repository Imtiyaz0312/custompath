import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  CheckCircle2,
  User,
  Users,
  Target,
  CheckSquare,
  ShieldCheck
} from "lucide-react";
import { heroData } from "../../../data/landing/constants";
import StrategyReportCard from "./StrategyReportCard";

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {

      // --- 1. One-time Reveal Entrance Animations --- //

      // Dashboard fade reveal
      gsap.from(".dashboard-card", {
        opacity: 0,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.2
      });

      // Left floating cards slide in from left to right
      gsap.from(".reveal-left", {
        x: -80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.4
      });

      // Right floating cards slide in from right to left
      gsap.from(".reveal-right", {
        x: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.4
      });

      // Small top cards pop in
      gsap.from(".reveal-small", {
        y: -40,
        opacity: 0,
        scale: 0.8,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.7)",
        delay: 0.6
      });


      // --- 2. Continuous Floating Animation (After reveal) --- //

      gsap.utils.toArray('.float-element').forEach((el, i) => {
        gsap.to(el, {
          y: "+=12",
          rotation: "+=8",
          duration: 3 + (i % 3), // Slight variation in duration
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 1.5, // Start floating after entrance animation finishes
          stagger: 1.5,
        });
      });

    }, containerRef);

    return () => ctx.revert(); // Cleanup GSAP on unmount
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-white pt-16 pb-10 px-4 text-center overflow-hidden para-font min-h-screen"
    >
      {/* Background ambient gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[50%] bg-blue-100/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] bg-blue-200/30 rounded-full blur-[100px]" />
      </div>

      {/* Hero Text Section (With Small Cards) */}
      <div className="relative z-10 max-w-4xl mx-auto -mb-12 md:mb-12">

        {/* --- 3 SMALL CARDS IN TEXT SECTION --- */}
        {/* 1. Calendar "28" */}
        <div className="reveal-small float-element absolute left-[5%] md:left-[5%] top-[-32%] z-0 rotate-[-12deg]">
          <div className="bg-white rounded-2xl shadow-[0_15px_35px_-5px_rgba(0,0,0,0.15)] border border-slate-50 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
            <span className="text-2xl md:text-3xl font-bold text-slate-800">28</span>
          </div>
        </div>

        {/* 2. Dotted Square */}
        <div className="reveal-small float-element absolute right-[10%] md:right-[2%] top-[80%] md:top-[100%] z-0 rotate-[8deg] hidden sm:block">
          <div className="bg-white rounded-2xl shadow-[0_15px_35px_-5px_rgba(0,0,0,0.1)] border border-slate-50 w-12 h-12 md:w-16 md:h-16 p-2 md:p-3 flex flex-wrap gap-1.5 justify-center content-center">
            {[...Array(9)].map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${i === 4 ? 'bg-blue-500' : 'bg-slate-200'}`} />
            ))}
          </div>
        </div>

        {/* 3. Chat Bubble */}
        <div className="reveal-small float-element absolute right-[-3%] md:right-[5%] top-[15%] md:top-[10%] z-0 rotate-[-5deg]">
          <div className="relative bg-white rounded-2xl shadow-[0_15px_35px_-5px_rgba(0,0,0,0.12)] border border-slate-50 w-16 h-12 md:w-20 md:h-16 p-3 md:p-4">
            <div className="w-full h-1 md:h-1.5 bg-slate-200 rounded-full mb-1.5 md:mb-2" />
            <div className="w-2/3 h-1 md:h-1.5 bg-slate-200 rounded-full mb-1.5 md:mb-2" />
            <div className="w-1/2 h-1 md:h-1.5 bg-slate-200 rounded-full" />
            <div className="absolute -bottom-1.5 md:-bottom-2 left-3 md:left-4 w-3 h-3 md:w-4 md:h-4 bg-white border-b border-r border-slate-50 rotate-45" />
            <div className="absolute top-2 left-2 md:top-3 md:left-3 w-1.5 h-1.5 md:w-2 md:h-2 bg-slate-800 rounded-full" />
          </div>
        </div>

        {/* Text Content */}
        <div className="dashboard-card relative z-10">
          <h1 className="text-4xl md:text-5xl text-[#111827] tracking-tight font-medium leading-tight mb-4 heading-font ">
            {heroData.headline1} <span className="text-[#126FE7] heading-font italic">{heroData.headlineAccent}</span>
            <br />
            {heroData.headline2}
          </h1>
          <p className="text-slate-500 para-font text-xs md:text-sm max-w-2xl mx-auto leading-relaxed mt-4 px-4">
            {heroData.subheadline}
          </p>
        </div>
      </div>

      {/* --- INTERACTIVE UI COMPOSITE --- */}
      <div className="relative z-10 w-full max-w-[1000px] mx-auto h-[700px] sm:h-[600px] lg:h-[540px] flex items-start justify-center mt-0 md:mt-12">

        <StrategyReportCard />

        {/* --- FLOATING SURROUNDING CARDS (HIDDEN ON MOBILE, REVEAL IN DESKTOP) --- */}

        {/* 1. Tailor Action Steps (Right - slides from right) */}
        <div className="reveal-right float-element absolute -right-4 top-[8%] w-[300px] bg-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 p-4 z-30 text-left -rotate-3 origin-center hidden md:block">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-orange-400" />
            </div>
            <h3 className="text-sm font-bold text-slate-800">Tailor Action Steps</h3>
          </div>

          <div className="space-y-2">
            {/* Step 1 */}
            <div className="p-2 border border-slate-100 rounded-xl shadow-sm bg-white">
              <div className="flex gap-4">
                <div className="mt-1  text-white bg-green-500 p-1 rounded-lg h-fit"><CheckSquare size={16} /></div>
                <div>
                  <h4 className="text-[12px] font-bold text-slate-800">Prepare for Your Next Steps</h4>
                  <p className="text-[10px] text-slate-500 my-1 leading-relaxed">Strengthen your foundation with a clear plan and the right resources.</p>
                  <p className="text-[8px] text-slate-400 font-medium">Timeframe: 1-2 weeks</p>
                </div>
              </div>
            </div>
            {/* Step 2 */}
            <div className="p-2 border border-slate-100 rounded-xl shadow-sm bg-white">
              <div className="flex gap-4">
                <div className="mt-1 text-white bg-blue-500 p-1 rounded-lg h-fit shrink-0"><CheckSquare size={16} /></div>
                <div>
                  <h4 className="text-[12px] font-bold text-slate-800">Prioritize High-Impact Opportunities</h4>
                  <p className="text-[10px] text-slate-500 my-1 leading-relaxed">Focus on initiatives that drive the greatest results.</p>
                  <p className="text-[9px] text-slate-400 font-medium">Timeframe: 30-60 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Executive Summary (Top Left - slides from left) */}
        <div className="reveal-left  float-element absolute right-0 md:left-[4%] -top-0 w-[240px] bg-white rounded-[20px] shadow-2xl border border-slate-50 p-4 -z-30 rotate-[-6deg] text-left origin-center hidden md:block ">
          <div className="absolute -top-8 -left-6 flex">
            <img src={heroData.personImages[0]} alt="Avatar" className="w-16 h-16 rounded-full border-[5px] border-white shadow-lg object-cover" />
          </div>
          <div className="absolute -top-10 right-0 flex">
            <img src={heroData.personImages[1]} alt="Avatar 2" className="w-16 h-16 rounded-full border-[5px] border-white shadow-lg object-cover" />
          </div>

          <div className="mt-6">
            <h4 className="text-[9px] font-extrabold text-blue-600 tracking-wider mb-2 uppercase">EXECUTIVE SUMMARY</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed mb-4">
              Your primary growth bottleneck is client acquisition. By optimizing your digital presence, you can unlock a 40% increase in qualified leads.
            </p>
            <div className="h-[1px] w-full bg-slate-100 mb-4" />
            <h4 className="text-[9px] font-extrabold text-blue-600 tracking-wider mb-2 uppercase">BUSINESS CONTEXT</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Operating in a highly competitive market requires shifting from generalist services to a specialized niche offering.
            </p>
          </div>
        </div>

        {/* 3. Businessman Image (Bottom Left - slides from left) */}
        <div className="reveal-left float-element absolute max-md:-scale-x-100 right-[-4%] md:left-[8%] bottom-[0%] md:bottom-[4%] w-[200px] bg-white rounded-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] p-2 z-30 !rotate-[8deg] md:!rotate-[-8deg] origin-center  hidden md:block">
          <img
            src={heroData.personImages[2]}
            alt="Business Professional"
            className="w-full h-[220px] object-cover rounded-[20px]"
          />
        </div>

        {/* 5. Avatar bottom right (slides from right) */}
        <div className="reveal-right float-element absolute right-[20%] md:right-[12%] bottom-[12%] md:bottom-[25%] z-40 hidden md:block">
          <img src={heroData.personImages[3]} alt="Reviewer" className="w-20 h-20 rounded-full border-[5px] border-white shadow-xl object-cover" />
        </div>

      </div>
    </section>
  );
}