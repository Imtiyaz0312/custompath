import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { trustedCompaniesData } from "../../../data/landing/constants";

gsap.registerPlugin(ScrollTrigger);

export default function BrandGrid() {
  const { heading, headingAccent, headingSuffix, headingEnd, companies } = trustedCompaniesData;
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // Triggers when the top of the section hits 80% of the viewport height
        }
      });

      // 1. Grid Structure Reveal (Fades in the borders smoothly)
      tl.from(".gsap-grid-container", {
        opacity: 0,
        duration: 1.2,
        ease: "power2.out"
      });

      // 2. Central Text Reveal (Slides up from within the grid)
      tl.from(".gsap-center-text", {
        y: 30,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.9"); // Overlaps deeply with the grid fade-in

      // 3. Mosaic Logo Pop (Logos appear randomly across the grid)
      tl.from(".gsap-brand-logo", {
        scale: 0.3,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.5)", // Adds a snappy, satisfying bounce
        stagger: {
          amount: 1.2,    // Total time it takes for all logos to appear
          from: "random"  // Pops them in randomly instead of left-to-right
        }
      }, "-=0.6");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-white font-sans overflow-hidden">
      <div className="w-[90vw] sm:max-w-[550px] lg:max-w-[1000px] mx-auto">
        
        {/* Grid Container - Fades in first */}
        <div className="gsap-grid-container grid grid-cols-4 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-slate-200/80">
          
          {companies.map((brand, index) => {
            
            // Insert the Center Text Block exactly before the 9th item (index 8)
            if (index === 8) {
              return (
                <React.Fragment key="center-block">
                  {/* CENTER TEXT BLOCK */}
                  <div className="col-span-full lg:col-span-2 lg:row-span-2 border-r border-b border-slate-200/80 flex flex-col items-center justify-center p-8 bg-white text-center py-16 lg:py-0">
                    <div className="gsap-center-text">
                      <h2 className="text-2xl sub-heading-font font-bold text-[#111827] leading-snug tracking-tight">
                        {heading} <span className="text-[#2563EB] sub-heading-font">{headingAccent}</span><br />
                        {headingSuffix} <span className="sub-heading-font text-[#2563EB]">{headingEnd}</span>
                      </h2>
                    </div>
                  </div>
                  {/* Render the 9th brand right after it */}
                  <BrandCard brand={brand} />
                </React.Fragment>
              );
            }

            // Normal Brand Cards
            return <BrandCard key={brand.id} brand={brand} />;
          })}
        </div>
      </div>
    </section>
  );
}

// Sub-component for individual logo cells
function BrandCard({ brand }) {
  return (
    // Outer div handles the borders and background hover (kept stable for the grid lines)
    <div className="relative border-r border-b border-slate-200/80 flex items-center justify-center bg-white hover:bg-slate-50 transition-colors duration-300 group cursor-default h-[60px] sm:h-[80px] lg:h-[96px] overflow-hidden">
      
      {/* Inner GSAP wrapper isolates the entrance animation from the CSS hover effects */}
      <div className="gsap-brand-logo w-full h-full flex items-center justify-center will-change-transform">
        <img 
          src={brand.logo} 
          alt={brand.name} 
          className="object-fill h-full w-full transform transition-transform duration-300 hover:drop-shadow-lg group-hover:z-10" 
        />
      </div>
      
    </div>
  );
}