import React from "react";
import { finalCtaData } from "../../../data/about/constants";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

// LogoCard se chhota dabba, border, aur 20px limit hata di gayi hai.
// Ab ye seedha bada image render karega.
function LogoCard({ company }) {
  return (
    <div className="flex items-center w-12 sm:w-16 md:w-20 lg:w-24 justify-center rounded-[12px] overflow-hidden transform transition-transform bg-white shadow-[0px_12px_28px_0px_rgba(0,0,0,0.2),0px_2px_4px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_rgba(255,255,255,0.05)_inset] duration-300 hover:scale-105">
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

  return (
    <section className="relative py-24 px-4 bg-white overflow-hidden">

      {/* Floating logo cloud — Desktop ONLY (lg:block ensures it only shows 1024px and above) */}
      <div className="hidden lg:block relative max-w-[1200px] mx-auto h-[280px] mb-8">
        {logoCloud.map((company) => (
          <div
            key={company.id}
            // -translate-x-1/2 -translate-y-1/2 ensures ke top/left coordinates image ke center me apply ho
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ top: company.top, left: company.left }}
          >
            <LogoCard company={company} />
          </div>
        ))}
      </div>

      {/* Centered content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center  lg:-mt-30 mb-12">
        <h2 className="heading-font text-2xl md:text-3xl lg:text-4xl text-[#111827] leading-tight mb-5">
          {heading}
          <br />
          {headingLine2}
        </h2>
        <p className="text-[#64748B] text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto">
          {description}
        </p>
        <button
          className="flex items-center justify-center mx-auto text-xs md:text-sm font-medium rounded-lg px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item shadow-lg shadow-blue-200 hover:shadow-0 hover:shadow-blue-600/10" onClick={() => navigate("/form", { state: { resetStep: true } }, { state: { resetStep: true } })}
        >
          {cta.label}
          <ArrowRight
            size={18}
            className="ml-1 mt-0.5 text-white group-hover/item:text-white transition-colors duration-200"
          />
        </button>
      </div>

      {/* Logo cloud — Mobile & Tablet (lg:hidden ensures it shows from 0px to 1023px) */}
      {/* max-w-2xl aur md:gap-8 add kiya taaki tablet pe fail ke acche se dikhe */}
      <div className="lg:hidden flex flex-wrap justify-center items-center gap-6 md:gap-8 max-w-2xl mx-auto mt-16 px-4">
        {logoCloud.map((company) => (
          <LogoCard key={company.id} company={company} />
        ))}
      </div>
    </section>
  );
}