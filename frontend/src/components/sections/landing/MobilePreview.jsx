import React, { useEffect, useRef } from "react";
import { mobilePreviewData } from "../../../data/landing/constants";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function PhoneMockup({ phone, side }) {
  return (
    // Added a dynamic GSAP class based on the 'side' prop
    <div className={`gsap-phone-${side} flex items-center justify-center will-change-transform`}>
      <div className="relative w-56 h-[440px] rounded-[45px] shadow-[0_0_2px_2px_rgba(255,255,255,0.1)] border-8 border-zinc-900">

        {/* Dynamic Island */}
        <div className="absolute -inset-[1px] border-[3px] border-zinc-700 border-opacity-40 rounded-[37px] pointer-events-none z-10" />

        {/* Screen */}
        <div className="relative w-full h-full rounded-[37px] overflow-hidden bg-white">

          {/* CSS Animation for infinite vertical scrolling */}
          <style>
            {`
              @keyframes scroll-y {
                0% { transform: translateY(0%); }
                100% { transform: translateY(-50%); }
              }
              .animate-scroll-y {
                animation: scroll-y 20s linear infinite;
              }
            `}
          </style>

          <div className="w-full h-full overflow-hidden">
            <div className="animate-scroll-y flex flex-col">
              {phone.pdf && [...phone.pdf, ...phone.pdf].map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Page ${index + 1}`}
                  className="w-full block flex-shrink-0"
                />
              ))}
            </div>
          </div>

        </div>

        {/* Left Buttons */}
        <div className="absolute left-[-12px] top-20 w-[6px] h-8 bg-zinc-900 rounded-l-md shadow-md" />
        <div className="absolute left-[-12px] top-36 w-[6px] h-12 bg-zinc-900 rounded-l-md shadow-md" />
        <div className="absolute left-[-12px] top-52 w-[6px] h-12 bg-zinc-900 rounded-l-md shadow-md" />

        {/* Power Button */}
        <div className="absolute right-[-12px] top-36 w-[6px] h-16 bg-zinc-900 rounded-r-md shadow-md" />
      </div>
    </div>
  );
}

export default function MobilePreview() {
  const { heading, description, cta, phoneLeft, phoneRight } = mobilePreviewData;
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%", // Triggers when the top of the section hits 70% of the viewport height
        }
      });

      // 1. Phones slide in from opposite sides with a slight 2D tilt
      tl.from(".gsap-phone-left", {
        x: -100,
        opacity: 0,
        rotation: -8, // Flat 2D rotation (tilting to the left)
        duration: 1.2,
        ease: "power3.out"
      }, 0);

      tl.from(".gsap-phone-right", {
        x: 100,
        opacity: 0,
        rotation: 8, // Flat 2D rotation (tilting to the right)
        duration: 1.2,
        ease: "power3.out"
      }, 0); // The '0' makes both phones animate at the exact same time

      // 2. Center Text staggers upwards
      tl.from(".gsap-text-item", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.2)" // Adds a slight, elegant bounce
      }, "-=0.7"); // Overlaps with the phone entrance

      // 3. Infinite 2D Bobbing/Floating Effect
      // We apply this directly using gsap.to so it runs infinitely after entrance
      gsap.to(".gsap-phone-left", {
        y: -15,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true, // Reverses the animation
        repeat: -1, // Infinite loop
        delay: 1.2 // Waits for entrance to finish
      });

      gsap.to(".gsap-phone-right", {
        y: -15,
        duration: 3.5, // Slightly offset duration so they don't float in perfect robotic sync
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.2
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-gradient-to-b from-[#F8FAFF] to-[#EEF3FF] para-font overflow-hidden">
      <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-8 lg:gap-16">

        {/* Left phone */}
        <PhoneMockup phone={phoneLeft} side="left" />

        {/* Center text */}
        <div className="flex-1 text-center px-4 md:px-4">
          <h2 className="gsap-text-item text-3xl md:text-3xl lg:text-4xl text-[#111827] leading-tight mb-4">
            {heading} <br /> English & Hinglish
          </h2>
          <p className="gsap-text-item text-[#374151] text-sm leading-relaxed mb-6 max-w-sm mx-auto">
            {description}
          </p>
          <div className="gsap-text-item">
            <button
              onClick={() => navigate("/form", { state: { resetStep: true } })}
              className="btn-primary para-font inline-block text-sm font-medium rounded-lg px-5 py-2.5 hover:bg-white hover:text-[#2563EB] border-2 border-[#2563EB] transition-colors duration-200 cursor-pointer"
            >
              {cta.label}
            </button>
          </div>
        </div>

        {/* Right phone */}
        <PhoneMockup phone={phoneRight} side="right" />

      </div>
    </section>
  );
}