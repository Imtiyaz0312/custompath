import { processData } from "../../../data/landing/constants";

function StepCard({ step }) {
  return (
    <div className="relative bg-white rounded-[14px] border border-[#EEF2FF] mx-auto min-h-[295px] md:min-h-[320px] max-w-[360px] p-6 md:p-8 shadow-[0px_8px_30px_rgba(79,111,255,0.18)] overflow-hidden ">

      {/* Title */}
      <h3 className="text-[#2563EB] text-[14px] md:text-[15px] font-semibold sub-heading-font">
        {step.title}
      </h3>

      {/* Blue Line */}
      <div className="w-[82px] h-[2px] bg-[#126FE7] mt-3 mb-7" />

      {/* Description */}
      <p className="para-font text-[#4B5563] text-[14px] leading-[1.5] max-w-[260px]">
        {step.description}
      </p>

      {/* Quote */}
      <p className="para-font absolute left-6 md:left-8 bottom-12 md:bottom-10 max-w-[200px] text-[#6B7280] text-[14px]">
        {step.quote}
      </p>

      {/* Illustration */}
      <img
        src={step.illustration}
        alt={step.title}
        className="absolute bottom-5 right-2 w-[72px] md:w-[88px] object-contain"
      />
    </div>
  );
}

export default function ProcessSteps() {
  const { eyebrow, heading, subheading, steps } = processData;

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[#126FE7] text-[10px] font-semibold tracking-widest uppercase block mb-3">
            {eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl text-[#111827] leading-tight whitespace-pre-line">
            {heading}
          </h2>
          <p className="text-[#64748B] text-sm mt-3">{subheading}</p>
        </div>

        {/* 2×2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 justify-center">
          {steps.map((step) => (
            <StepCard key={step.id} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}