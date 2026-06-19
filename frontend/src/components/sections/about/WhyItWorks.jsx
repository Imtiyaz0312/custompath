import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whyItWorksData } from "../../../data/about/constants";

gsap.registerPlugin(ScrollTrigger);

// Added `gsap-bento-card` to easily target all cards on mobile
function BentoCard({ children, gridArea, animClass }) {
  return (
    <div
      className={`gsap-bento-card bg-[#0F1C30] rounded-2xl p-6 md:p-8 flex flex-col will-change-transform ${gridArea} ${animClass}`}
    >
      {children}
    </div>
  );
}

export default function WhyItWorks() {
  const { heading, headingLine2, headingLine3, subheading, cards } = whyItWorksData;
  const { goals, constraintsRight, resources, center, personalized } = cards;
  
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // Initialize GSAP MatchMedia for responsive animations
      let mm = gsap.matchMedia();

      // ─────────────────────────────────────────────────────────────
      // DESKTOP & TABLET ANIMATION (>= 768px): The Puzzle Assembly
      // ─────────────────────────────────────────────────────────────
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        });

        // Header fades up
        tl.from(".gsap-header", { y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" });

        // Center card pops in
        tl.from(".gsap-center", { 
          scale: 0.8, opacity: 0, duration: 0.9, ease: "back.out(1.5)", force3D: true,
        }, "-=0.3");

        // Corners fly in diagonally
        tl.from(".gsap-tl", { x: -60, y: -60, opacity: 0, duration: 0.8, ease: "power3.out", force3D: true }, "-=0.5")
          .from(".gsap-tr", { x: 60, y: -60, opacity: 0, duration: 0.8, ease: "power3.out", force3D: true }, "<")
          .from(".gsap-bl", { x: -60, y: 60, opacity: 0, duration: 0.8, ease: "power3.out", force3D: true }, "<")
          .from(".gsap-br", { x: 60, y: 60, opacity: 0, duration: 0.8, ease: "power3.out", force3D: true }, "<");

        // Inner images zoom out
        tl.from(".gsap-image img", { scale: 1.25, duration: 1.5, ease: "power2.out", stagger: 0.1 }, "-=1");
      });

      // ─────────────────────────────────────────────────────────────
      // MOBILE ANIMATION (< 768px): Clean Vertical Reveal
      // ─────────────────────────────────────────────────────────────
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%", // Trigger slightly later on mobile
          }
        });

        // Header fades up faster
        tl.from(".gsap-header", { y: 30, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power3.out" });

        // Cards cascade in one by one vertically
        tl.from(".gsap-bento-card", {
          y: 50,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15, // Creates the smooth domino effect down the column
          ease: "power3.out",
          force3D: true
        }, "-=0.2");

        // Subtle image zoom
        tl.from(".gsap-image img", { scale: 1.15, duration: 1.2, ease: "power2.out", stagger: 0.1 }, "-=0.6");
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-white font-sans overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="gsap-header heading-font text-3xl md:text-4xl text-[#111827] leading-tight">
            {heading}
            <br />
            {headingLine2}{" "}
            {headingLine3}
          </h2>
          <p className="gsap-header text-[#64748B] text-sm mt-4">{subheading}</p>
        </div>

        {/* Bento grid */}
        <div className="flex lg:max-h-[700px] flex-col gap-6 md:grid md:grid-cols-2 md:grid-rows-3 lg:grid-cols-3 lg:grid-rows-2 md:gap-6">

          {/* Box A — Your Goals (top-left) */}
          <BentoCard animClass="gsap-tl" gridArea="md:col-start-1 md:row-start-1 lg:row-start-1">
            <h3 className="text-white text-xl heading-font mb-3">{goals.title}</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {goals.description}
            </p>
            <div className="gsap-image mt-auto w-full h-30 bg-[#1E293B] rounded-xl overflow-hidden">
              {goals.image && <img src={goals.image} alt={goals.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

          {/* Box C — Your Constraints (top-right) */}
          <BentoCard animClass="gsap-tr" gridArea="md:col-start-1 md:row-start-2 lg:col-start-3 lg:row-start-1">
            <h3 className="text-white text-xl heading-font mb-3">
              {constraintsRight.title}
            </h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {constraintsRight.description}
            </p>
            <div className="gsap-image mt-auto w-full h-30 rounded-xl overflow-hidden">
              {constraintsRight.image && <img src={constraintsRight.image} alt={constraintsRight.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

          {/* Center — Spans 2 rows (The Anchor) */}
          <BentoCard animClass="gsap-center" gridArea="md:col-start-2 md:row-span-2 md:row-start-1 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:col-span-1 items-center text-center !pb-0">
            <h3 className="text-white text-xl heading-font mb-3">{center.title}</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-8 max-w-xs mx-auto">
              {center.description}
            </p>
            <div className="gsap-image w-full h-full rounded-xl overflow-hidden flex !items-end">
              {center.image && <img src={center.image} alt={center.title} className="w-full object-contain" />}
            </div>
          </BentoCard>

          {/* Box B — Your Resources (bottom-left) */}
          <BentoCard animClass="gsap-bl" gridArea="md:col-start-1 md:row-start-3 lg:row-start-2 !pb-0">
            <h3 className="text-white text-xl heading-font mb-3">{resources.title}</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {resources.description}
            </p>
            <div className="gsap-image mt-auto w-full bg-[#1E293B] rounded-t-xl overflow-hidden">
              {resources.image && <img src={resources.image} alt={resources.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

          {/* Box D — Why Personalized Strategy Works (bottom-right) */}
          <BentoCard animClass="gsap-br" gridArea="min-h-[300px] md:col-start-2 md:row-start-3 lg:col-start-3 lg:row-start-2 !pb-0 relative z-10 overflow-hidden">
            <h3 className="text-white text-xl heading-font mb-3">
              {personalized.title}
            </h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {personalized.description}
            </p>
            <div className="gsap-image absolute bottom-0 -z-10 mt-auto w-full h-40 bg-[#1E293B] rounded-t-xl overflow-hidden">
              {personalized.image && <img src={personalized.image} alt={personalized.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  );
}