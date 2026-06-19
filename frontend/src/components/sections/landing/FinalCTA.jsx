import React, { useEffect, useRef } from "react";
import { ctaData } from "../../../data/landing/constants";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── UNTOUCHED TRACK COMPONENTS ───────────────────────────────────────
function IconCard({ icon, name }) {
  return (
    <div className="w-20 h-28 md:w-24 md:h-36 bg-white rounded-[40px] shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex items-center justify-center flex-shrink-0 my-3 md:my-4">
      {icon ? (
        <img src={icon} alt={name || ""} className="w-10 h-10 md:w-12 md:h-12 object-contain" />
      ) : (
        <div className="w-8 h-8 rounded-full bg-[#DBEAFE]" />
      )}
    </div>
  );
}

function IconTrack({ items, direction }) {
  return (
    <div className="relative overflow-hidden flex flex-col items-center" style={{ height: "800px" }}>
      <div
        // Direction ke hisaab se CSS class assign ho rahi hai
        className={`flex flex-col items-center ${direction === "up" ? "animate-loop-up" : "animate-loop-down"
          }`}
      >
        {/* Render items twice so it loops perfectly when translating by 50% */}
        {[...items, ...items].map((item, i) => (
          <IconCard key={`${item.id}-${i}`} icon={item.icon} name={item.id} />
        ))}
      </div>
    </div>
  );
}
// ──────────────────────────────────────────────────────────────────────

export default function FinalCTA() {
  const { heading, headingLine2, description, cta, trackA, trackB } = ctaData;
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Animate ONLY the text content on the right side
      gsap.from(".gsap-cta-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // Triggers when top of section hits 80% of viewport
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15, // Cascades the text items one by one
        ease: "power3.out",
        force3D: true
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-8 sm:py-24 px-4 bg-[#F4F7FF] max-w-[1200px] mx-auto min-h-[700px] sm:min-h-[320px] sm:max-h-[320px] flex items-end sm:items-center font-sans">

      {/* CSS Animations Inject ki gayi hain yahan par (Untouched) */}
      <style>
        {`
          @keyframes loop-up {
            0% { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          @keyframes loop-down {
            0% { transform: translateY(-50%); }
            100% { transform: translateY(0); }
          }
          .animate-loop-up {
            animation: loop-up 15s linear infinite;
          }
          .animate-loop-down {
            animation: loop-down 15s linear infinite;
          }
        `}
      </style>

      {/* LEFT SIDE: Animated Angled Track (Untouched) */}
      <div className="absolute left-[-0%] sm:left-[-10%] top-[-40%] sm:top-[-30%] sm:bottom-[-30%] w-[60%] flex gap-6 md:gap-10 items-center justify-center rotate-[-60deg] sm:rotate-[-25deg] pointer-events-none opacity-60 md:opacity-100 z-0">
        <div className="mt-20">
          {/* Track A continually goes UP */}
          <IconTrack items={trackA} direction="up" />
        </div>
        <div>
          {/* Track B continually goes DOWN */}
          <IconTrack items={trackB} direction="down" />
        </div>
      </div>

      {/* RIGHT SIDE: Text Content (Added GSAP Classes) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-center sm:justify-end">
        <div className="w-full sm:w-[60%] lg:w-[50%] flex flex-col items-center text-center px-4">

          <span className="gsap-cta-item text-[#4F6FFF] text-[10px] font-semibold tracking-widest uppercase block mb-4">
            Ready To Begin?
          </span>

          <h2 className="gsap-cta-item text-2xl md:text-3xl lg:text-4xl text-[#111827] leading-tight mb-4 whitespace-pre-line">
            {heading}
            <br />
            {headingLine2}
          </h2>

          <p className="gsap-cta-item text-[#64748B] text-sm leading-relaxed mb-8 max-w-sm mx-auto">
            {description}
          </p>

          <div className="gsap-cta-item">
            <button
              onClick={() => navigate("/form", { state: { resetStep: true } })}
              className="btn-primary para-font inline-block text-sm font-medium rounded-lg px-6 py-3 hover:bg-[#155DFC] transition-colors duration-200 shadow-md cursor-pointer"
            >
              {cta.label}
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
}