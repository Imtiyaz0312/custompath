import { researchData } from "../../../data/about/constants";

function ResearchRow({ topic, reversed }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
      
      {/* Text block — Balanced width and auto-centered in its column */}
      <div 
        className={`w-full max-w-[450px] mx-auto flex flex-col justify-center ${
          reversed ? "md:order-2" : "md:order-1"
        }`}
      >
        {/* w-fit ensures the border-bottom only covers the text length */}
        <h3 className="text-xl md:text-2xl text-[#111827] heading-font mb-1 inline-block border-b-2 border-[#2563EB] pb-1 w-fit">
          {topic.title}
        </h3>
        <p className="text-[#64748B] text-sm md:text-base leading-relaxed mt-4">
          {topic.description}
        </p>
      </div>

      {/* Image block — Full width up to 450px, perfectly centered in its column */}
      <div
        className={`w-full h-[280px] max-w-[450px] mx-auto  rounded-2xl overflow-hidden  ${
          reversed ? "md:order-1" : "md:order-2"
        }`}
      >
        {topic.image ? (
          <img
            src={topic.image}
            alt={topic.title}
            className="w-full h-full object-cover"
          />
        ) : null}
      </div>
      
    </div>
  );
}

export default function ResearchSection() {
  const { heading, subheading, topics } = researchData;

  return (
    <section className="py-24 px-4 bg-transparent">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="heading-font text-2xl md:text-3xl uppercase tracking-wide text-[#111827] mb-3">
            {heading}
          </h2>
          <p className="text-[#64748B] text-sm">{subheading}</p>
        </div>

        {/* Alternating rows */}
        <div className="space-y-20 md:space-y-28">
          {topics.map((topic, i) => (
            <ResearchRow key={topic.id} topic={topic} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}