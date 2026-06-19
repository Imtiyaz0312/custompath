import React, { useState, useEffect, useRef } from "react";
import { audienceData } from "../../../data/landing/constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function VideoCard({ card, isHovered, onHover, onLeave }) {
  // Placeholder text agar description nahi hai constants.js me
  const descriptionText = card.description || "Build a business strategy based on your actual resources, goals, and constraints. Stop guessing and start executing.";

  return (
    // Note: Kept all your original CSS transitions here! They are safe from GSAP.
    <div
      className={`relative rounded-3xl overflow-hidden transition-all duration-500 ease-in-out flex-shrink-0 
        w-full h-[400px] /* Mobile layout: full width, fixed height */
        sm:h-[320px] /* Tablet layout: thodi zyada height */
        lg:h-[420px] lg:cursor-pointer /* Desktop layout */
        ${isHovered ? "lg:w-[320px]" : "lg:w-[220px]"} /* Expand ONLY on desktop */
      `}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Thumbnail Background */}
      <div className="absolute inset-0 bg-[#1E293B]">
        {card.thumbnail && (
          <img
            src={card.thumbnail}
            alt={card.label}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out 
              scale-100 ${isHovered ? "lg:scale-105" : ""} /* Zoom ONLY on desktop */
            `}
          />
        )}
      </div>

      {/* Dark Overlay Gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 opacity-90" />

      {/* Top Left Label */}
      <div className="absolute top-5 left-5 z-20">
        <span className="text-white text-xl md:text-2xl font-medium tracking-wide whitespace-nowrap">
          {card.label}
        </span>
      </div>

      {/* Bottom Text - ALWAYS VISIBLE on mobile & tab, HOVER ONLY on desktop */}
      <div 
        className={`absolute bottom-5 left-5 right-5 z-20 transition-all duration-500 ease-in-out
          max-lg:opacity-100 max-lg:translate-y-0 /* Mobile & Tab: Hamesha dikhega */
          lg:opacity-0 lg:translate-y-4 lg:pointer-events-none /* Desktop: Default hide */
          ${isHovered ? "lg:!opacity-100 lg:!translate-y-0 lg:delay-100" : ""} /* Desktop: Hover pe dikhega */
        `}
      >
        <p className="text-white/90 text-sm md:text-base leading-relaxed line-clamp-3">
          {descriptionText}
        </p>
      </div>
    </div>
  );
}

export default function AudienceCards() {
  const { eyebrow, heading, cards } = audienceData;
  const [hoveredId, setHoveredId] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%", // Triggers when the top of the section reaches 75% of the viewport
        }
      });

      // 1. Header Reveal
      tl.from(".gsap-header-item", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });

      // 2. Cards Cascade Reveal
      tl.from(".gsap-audience-card", {
        y: 60,
        opacity: 0,
        scale: 0.95, // Adds a subtle scaling effect for a premium feel
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.2)", // Slight bouncy spring into place
        force3D: true // Hardware acceleration to prevent lag
      }, "-=0.4"); // Overlaps with the header animation

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 text-center lg:text-left">
          <span className="gsap-header-item text-[#4F6FFF] text-[10px] font-semibold tracking-widest uppercase block mb-2">
            {eyebrow}
          </span>

          <h2 className="gsap-header-item text-2xl md:text-3xl lg:text-4xl text-[#111827] leading-tight whitespace-pre-line">
            {heading}
          </h2>
        </div>

        {/* Cards Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 items-stretch justify-center lg:justify-start">
          {cards.map((card) => (
            /* GSAP Target Wrapper: Protects the inner CSS hover transitions */
            <div 
              key={card.id} 
              className="gsap-audience-card flex-shrink-0 w-full lg:w-auto will-change-transform"
            >
              <VideoCard
                card={card}
                isHovered={hoveredId === card.id}
                onHover={() => setHoveredId(card.id)}
                onLeave={() => setHoveredId(null)}
              />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}