import React from "react";
// Aapne jahan data rakha hai wahan ka path (update if needed)
import { trustedCompaniesData } from "../../../data/landing/constants";

export default function BrandGrid() {
  const { heading, headingAccent, headingSuffix, headingEnd, companies } = trustedCompaniesData;

  return (
    <section className="py-24 px-4 bg-white font-sans">
      {/* Desktop width badha kar lg:max-w-[1100px] kar di hai */}
      <div className="w-[90vw] sm:max-w-[550px] lg:max-w-[1000px] mx-auto">
        
        {/* Grid Container */}
        <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-slate-200/80">
          
          {companies.map((brand, index) => {
            
            // Insert the Center Text Block exactly before the 9th item (index 8)
            // Taaki 4 rows (24 cells) me 2x2 center block perfectly middle me baithe
            if (index === 8) {
              return (
                <React.Fragment key="center-block">
                  {/* CENTER TEXT BLOCK */}
                  <div className="col-span-full lg:col-span-2 lg:row-span-2 border-r border-b border-slate-200/80 flex flex-col items-center justify-center p-8 bg-white text-center py-16 lg:py-0">
                    <h2 className="text-2xl sub-heading-font font-bold text-[#111827] leading-snug tracking-tight">
                      {heading} <span className="text-[#2563EB] sub-heading-font">{headingAccent}</span><br />
                      {headingSuffix} <span className="sub-heading-font text-[#2563EB]">{headingEnd}</span>
                    </h2>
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
    <div className="relative border-r border-b border-slate-200/80 flex items-center justify-center bg-white hover:bg-slate-50 transition-colors duration-300 group cursor-default h-[60px] sm:h-[80px] lg:h-[96px]">
      <img 
        src={brand.logo} 
        alt={brand.name} 
        className="object-fill h-full w-full transform transition-transform duration-300  hover:drop-shadow-lg group-hover:z-10" 
      />
    </div>
  );
}