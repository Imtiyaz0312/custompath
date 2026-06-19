import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { finalCtaData } from "../../../data/about/constants";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

function LogoCard({ company }) {
  return (
    // Note: CSS hover effect is kept here safely. GSAP will animate the parent wrapper!
    <div className="flex items-center w-12 sm:w-16 md:w-20 lg:w-24 justify-center rounded-[12px] overflow-hidden transform transition-transform bg-white shadow-[0px_12px_28px_0px_rgba(0,0,0,0.2),0px_2px_4px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_rgba(255,255,255,0.05)_inset] duration-300 hover:scale-105 will-change-transform">
      {company.logo ? (
        <img
          src={company.logo}
          alt={company.name}
          className={`w-full h-full object-fill ${company.className}`}
        />
      ) : (
        <span className="w-8 h-8 rounded-full bg-[#DBEAFE]" />
      )}
    </div>
  );
}

export default function FinalCTA() {
  const { heading, headingLine2, description, cta, logoCloud } = finalCtaData;
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // 1. Text & CTA Reveal
      tl.from(".gsap-cta-text", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        force3D: true,
      });

      // 2. Desktop Logos "Pop" Entrance (Random order & rotation)
      tl.from(".gsap-logo-desktop", {
        scale: 0,
        opacity: 0,
        // rotation: () => gsap.utils.random(-30, 30), // Random starting angle
        duration: 0.8,
        stagger: {
          amount: 0.6,
          from: "random", // Bubbles appear randomly!
        },
        ease: "back.out(1.7)", // Nice pop effect
        force3D: true,
      }, "-=0.6"); // Overlaps with text reveal

      // 3. Desktop Logos Infinite Float (Starts after entrance)
      gsap.utils.toArray(".gsap-logo-desktop").forEach((logo) => {
        gsap.to(logo, {
          y: `+=${gsap.utils.random(10, 20)}`, // Random vertical drift
          x: `+=${gsap.utils.random(-10, 10)}`, // Random horizontal drift
          // rotation: `+=${gsap.utils.random(-5, 5)}`, // Subtle tilt
          duration: gsap.utils.random(3, 5), // Asynchronous timing
          yoyo: true, // Float back and forth
          repeat: -1, // Infinite loop
          ease: "sine.inOut",
          delay: gsap.utils.random(1, 2), // Wait for entrance pop to finish
          force3D: true,
        });
      });

      // 4. Mobile Logos Reveal (Smooth cascading slide-up)
      tl.from(".gsap-logo-mobile", {
        y: 30,
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(1.2)",
        force3D: true,
      }, "-=0.8"); // Syncs with timeline since desktop/mobile are mutually exclusive via CSS

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 bg-white overflow-hidden">

      {/* Floating logo cloud — Desktop ONLY */}
      <div className="hidden lg:block relative max-w-[1200px] mx-auto h-[280px] mb-8">
        {logoCloud.map((company) => (
          // Positioning wrapper ensures GSAP doesn't fight the absolute coordinates
          <div
            key={company.id}
            className="absolute"
            style={{ 
              top: company.top, 
              left: company.left, 
              transform: "translate(-50%, -50%)" 
            }}
          >
            {/* GSAP Target Wrapper */}
            <div className="gsap-logo-desktop">
              <LogoCard company={company} />
            </div>
          </div>
        ))}
      </div>

      {/* Centered content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center lg:-mt-30 mb-12">
        <h2 className="gsap-cta-text heading-font text-2xl md:text-3xl lg:text-4xl text-[#111827] leading-tight mb-5">
          {heading}
          <br />
          {headingLine2}
        </h2>
        <p className="gsap-cta-text text-[#64748B] text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto">
          {description}
        </p>
        
        {/* GSAP wrapper for CTA button */}
        <div className="gsap-cta-text">
          <button
            className="flex items-center justify-center mx-auto text-xs md:text-sm font-medium rounded-lg px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item shadow-lg shadow-blue-200 hover:shadow-none hover:shadow-blue-600/10" 
            onClick={() => navigate("/form", { state: { resetStep: true } })}
          >
            {cta.label}
            <ArrowRight
              size={18}
              className="ml-1 mt-0.5 text-white group-hover/item:text-white transition-colors duration-200"
            />
          </button>
        </div>
      </div>

      {/* Logo cloud — Mobile & Tablet */}
      <div className="lg:hidden flex flex-wrap justify-center items-center gap-6 md:gap-8 max-w-2xl mx-auto mt-16 px-4">
        {logoCloud.map((company) => (
          // GSAP Target Wrapper for Mobile
          <div key={company.id} className="gsap-logo-mobile">
            <LogoCard company={company} />
          </div>
        ))}
      </div>
    </section>
  );
}