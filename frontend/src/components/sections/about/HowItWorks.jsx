import { howItWorksData } from "../../../data/about/constants";

function Step({ step }) {
  return (
    <div>
      <h3 className="text-white text-lg sub-heading-font font-semibold mb-1.5">
        <span className="text-[#3B82F6]">{step.id} —</span> {step.title}
      </h3>
      <p className="text-[#94A3B8] text-sm leading-relaxed">{step.description}</p>
    </div>
  );
}

export default function HowItWorks() {
  const { heading, subheading, steps, image, cardTitle, cardDescription } = howItWorksData;

  return (
    <section className="relative bg-[#0F1C30] pt-4 pb-28 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — process content */}
        <div>
          <h2 className="heading-font text-3xl md:text-4xl text-white uppercase tracking-wide mb-3">
            {heading}
          </h2>
          <p className="text-[#94A3B8] text-sm mb-10">{subheading}</p>

          <div className="space-y-8">
            {steps.map((step) => (
              <Step key={step.id} step={step} />
            ))}
          </div>
        </div>

        {/* Right — layered image composition */}
<div className="relative w-full max-w-[500px] mx-auto mt-12 lg:mt-0">
  
  {/* Back block 1 — Blue accent (offset right) */}
  {/* Screenshot ke hisaab se ye right side me thoda bahar nikla hua hai */}
  <div className="absolute top-[10%]  -right-2 sm:right-[6%] w-[70%] h-[60%] bg-[#3B82F6] rounded-[24px] z-0" />

  {/* Back block 2 — Dark/gray accent (offset bottom-left) */}
  {/* Ye block bottom-left se bahar nikal raha hai. bg-white/5 ya bg-slate-800 use kar sakte hain */}
  <div className="absolute bottom-[-16%] left-[-16%] w-[60%] h-[50%] bg-[#1E293B] rounded-[24px] z-0" />

  {/* Main White Card (Image + Text Combined) */}
  <div className="relative z-10 w-[96%] sm:w-4/5 bg-white rounded-[24px] shadow-2xl overflow-hidden flex flex-col border border-slate-100 p-1">
    
    {/* Top Image Area (Flush to the edges) */}
    <div className="w-full h-[240px] md:h-[210px] ">
      {image ? (
        <div className="w-full h-full rounded-3xl overflow-hidden">
          <img 
          src={image} 
          alt={cardTitle || "Process"} 
          className="w-full h-full object-cover" 
          aria-hidden="true" 
        />
        </div>
      ) : (
        <div className="w-full h-full bg-[#0F172A]" />
      )}
    </div>
    <div className="p-6 pb-10 bg-white">
      <h4 className="paragraph-font text-[#111827] font-bold text-xl md:text-xl mb-3">
        {cardTitle || "From Insight To Action"}
      </h4>
      <p className="paragraph-font text-[#64748B] text-xs leading-relaxed">
        {cardDescription || "A structured process designed to transform your goals, challenges, and opportunities into a clear strategic roadmap."}
      </p>
    </div>
    
  </div>
</div>
      </div>
    </section>
  );
}
