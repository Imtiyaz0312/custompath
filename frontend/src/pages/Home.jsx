import React from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  RefreshCw,
  Layers,
  ArrowRight,
  Target,
  ChevronRight,
  TextAlignEnd,
  X,
} from "lucide-react";
import cardsData, { fieldsData, stagesData } from "../data/home/cardsData";

// custom hook for scroll reveal animation
const useReveal = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};

// Navbar component
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="flex justify-between items-center p-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          to="/"
          className="font-bold text-md sm:text-base md:text-xl no-underline text-inherit hover:opacity-80 transition-opacity logo-font"
        >
          Custom<span className="text-blue-600 logo-font">Path</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex para-font space-x-8 text-md lg:text-md font-medium text-gray-600">
          <a
            href="#thinkingSystem"
            className="hover:text-blue-600"
          >
            System
          </a>
          <a
            href="#how-it-works"
            className="hover:text-blue-600"
          >
            How it works
          </a>
          <a
            href="#capabilities"
            className="hover:text-blue-600"
          >
            Capabilities
          </a>
          <a
            href="#stages"
            className="hover:text-blue-600"
          >
            Your Stage
          </a>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <button
            className="flex items-center justify-center text-xs md:text-sm font-medium rounded-lg px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item  hover:shadow-0 hover:shadow-blue-600/10" onClick={() => navigate("/form", { state: { resetStep: true } }, { state: { resetStep: true } })}
          >
            Take Me Forward
            <ChevronRight
              size={18}
              className="ml-1 mt-0.5 text-white group-hover/item:text-white transition-colors duration-200"
            />
          </button>
        </div>

        {/* Mobile Hamburger */}
        {open ? (
          <button
            className="md:hidden text-2xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <X
              size={24}
              className="text-gray-600"
            />
          </button>
        ) : (
          <button
            className="md:hidden text-2xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <TextAlignEnd
              size={24}
              className="text-gray-600"
            />
          </button>
        )}

        {/* Mobile Menu */}
        {open && (
          <div className="absolute para-font top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-8 space-y-4 md:hidden text-sm font-normal">
            <a
              href="#thinkingSystem"
              className="w-full text-center"
            >
              SYSTEM
            </a>
            <a
              href="#how-it-works"
              className="w-full text-center"
            >
              HOW IT WORKS
            </a>
            <a
              href="#capabilities"
              className="w-full text-center"
            >
              CAPABILITIES
            </a>
            <a
              href="#stages"
              className="w-full text-center"
            >
              YOUR STAGE
            </a>

            <button
              className="flex items-center justify-center text-xs md:text-sm font-medium rounded-lg px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item hover:shadow-0 hover:shadow-blue-600/10" onClick={() => navigate("/form", { state: { resetStep: true } }, { state: { resetStep: true } })}
            >
              Take Me Forward
              <ChevronRight
                size={18}
                className="ml-1 mt-0.5 text-white group-hover/item:text-white transition-colors duration-200"
              />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero component
const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="reveal relative pt-20 md:pt-32 pb-20 px-4 text-center overflow-hidden z-10">
      {/* Subtle grid background */}

      <div className="absolute inset-0 grid-bg opacity-40 z-0" />

      <span className="text-blue-600 font-semibold tracking-wider text-xs md:text-sm uppercase mb-4 block ">
        Personalized Business Thinking System
      </span>
      <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight mb-6 max-w-4xl mx-auto text-gray-900 leading-tight ">
        Clarity isn't found. <br />
        It's{" "}
        <span className="italic text-blue-600 heading-font">
          structurally
        </span>{" "}
        built.
      </h1>
      <p className="text-gray-500 max-w-2xl mx-auto mb-10 text-xs md:text-sm ">
        A system that decode how you think, decide, and operate — then builds
        you a precise, personalized plan. Not advice. Not a template. A structure
        made for you.
      </p>
      <div className="flex justify-center space-x-4">


        <button
          className="flex items-center justify-center text-xs md:text-sm font-medium rounded-lg px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item shadow-lg shadow-blue-200 hover:shadow-0 hover:shadow-blue-600/10" onClick={() => navigate("/form", { state: { resetStep: true } }, { state: { resetStep: true } })}
        >
          Build My Strategy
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
      <div className="w-full sm:w-2/3 max-w-7xl mx-auto mt-10">
        <ul className="flex justify-between text-xs list-disc list-inside text-gray-500">
          <li className="flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-2"></span>
            Behavioral-pattern based
          </li>
          <li className="flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-2"></span>
            No generic advice
          </li>
          <li className="flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-2"></span>
            Structured for action
          </li>
        </ul>
      </div>
    </section>
  );
};

//how it works
const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="py-24 px-4 bg-gradient-to-b from-[#B1CBFF] to-[#E2EAFB] min-h-screen flex flex-col items-center justify-center"
    >
      {/* Header Section */}
      <div className="reveal max-w-4xl w-full mb-10">
        <div className="flex items-center text-blue-600 text-[11px] font-bold tracking-widest uppercase mb-4">
          <span className="w-6 h-px bg-blue-600 mr-3"></span> What You
          Receive
        </div>
        <h2 className="text-5xl font-serif text-white tracking-tight leading-tight">
          A strategic document, <br />
          not a{" "}
          <span className="italic text-blue-600 heading-font">dashboard</span>
        </h2>
      </div>

      {/* Mockup Card */}
      <div className="reveal max-w-4xl w-full bg-[#FDFDFC] rounded-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] border border-white/60 overflow-hidden transform transition-all hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.2)] duration-500">
        {/* Top Bar / Window Controls */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200/50 bg-[#FDFDFC]">
          <div className="flex space-x-2 w-24">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
          </div>
          <div className="text-[11px] font-medium text-gray-500 tracking-wide">
            Personalized Strategy Plan
          </div>
          <div className="w-24 flex justify-end">
            <div className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[7px] md:text-[10px] font-bold tracking-wider uppercase text-nowrap">
              System Output
            </div>
          </div>
        </div>

        {/* Document Content */}
        <div className="p-10 md:p-14 space-y-10 text-[#2D2D2D]">
          {/* Section 01 */}
          <div>
            <div className="text-blue-500 text-[11px] tracking-widest uppercase font-bold mb-3">
              01 — Identity Insight
            </div>
            <h3 className="text-[22px] font-serif font-medium mb-3">
              You are an Architect-Builder.
            </h3>
            <p className="text-[14px] leading-relaxed text-gray-500 mb-5 max-w-[85%]">
              You think in systems before you think in steps. You need
              structural clarity before you can execute with confidence. <br />
              Your decisions are thorough, occasionally slower than optimal, but
              highly durable once made. <br />
              The trap you must avoid: over-engineering the plan before
              beginning execution.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Systems thinker",
                "Durable decisions",
                "Moderate risk appetite",
                "High execution capacity",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-gray-100/70 rounded-full text-[11px] text-gray-600 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Section 02 */}
          <div>
            <div className="text-blue-500 text-[11px] tracking-widest uppercase font-bold mb-3">
              02 — Business Model Assignment
            </div>
            <h3 className="text-[22px] font-serif font-medium mb-3">
              High-leverage consulting + productized service
            </h3>
            <p className="text-[14px] leading-relaxed text-gray-500 max-w-[90%]">
              Based on your behavioral profile and stated constraints, a hybrid
              model maximizes your income-per-hour while building toward a
              scalable, low-touch revenue layer within 6–9 months. Direct to
              agency models or SaaS are premature given your current stage and
              resource profile.
            </p>
          </div>

          <hr className="border-gray-100" />

          {/* Section 03 */}
          <div>
            <div className="text-blue-500 text-[11px] tracking-widest uppercase font-bold mb-3">
              03 — Step-by-Step Execution
            </div>
            <h3 className="text-[22px] font-serif font-medium mb-5">
              Your 90-day activation sequence
            </h3>
            <div className="space-y-3.5">
              {[
                "Define your singular offer using the Value Compression framework — one outcome, one buyer, one price.",
                "Establish your proof point: one documented case study before any traffic or outreach scales.",
                "Activate a direct outreach sequence to 20 warm contacts. Quality over volume — no cold mass-sends.",
                "Close 2–3 anchor clients at full price. Refine delivery. Build your productized service layer from these.",
              ].map((step, index) => (
                <div
                  key={index}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 w-[18px] h-[18px] rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold mt-[2px] mr-3">
                    {index + 1}
                  </div>
                  <p className="text-[14px] text-gray-600 leading-snug">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ThinkingSystem component
const ThinkingSystem = () => {
  const cards = [
    {
      icon: RefreshCw,
      title: "Pattern Recognition",
      desc: "Analyzes how you think, decide, and act under constraint",
    },
    {
      icon: Layers,
      title: "Structural Mapping",
      desc: "Converts ambiguity into ordered, sequenced clarity",
    },
    {
      icon: ArrowRight,
      title: "Execution Assignment",
      desc: "Delivers a step-by-step plan built for your constraints",
    },
    {
      icon: Target,
      title: "Continuous Adaptation",
      desc: "Recalibrates as your stage, capacity, or goals shift",
    },
  ];

  return (
    <section
      id="thinkingSystem"
      className="py-28 max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 px-6"
    >
      <div className="reveal lg:w-1/2">
        <p className="text-xs uppercase text-blue-500 mb-4 tracking-widest">
          The System
        </p>

        <h2 className="text-5xl font-serif leading-tight heading-font">
          Not a tool.
          <br />A{" "}
          <span className="italic text-blue-600 heading-font">
            thinking system
          </span>
        </h2>

        <p className="text-gray-500 mt-6">
          This isn't an AI giving generic advice — it's a precision decision
          engine built to decode who you are, what you're building, and the real
          blockers holding you back.
        </p>

        <p className="text-gray-500 mt-6">
          It maps your behavior, constraints, and intent — then assigns a
          logic-driven path that accounts for your actual starting point.{" "}
        </p>

        <p className="text-gray-400 mt-6 text-sm ">
          Built on decision science, behavioral analysis, and systematic
          execution logic.
        </p>
      </div>

      <div className="reveal lg:w-1/2 bg-[#f8f9fb] p-8 rounded-3xl ">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div
              key={i}
              className="bg-white p-5 rounded-xl flex gap-4 mb-4  shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ease-out"
            >
              <div className="bg-blue-50 p-3 rounded-lg h-10">
                <Icon
                  className="text-blue-600"
                  size={18}
                />
              </div>
              <div>
                <h4 className="font-medium">{c.title}</h4>
                <p className="text-sm text-gray-500">{c.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// Capabilities component
const Capabilities = () => (
  <section
    id="capabilities"
    className="py-24 bg-gray-50/50 px-4"
  >
    <div className="max-w-7xl mx-auto">
      <div className="reveal text-center mb-16">
        <span className="text-blue-600 tracking-wider text-[10px] uppercase mb-4 block z-20">
          Personalized Business Thinking System
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
          Not features.{" "}
          <span className="italic text-blue-600 heading-font">
            Capabilities.
          </span>
        </h2>
        <p className="text-gray-500 mt-4 text-sm">
          Four interconnected layers that each serve a distinct function.
          <br />
          Together, they form a complete thinking and execution architecture.
        </p>
      </div>

      <div className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardsData.map((i) => {
          const Icon = i.ico;
          return (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ease-out flex flex-col justify-between"
            >

              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-lg mb-3">{i.title}</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                {i.text}
              </p>
              <div
                href="#"
                className="text-blue-600 text-sm font-medium flex items-center "
              >
                Layer {i.id}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  </section>
);

// ThreeFields component
const ThreeFields = () => (
  <>
    <div className="relative z-10">
      <div className="absolute inset-0 grid-bg opacity-40 z-0" />
      <section
        id="fields"
        className="py-32 px-4 max-w-6xl mx-auto relative z-10 "
      >
        <div className="reveal text-center mb-20">
          <span className="text-blue-600 tracking-wider text-[10px] uppercase mb-2 block z-20">
            Depth of System Thinking
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
            Built on three fields. <br />
            Applied as{" "}
            <span className="italic text-blue-600 heading-font">one.</span>
          </h2>
        </div>

        <div className="reveal grid grid-cols-1 sm:grid-cols-3 gap-8 items-center ">
          {/* Cards with numbers mimicking the image layout */}
          {fieldsData.map((card, i) => (
            <div
              key={i}
              className={`bg-white p-10 rounded-2xl border border-gray-100 shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ease-out ${card.align}`}
            >
              <div className="text-4xl font-serif text-blue-200 italic mb-6">
                {card.id}
              </div>
              <h3 className="font-semibold text-xl mb-4">{card.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </>
);

// Stages component
const Stages = () => (
  <section
    id="stages"
    className="py-24 bg-gray-50 px-4"
  >
    <div className="max-w-6xl mx-auto">
      <div className="reveal text-center mb-16">
        <span className="text-blue-600 tracking-wider text-[10px] uppercase mb-2 block z-20">
          Where You Are
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
          The system adapts <br />
          to your{" "}
          <span className="italic text-blue-600 heading-font">stage.</span>
        </h2>
        <p className="text-gray-500 mt-4 text-sm">
          You don't need to be further along to begin. <br /> The system meets
          you where you are and builds from there.
        </p>
      </div>
      <div className="reveal grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stagesData.map((stage, i) => (
          <div
            key={i}
            className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ease-out"
          >
            <h4 className="text-blue-600 font-serif italic text-2xl mb-4 heading-font">
              Stage {" " + stage.id}
            </h4>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {stage.text}
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <ChevronRight
                  size={14}
                  className="text-blue-400 mr-2"
                />{" "}
                {stage.point1}
              </li>
              <li className="flex items-center">
                <ChevronRight
                  size={14}
                  className="text-blue-400 mr-2"
                />{" "}
                {stage.point2}
              </li>
              <li className="flex items-center">
                <ChevronRight
                  size={14}
                  className="text-blue-400 mr-2"
                />{" "}
                {stage.point3}
              </li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// system ready component
const FooterCTA = () => {
  const navigate = useNavigate();
  return (
    <section
      id="cta"
      className="reveal py-32 text-center px-4 flex flex-col items-center justify-center"
    >
      <span className="text-blue-600 tracking-wider text-[10px] uppercase mb-2 block z-20">
        Ready When You Are
      </span>
      <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
        Your system is <br />
        <span className="italic text-blue-600 heading-font">
          already waiting
        </span>{" "}
        for you.
      </h2>
      <p className="text-gray-500 mb-10 text-xs">
        Answer the right questions. Let the system decode your context. Walk away
        with a plan that is entirely yours — precise, sequenced, and ready to
        execute.
      </p>
      <button
        className="flex items-center justify-center text-xs md:text-sm font-medium rounded-lg px-4 py-2 bg-[#2563EB] hover:bg-[#3B82F6] hover:text-white border-2 border-[#2563EB] transition-colors duration-200 text-white cursor-pointer z-20 group/item shadow-lg shadow-blue-200 hover:shadow-0 hover:shadow-blue-600/10" onClick={() => navigate("/form", { state: { resetStep: true } }, { state: { resetStep: true } })}
      >
        Start Building Now
      </button>
    </section>
  );
};

// Footer component
const Footer = () => (
  <footer className="bg-zinc-950 text-gray-400 py-16 px-8 text-sm">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
      <div>
        <div className="font-bold text-lg md:text-lg lg:text-xl text-white logo-font">
          Custom<span className=" text-blue-600 logo-font">Path</span>
        </div>
        <p className="mb-4 text-xs">
          A thinking system for people who build. Structure over noise, always.
        </p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Product</h4>
        <ul className="space-y-3">
          <li>
            <a
              href="#how-it-works"
              className="hover:text-white"
            >
              How it works
            </a>
          </li>
          <li>
            <a
              href="#thinkingSystem"
              className="hover:text-white"
            >
              Thinking Systems
            </a>
          </li>
          <li>
            <a
              href="#capabilities"
              className="hover:text-white"
            >
              Capabilities
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-4">System</h4>
        <ul className="space-y-3">
          <li>
            <a
              href="#fields"
              className="hover:text-white"
            >
              Fields of Systems
            </a>
          </li>
          <li>
            <a
              href="#stages"
              className="hover:text-white"
            >
              Stages of System
            </a>
          </li>
          <li>
            <a
              href="#cta"
              className="hover:text-white"
            >
              Build Now
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto border-t border-zinc-800 pt-4 flex flex-col md:flex-row justify-center items-center">
      <p>&copy; 2026 CustomPath. All rights reserved.</p>
    </div>
  </footer>
);

export default function Home() {
  useReveal();
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <HowItWorks />
      <ThinkingSystem />
      <Capabilities />
      <ThreeFields />
      <Stages />
      <FooterCTA />
      <Footer />
    </div>
  );
}