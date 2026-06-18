import React from "react";
import { whyItWorksData } from "../../../data/about/constants";

function BentoCard({ children, gridArea }) {
  return (
    <div
      className={`bg-[#0F1C30] rounded-2xl p-6 md:p-8  flex flex-col ${gridArea}`}
    >
      {children}
    </div>
  );
}

export default function WhyItWorks() {
  const { heading, headingLine2, headingLine3, subheading, cards } = whyItWorksData;
  const { goals, constraintsRight, resources, center, personalized } = cards;

  return (
    <section className="py-24 px-4 bg-white font-sans">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="heading-font text-3xl md:text-4xl text-[#111827] leading-tight">
            {heading}
            <br />
            {headingLine2}{" "}
            {headingLine3}
          </h2>
          <p className="text-[#64748B] text-sm mt-4">{subheading}</p>
        </div>

        {/* Bento grid — mobile: natural stack */}
        <div className="flex lg:max-h-[700px] flex-col gap-6 md:grid md:grid-cols-2 md:grid-rows-3 lg:grid-cols-3 lg:grid-rows-2 md:gap-6">

          {/* Box A — Your Goals (top-left) */}
          <BentoCard gridArea="md:col-start-1 md:row-start-1 lg:row-start-1">
            <h3 className="text-white text-xl heading-font mb-3">{goals.title}</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {goals.description}
            </p>
            {/* IMAGE BLOCK */}
            <div className="mt-auto w-full h-30 bg-[#1E293B] rounded-xl overflow-hidden">
              {goals.image && <img src={goals.image} alt={goals.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

          {/* Box C — Your Constraints (top-right) */}
          <BentoCard gridArea="md:col-start-1 md:row-start-2 lg:col-start-3 lg:row-start-1">
            <h3 className="text-white text-xl heading-font mb-3">
              {constraintsRight.title}
            </h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {constraintsRight.description}
            </p>
            {/* IMAGE BLOCK */}
            <div className="mt-auto w-full h-30 rounded-xl overflow-hidden">
              {constraintsRight.image && <img src={constraintsRight.image} alt={constraintsRight.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

          {/* Center — Spans 2 rows */}
          <BentoCard gridArea="md:col-start-2 md:row-span-2 md:row-start-1 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:col-span-1 items-center text-center !pb-0">
            <h3 className="text-white text-xl heading-font mb-3">{center.title}</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-8 max-w-xs mx-auto">
              {center.description}
            </p>
            {/* TALLER IMAGE BLOCK FOR CENTER */}
            <div className=" w-full h-full rounded-xl overflow-hidden flex !items-end  ">
              {center.image && <img src={center.image} alt={center.title} className="w-full object-contain" />}
            </div>
          </BentoCard>

          {/* Box B — Your Resources (bottom-left) */}
          <BentoCard gridArea="md:col-start-1 md:row-start-3 lg:row-start-2 !pb-0">
            <h3 className="text-white text-xl heading-font mb-3">{resources.title}</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {resources.description}
            </p>
            {/* IMAGE BLOCK */}
            <div className="mt-auto w-full  bg-[#1E293B] rounded-t-xl overflow-hidden">
              {resources.image && <img src={resources.image} alt={resources.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

          {/* Box D — Why Personalized Strategy Works (bottom-right) */}
          <BentoCard gridArea="min-h-[300px] md:col-start-2 md:row-start-3 lg:col-start-3 lg:row-start-2 !pb-0 relative z-10 overflow-hidden">
            <h3 className="text-white text-xl heading-font mb-3">
              {personalized.title}
            </h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
              {personalized.description}
            </p>
            {/* IMAGE BLOCK */}
            <div className="absolute bottom-0  -z-10 mt-auto w-full h-40 bg-[#1E293B] rounded-t-xl  overflow-hidden">
              {personalized.image && <img src={personalized.image} alt={personalized.title} className="w-full h-full object-fill" />}
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  );
}