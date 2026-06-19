import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processData } from "../../../data/landing/constants";

gsap.registerPlugin(ScrollTrigger);

function StepCard({ step }) {
  return (
    <div className="gsap-step-card relative bg-white rounded-[14px] border border-[#EEF2FF] mx-auto min-h-[295px] md:min-h-[360px] w-full max-w-[400px] p-6 md:p-8 shadow-[0px_8px_30px_rgba(79,111,255,0.18)] overflow-hidden will-change-transform">

      {/* Title */}
      <h3 className="gsap-step-text text-[#2563EB] text-[14px] md:text-[15px] font-semibold sub-heading-font">
        {step.title}
      </h3>

      {/* Blue Line - We will animate this scaling from 0 to 1 */}
      <div className="gsap-step-line w-[82px] h-[2px] bg-[#126FE7] mt-3 mb-7 origin-left" />

      {/* Description */}
      <p className="gsap-step-text para-font text-[#4B5563] text-[14px] leading-[1.5] max-w-[260px]">
        {step.description}
      </p>

      {/* Quote */}
      <p className="gsap-step-text para-font absolute left-6 md:left-8 bottom-12 md:bottom-20 max-w-[220px] text-[#6B7280] text-[14px]">
        {step.quote}
      </p>

      {/* Illustration - Popping in at the end */}
      <img
        src={step.illustration}
        alt={step.title}
        className="gsap-step-ill absolute bottom-5 right-2 w-[72px] md:w-[88px] object-contain"
      />
    </div>
  );
}

export default function ProcessSteps() {
  const { eyebrow, heading, subheading, steps } = processData;
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 50%", // Triggers exactly when the section hits the middle of the screen
        }
      });

      // 1. Header fades up
      tl.from(".gsap-header-item", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        force3D: true
      });

      // 2. Normal Smooth Slide-Up Card Entrance (3D Flip removed)
      tl.from(".gsap-step-card", {
        y: 80,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "back.out(1.2)",
        force3D: true
      }, "-=0.3"); // Overlap with header

      // 3. Draw the blue separator line from left to right
      tl.from(".gsap-step-line", {
        scaleX: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out"
      }, "-=0.4");

      // 4. Reveal inner text contents
      tl.from(".gsap-step-text", {
        y: 15,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out"
      }, "-=0.5");

      // 5. Pop in the illustrations with a bouncy spring effect
      tl.from(".gsap-step-ill", {
        scale: 0,
        opacity: 0,
        rotation: -15, // Slight twist as it pops in
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.7)",
        force3D: true
      }, "-=0.3");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 overflow-hidden">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="gsap-header-item text-[#126FE7] text-[10px] font-semibold tracking-widest uppercase block mb-3">
            {eyebrow}
          </span>
          <h2 className="gsap-header-item text-3xl md:text-4xl text-[#111827] leading-tight whitespace-pre-line mb-3">
            {heading}
          </h2>
          <p className="gsap-header-item text-[#64748B] text-sm mt-3">{subheading}</p>
        </div>

        {/* 2×2 Grid - Removed perspective-1000 since we aren't doing 3D flips anymore */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 justify-center ">
          {steps.map((step) => (
            <StepCard key={step.id} step={step} />
          ))}
        </div>
        
      </div>
    </section>
  );
}