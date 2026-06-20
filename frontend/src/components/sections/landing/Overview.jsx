import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { overviewData } from "../../../data/landing/constants";

// Register ScrollTrigger to avoid warnings
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Overview() {
  // Fallback text matching the image exactly
  const fallbackText = "CustomPath delivers a personalized strategy document built around your goals, skills, experience, and resources. Get clear recommendations, prioritized actions, and a practical roadmap designed specifically for your situation.";
  const body = overviewData?.body || fallbackText;

  const sectionRef = useRef(null);

  // Split the body text into an array of words
  const words = body.split(" ");

  // Group the words into chunks of 3
  const chunks = [];
  for (let i = 0; i < words.length; i += 1) {
    chunks.push(words.slice(i, i + 1).join(" "));
  }

  useEffect(() => {
    let ctx = gsap.context(() => {
      const textChunks = gsap.utils.toArray('.word-chunk');

      // The ScrollTrigger Animation
      gsap.to(textChunks, {
        color: "#111827", // Animate to dark grey/black
        stagger: 5, // Stagger effect across the chunks
        ease: "none", // Linear ease is best for scroll-scrubbing
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "center center", // Pin when section reaches center of screen
          end: "+=50%", // Keep it pinned for 150% of the viewport height
          pin: true, // Fixes the section in place
          scrub: 1, // Smoothly links the animation to the scrollbar
        }
      });
    }, sectionRef);

    return () => ctx.revert(); // Cleanup GSAP instances on unmount
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-14 px-4 bg-white min-h-[700px] lg:min-h-screen flex items-center justify-center overflow-hidden para-font"
    >
      {/* Container is centered, but text inside is left-aligned */}
      <div className="max-w-[850px] 2xl:max-w-[1000px] mx-auto text-left">
        <p className="text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl font-normal leading-[1.6] tracking-tight">
          {chunks.map((chunk, index) => (
            <span
              key={index}
              className="word-chunk text-slate-200 transition-colors duration-100" // Starting state: Light Grey
            >
              {chunk}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}