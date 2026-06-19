import { useEffect, useRef } from "react";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { heroData } from "../../../data/about/constants";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

export default function Hero() {
  const {
    leftImage,
    rightImage,
    heading,
    description,
    primaryCta,
    secondaryCta,
    benefits,
    insightsLabel,
    insightsDescription,
  } = heroData;
  
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Create a master timeline for the entrance animation
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // 1. Center Content Stagger (Text, buttons, benefits)
      tl.from(".gsap-reveal", {
        y: 40,
        opacity: 0,
        scale: 0.95, // Subtle scale-up for premium feel
        duration: 1,
        stagger: 0.15,
      });

      // 2. Left Image Entrance (Swoop in with rotation)
      tl.from(".gsap-fade-left", {
        x: -120,
        y: 80,
        rotation: -25, // Start with a dramatic angle
        opacity: 0,
        duration: 1.5,
        ease: "back.out(1.2)", // Adds a slight spring/bounce at the end
      }, "-=1.2"); // Overlap with the text animation

      // 3. Right Image Entrance (Swoop in with rotation)
      tl.from(".gsap-fade-right", {
        x: 120,
        y: 80,
        rotation: 25,
        opacity: 0,
        duration: 1.5,
        ease: "back.out(1.2)",
      }, "-=1.4");

      // 4. Continuous Floating Animation (Starts after entrance finishes)
      // Left image floats up and down slightly
      gsap.to(".gsap-fade-left", {
        y: "+=15",
        rotation: "+=2",
        duration: 3.5,
        ease: "sine.inOut",
        yoyo: true, // Go back and forth
        repeat: -1, // Infinite loop
        delay: 1.5,
      });

      // Right image floats opposite to the left one
      gsap.to(".gsap-fade-right", {
        y: "-=15",
        rotation: "-=2",
        duration: 4, // Slightly different duration so they don't look mirrored/robotic
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.5,
      });

    }, containerRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return (
    <section ref={containerRef} className="relative pt-10 pb-24 overflow-hidden">

      {/* Left rotated image - GSAP Target */}
      <div className="gsap-fade-left absolute -left-28 min-[340px]:-left-20 sm:-left-28 md:-left-32 lg:-left-28 sm:top-20 top-[1rem] w-48 sm:w-48 md:w-64 lg:w-72 rotate-[10deg] rounded-xl overflow-hidden shadow-2xl border border-[#E5E7EB] z-0 h-[220px] sm:h-[280px] md:h-[360px] lg:h-[420px]">
        {leftImage ? (
          <img
            src={leftImage}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        ) : (
          <div className="w-full h-[200px] sm:h-[280px] md:h-[360px] lg:h-[420px] bg-[#0F1C30]" />
        )}
      </div>

      {/* Right rotated image - GSAP Target */}
      <div className="gsap-fade-right absolute -right-20 min-[340px]:-right-12 sm:-right-28 md:-right-36 lg:-right-28 sm:top-20 top-[20rem] min-[340px]:top-68 w-48 sm:w-48 md:w-64 lg:w-72 rotate-[10deg] sm:-rotate-6 lg:-rotate-[8deg] rounded-xl overflow-hidden shadow-2xl border border-[#E5E7EB] z-0 h-[220px] sm:h-[280px] md:h-[360px] lg:h-[420px]">
        {rightImage ? (
          <img
            src={rightImage}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        ) : (
          <div className="w-full h-[200px] sm:h-[280px] md:h-[360px] lg:h-[420px] bg-[#F5F8FF]" />
        )}
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Main Hero Container */}
        <div className="relative flex justify-center items-center min-h-[400px] md:min-h-[500px]">

          {/* Center content */}
          <div className="relative z-10 text-center px-2 w-full max-w-[340px] max-sm:mt-4 sm:max-w-md md:max-w-xl lg:max-w-4xl mx-auto">
            
            {/* GSAP Reveal Targets */}
            <h1 className="gsap-reveal text-xl md:text-3xl lg:text-4xl 2xl:text-5xl max-sm:max-w-[180px] max-sm:ml-auto sm:max-w-[360px] lg:max-w-[800px] sm:mx-auto text-[#111827] leading-tight tracking-tight mb-2 max-sm:text-left">
              {heading}
            </h1>
            
            <p className="gsap-reveal text-[#64748B] text-xs md:text-sm 2xl:text-base max-w-[200px] ml-auto sm:max-w-md lg:max-w-xl sm:mx-auto pt-4 mb-8 leading-relaxed drop-shadow-sm sm:drop-shadow-none max-sm:text-left">
              {description}
            </p>

            {/* CTAs */}
            <div className="gsap-reveal flex flex-col sm:flex-row justify-center items-start sm:items-center gap-3 mb-8">
              <button
                className="flex items-center justify-center text-[11px] sm:text-xs md:text-sm font-medium rounded-lg px-2 py-1 sm:px-4 sm:py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item shadow-lg shadow-blue-200 hover:shadow-none hover:shadow-blue-600/10 min-w-36" 
                onClick={() => navigate("/form", { state: { resetStep: true } })}
              >
                {primaryCta?.label || "Build Strategy"}
                <ArrowRight
                  size={18}
                  className="ml-1 mt-0.5 text-white group-hover/item:text-white transition-colors duration-200"
                />
              </button>
              
              <button
                className="flex items-center justify-center text-[11px] sm:text-xs md:text-sm font-medium rounded-lg px-2 py-1 sm:px-4 sm:py-2 hover:bg-[#2563EB] hover:text-white border-2 border-gray-400 hover:border-[#2563EB] transition-colors duration-200 text-gray-700 cursor-pointer z-20 group/item hover:shadow-lg hover:shadow-blue-200 min-w-36" 
                onClick={() => navigate("/landing")}
              >
                {secondaryCta?.label || "See how it works"}
                <ChevronRight
                  size={18}
                  className="ml-1 mt-0.5 text-gray-400 group-hover/item:text-white transition-colors duration-200"
                />
              </button>
            </div>

            {/* Benefits row */}
            <ul className="gsap-reveal flex flex-col sm:flex-row justify-start sm:justify-center sm:mx-auto gap-x-6 gap-y-2 text-xs 2xl:text-sm text-[#374151] font-medium sm:bg-transparent rounded-lg py-2 sm:px-4 w-fit">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <Check size={14} className="text-[#16A34A]" />
                  {typeof benefit === "object" ? benefit.label : benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Insights strip */}
        <div className="gsap-reveal relative z-10 text-center mt-12 md:mt-20 max-w-2xl mx-auto px-4">
          <span className="font-pacifico text-xl text-[#111827] block mb-3">
            {insightsLabel}
          </span>
          <p className="text-[#64748B] text-sm leading-relaxed">{insightsDescription}</p>
        </div>
      </div>

      {/* Curved transition */}
      <svg
        className="absolute bottom-0 -mb-1 left-0 w-full h-[60px] sm:h-[100px] lg:h-[120px] text-[#0F1C30] z-10"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,20 C300,120 1140,120 1440,20 L1440,160 L0,160 Z"
        />
      </svg>
    </section>
  );
}