import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { howItWorksData } from "../../../data/about/constants";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function Step({ step }) {
  return (
    <div className="gsap-step">
      <h3 className="text-white text-lg sub-heading-font font-semibold mb-1.5">
        <span className="text-[#3B82F6]">{step.id} —</span> {step.title}
      </h3>
      <p className="text-[#94A3B8] text-sm leading-relaxed">{step.description}</p>
    </div>
  );
}

export default function HowItWorks() {
  const { heading, subheading, steps, image, cardTitle, cardDescription } = howItWorksData;
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // 1. Header & Subheader animation
      gsap.from(".gsap-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // Triggers when top of section hits 80% of viewport
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2, // Delays the subheading slightly
        ease: "power3.out",
      });

      // 2. Steps Stagger Animation (Slide in from left)
      gsap.from(".gsap-step", {
        scrollTrigger: {
          trigger: ".gsap-steps-container",
          start: "top 85%",
        },
        x: -40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15, // Cascades the steps one by one
        ease: "back.out(1.2)", // Gives a slight bounce effect
      });

      // 3. Right Side Image Composition (Timeline for sequenced animation)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".gsap-image-composition",
          start: "top 75%",
        }
      });

      // Blue block slides in from top right and scales up
      tl.from(".gsap-block-blue", { 
        x: 60, 
        y: -40, 
        opacity: 0, 
        scale: 0.8, 
        duration: 0.7, 
        ease: "power3.out" 
      })
      // Dark block slides in from bottom left
      .from(".gsap-block-dark", { 
        x: -60, 
        y: 40, 
        opacity: 0, 
        scale: 0.8, 
        duration: 0.7, 
        ease: "power3.out" 
      }, "-=0.5") // Overlaps the previous animation by 0.5s
      // Main card floats up and subtly rotates into place
      .from(".gsap-card", { 
        y: 60, 
        opacity: 0, 
        rotationY: -15, // Subtle 3D effect 
        transformPerspective: 1000,
        duration: 0.9, 
        ease: "power4.out" 
      }, "-=0.4");

    }, sectionRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#0F1C30] pt-4 pb-28 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left — process content */}
        <div>
          <h2 className="gsap-header heading-font text-3xl md:text-4xl text-white uppercase tracking-wide mb-3">
            {heading}
          </h2>
          <p className="gsap-header text-[#94A3B8] text-sm mb-10">{subheading}</p>

          <div className="gsap-steps-container space-y-8">
            {steps.map((step) => (
              <Step key={step.id} step={step} />
            ))}
          </div>
        </div>

        {/* Right — layered image composition */}
        <div className="gsap-image-composition relative w-full max-w-[500px] mx-auto mt-12 lg:mt-0 perspective-1000">
          
          {/* Back block 1 — Blue accent (offset right) */}
          <div className="gsap-block-blue absolute top-[10%] -right-2 sm:right-[6%] w-[70%] h-[60%] bg-[#3B82F6] rounded-[24px] z-0" />

          {/* Back block 2 — Dark/gray accent (offset bottom-left) */}
          <div className="gsap-block-dark absolute bottom-[-16%] left-[-16%] w-[60%] h-[50%] bg-[#1E293B] rounded-[24px] z-0" />

          {/* Main White Card (Image + Text Combined) */}
          <div className="gsap-card relative z-10 w-[96%] sm:w-4/5 bg-white rounded-[24px] shadow-2xl overflow-hidden flex flex-col border border-slate-100 p-1">
            
            {/* Top Image Area */}
            <div className="w-full h-[240px] md:h-[210px]">
              {image ? (
                <div className="w-full h-full rounded-3xl overflow-hidden">
                  <img 
                    src={image} 
                    alt={cardTitle || "Process"} 
                    className="w-full h-full object-cover" 
                    aria-hidden="true" 
                  />
                </div>
              ) : (
                <div className="w-full h-full bg-[#0F172A]" />
              )}
            </div>
            
            <div className="p-6 pb-10 bg-white">
              <h4 className="paragraph-font text-[#111827] font-bold text-xl md:text-xl mb-3">
                {cardTitle || "From Insight To Action"}
              </h4>
              <p className="paragraph-font text-[#64748B] text-xs leading-relaxed">
                {cardDescription || "A structured process designed to transform your goals, challenges, and opportunities into a clear strategic roadmap."}
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}