import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { researchData } from "../../../data/about/constants";

gsap.registerPlugin(ScrollTrigger);

function ResearchRow({ topic, reversed, className }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${className}`}>
      
      {/* Text block — Added 'gsap-text-block' class for targeted animation */}
      <div 
        className={`gsap-text-block w-full max-w-[450px] mx-auto flex flex-col justify-center ${
          reversed ? "md:order-2" : "md:order-1"
        }`}
      >
        <h3 className="text-xl md:text-2xl text-[#111827] heading-font mb-1 inline-block border-b-2 border-[#2563EB] pb-1 w-fit">
          {topic.title}
        </h3>
        <p className="text-[#64748B] text-sm md:text-base leading-relaxed mt-4">
          {topic.description}
        </p>
      </div>

      {/* Image block — Added 'gsap-img-block' class for targeted animation */}
      <div
        className={`gsap-img-block w-full h-[280px] max-w-[450px] mx-auto rounded-2xl overflow-hidden ${
          reversed ? "md:order-1" : "md:order-2"
        }`}
      >
        {topic.image ? (
          <img
            src={topic.image}
            alt={topic.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-[#E5E7EB]" />
        )}
      </div>
      
    </div>
  );
}

export default function ResearchSection() {
  const { heading, subheading, topics } = researchData;
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // 1. Header Animation (Triggers when the section itself appears)
      gsap.from(".gsap-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%", 
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2, // Animate heading, then subheading
        ease: "power3.out",
        force3D: true, // Prevents lag
      });

      // 2. Individual Row Animations
      // Grab every row and give it its own independent ScrollTrigger
      const rows = gsap.utils.toArray(".gsap-research-row");
      
      rows.forEach((row) => {
        // Find the specific text and image blocks inside THIS row
        const textBlock = row.querySelector(".gsap-text-block");
        const imgBlock = row.querySelector(".gsap-img-block");

        // Animate them up together, with a slight stagger
        gsap.from([textBlock, imgBlock], {
          scrollTrigger: {
            trigger: row,
            start: "top 80%", // Triggers when the TOP of this specific row hits 80% of the viewport height
          },
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.2, // Text appears slightly before image
          ease: "power3.out",
          force3D: true,
        });
      });

    }, sectionRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-transparent overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="gsap-header heading-font text-2xl md:text-3xl uppercase tracking-wide text-[#111827] mb-3">
            {heading}
          </h2>
          <p className="gsap-header text-[#64748B] text-sm">{subheading}</p>
        </div>

        {/* Alternating rows */}
        <div className="space-y-20 md:space-y-28">
          {topics.map((topic, i) => (
            <ResearchRow 
              key={topic.id} 
              topic={topic} 
              reversed={i % 2 === 1} 
              className="gsap-research-row" // Added this to hook into our GSAP loop
            />
          ))}
        </div>
        
      </div>
    </section>
  );
}