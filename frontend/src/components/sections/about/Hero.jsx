import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { heroData } from "../../../data/about/constants";
import { useNavigate } from "react-router-dom";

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

  return (

    <section className="relative pt-10 pb-24 overflow-hidden">

      {/* Left rotated image — now visible and scaled on all screens */}
      <div className="absolute left-[-80px] min-[340px]:-left-12 sm:-left-28 md:-left-32 lg:-left-28 sm:top-20 top-[1rem] w-32 sm:w-48 md:w-64 lg:w-72 rotate-[10deg] rounded-xl overflow-hidden shadow-2xl border border-[#E5E7EB] z-0 h-[220px] sm:h-[280px] md:h-[360px] lg:h-[420px]">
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

      {/* Right rotated image — now visible and scaled on all screens */}
      <div className="absolute -right-12 sm:-right-28 md:-right-36 lg:-right-28 sm:top-20 top-[22rem]  w-28 sm:w-48 md:w-64 lg:w-72 rotate-[12deg] sm:-rotate-6 lg:-rotate-[8deg] rounded-xl overflow-hidden shadow-2xl border border-[#E5E7EB] z-0 h-[220px] sm:h-[280px] md:h-[360px] lg:h-[420px]">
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

      <div className="relative max-w-7xl  mx-auto px-4">

        {/* Main Hero Container - Flex layout for absolute positioning context */}
        <div className="relative flex justify-center items-center min-h-[400px] md:min-h-[500px]">



          {/* Center content — z-10 ensures it stays above the side images on small screens */}
          <div className="relative z-10 text-center px-2 w-full max-w-[340px] max-sm:mt-16 sm:max-w-md md:max-w-xl lg:max-w-4xl mx-auto">
            <h1 className="text-3xl lg:text-4xl 2xl:text-5xl max-sm:max-w-[240px] max-sm:ml-auto sm:max-w-[360px] lg:max-w-[800px] sm:mx-auto text-[#111827] leading-tight tracking-tight mb-5">
              {heading}
            </h1>
            <p className="text-[#64748B] text-xs md:text-sm 2xl:text-base max-w-full sm:max-w-md lg:max-w-xl mx-auto pt-4 mb-8 leading-relaxed drop-shadow-sm sm:drop-shadow-none">
              {description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-8">
              <div className="flex justify-center space-x-4">


                <button
                  className="flex items-center justify-center text-xs md:text-sm font-medium rounded-lg px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item shadow-lg shadow-blue-200 hover:shadow-0 hover:shadow-blue-600/10" onClick={() => navigate("/form", { state: { resetStep: true } }, { state: { resetStep: true } })}
                >
                  Build Strategy
                  <ArrowRight
                    size={18}
                    className="ml-1 mt-0.5 text-white group-hover/item:text-white transition-colors duration-200"
                  />
                </button>
                <button
                  className="flex items-center justify-center text-xs md:text-sm font-medium rounded-lg px-4 py-2 hover:bg-[#2563EB] hover:text-white border-2 border-gray-400 hover:border-[#2563EB] transition-colors duration-200 text-gray-700 cursor-pointer z-20 group/item hover:shadow-lg hover:shadow-blue-200" onClick={() => navigate("/landing")}
                >
                  See how it works
                  <ChevronRight
                    size={18}
                    className="ml-1 mt-0.5 text-gray-400 group-hover/item:text-white transition-colors duration-200"
                  />
                </button>
              </div>
            </div>

            {/* Benefits row */}
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs 2xl:text-sm text-[#374151] font-medium  sm:bg-transparent rounded-lg py-2 px-4 w-fit mx-auto">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-1.5">
                  <Check size={14} className="text-[#16A34A]" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>


        </div>

        {/* Insights strip */}
        <div className="relative z-10 text-center mt-12 md:mt-20 max-w-2xl mx-auto px-4">
          <span className="font-pacifico text-xl text-[#111827] block mb-3">
            {insightsLabel}
          </span>
          <p className="text-[#64748B] text-sm leading-relaxed">{insightsDescription}</p>
        </div>
      </div>

      {/* Curved transition into the next (dark) section */}
      <svg
        className="absolute bottom-0 -mb-1 left-0 w-full h-[60px] sm:h-[100px] lg:h-[120px] text-[#0F1C30] z-10 "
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