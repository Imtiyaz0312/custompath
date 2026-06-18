import heroLeft from "../../assets/about/hero-left.jpg";
import heroRight from "../../assets/about/hero-right.png";

import howitworks from "../../assets/about/howitworks.png";

import atomichabit from "../../assets/about/book1.jpg";
import blueocean from "../../assets/about/book2.jpg";
import deepwork from "../../assets/about/book3.jpg";
import leanstartup from "../../assets/about/book4.jpg";
import startwithwhy from "../../assets/about/book5.png";

import strategy from "../../assets/about/research1.png";
import behaviouralpsychology from "../../assets/about/research2.png";
import decisionmaking from "../../assets/about/research3.png";
import productivity from "../../assets/about/research4.png";
import entrepreneurship from "../../assets/about/research5.png";
import careergrowth from "../../assets/about/research6.png";
import leadership from "../../assets/about/research7.png";
import personaldevelopment from "../../assets/about/research8.png";

import bento1 from "../../assets/about/bento1.jpeg";
import bento2 from "../../assets/about/bento2.jpeg";
import bento3 from "../../assets/about/bento3.png";
import bento4 from "../../assets/about/bento4.jpeg";
import bento5 from "../../assets/about/bento5.jpeg";

import logo1 from "../../assets/about/cta/1.png";
import logo2 from "../../assets/about/cta/2.png";
import logo3 from "../../assets/about/cta/3.png";
import logo4 from "../../assets/about/cta/4.png";
import logo5 from "../../assets/about/cta/5.png";
import logo6 from "../../assets/about/cta/6.png";
import logo7 from "../../assets/about/cta/7.png";
import logo8 from "../../assets/about/cta/8.png";
import logo9 from "../../assets/about/cta/9.png";
import logo10 from "../../assets/about/cta/10.png";
import logo11 from "../../assets/about/cta/11.png";
import logo12 from "../../assets/about/cta/12.png";
import logo13 from "../../assets/about/cta/13.png";
import logo14 from "../../assets/about/cta/14.png";


// ─── Hero ─────────────────────────────────────────────────────────────────────
export const heroData = {
  leftImage: heroLeft,
  rightImage: heroRight,
  heading: "Your Strategy Shouldn't Be Based On Guesswork.",
  description:
    "CustomPath combines proven strategic thinking, behavioral analysis, and deep research to create a personalized roadmap built around your goals, strengths, resources, and challenges.",
  primaryCta: { label: "Get your plan", href: "#" },
  secondaryCta: { label: "See how it works", href: "#" },
  benefits: [
    "Personalized Report",
    "Research-Backed Insights",
    "Clear Action Plan",
    "Professional PDF",
  ],
  insightsLabel: "Insights",
  insightsDescription:
    "Powered by proven principles from strategy, psychology, business growth, and decision science to create recommendations tailored to your unique situation.",
};

// ─── How It Works ─────────────────────────────────────────────────────────────
export const howItWorksData = {
  heading: "How It Works",
  subheading: "A Simple Process. A Personalized Outcome.",
  steps: [
    {
      id: "01",
      title: "Understand You",
      description:
        "Tell us about your goals, skills, experience, resources, and challenges.",
    },
    {
      id: "02",
      title: "Analyze Your Situation",
      description: "We identify opportunities, risks, strengths, and constraints.",
    },
    {
      id: "03",
      title: "Build Your Strategy",
      description:
        "A personalized roadmap is generated around your specific situation.",
    },
    {
      id: "04",
      title: "Receive Your Report",
      description: "Get a structured PDF designed to guide your next steps.",
    },
  ],
  image: howitworks,
  cardTitle: "From Insight To Action",
  cardDescription:
    "A structured process designed to transform your goals, challenges, and opportunities into a clear strategic roadmap.",
};

// ─── Knowledge Sources ─────────────────────────────────────────────────────────
export const knowledgeSourcesData = {
  heading: "Where Our Knowledge Comes From",
  eyebrow: "Inspired By The World's Best Strategic Frameworks",
  description:
    "Our methodology is influenced by proven principles found across some of the world's most respected books on business, strategy, psychology, decision-making, productivity, and growth.",
  books: [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      cover: atomichabit,
    },
    {
      id: 2,
      title: "Blue Ocean Strategy",
      author: "W. Chan Kim & Renée Mauborgne",
      cover: blueocean,
    },
    {
      id: 3,
      title: "Deep Work",
      author: "Cal Newport",
      cover: deepwork,
    },
    {
      id: 4,
      title: "The Lean Startup",
      author: "Eric Ries",
      cover: leanstartup,
    },
    {
      id: 5,
      title: "Start With Why",
      author: "Simon Sinek",
      cover: startwithwhy,
    },
  ],
};

// ─── Research Behind CustomPath ────────────────────────────────────────────────
export const researchData = {
  heading: "The Research Behind CustomPath",
  subheading: "Built On Proven Strategic Thinking",
  topics: [
    {
      id: 1,
      title: "Strategy:",
      description:
        "Strategy is about choosing the right direction before taking action. It helps turn scattered effort into a clear plan that is built around your goals and constraints.",
      image: strategy,
    },
    {
      id: 2,
      title: "Behavioural Psychology:",
      description:
        "People do not always act based on logic alone; habits, motivation, fear, and emotion all shape decisions. Understanding behavior helps create strategies that people are more likely to follow in real life.",
      image: behaviouralpsychology,
    },
    {
      id: 3,
      title: "Decision Making:",
      description:
        "Good decisions come from weighing options, tradeoffs, and long-term impact, not just quick intuition. This research helps identify the most effective path when multiple choices or uncertainties exist.",
      image: decisionmaking,
    },
    {
      id: 4,
      title: "Productivity:",
      description:
        "Productivity is not about doing more tasks, but about focusing on the right tasks at the right time. Research in this area helps reduce overload, improve momentum, and make progress more consistent.",
      image: productivity,
    },
    {
      id: 5,
      title: "Entrepreneurship:",
      description:
        "Entrepreneurship teaches how to build, adapt, and grow in uncertain conditions. It adds a practical lens for turning ideas into action, especially when resources are limited.",
      image: entrepreneurship,
    },
    {
      id: 6,
      title: "Career Growth:",
      description:
        "Career growth depends on more than hard work; it also involves positioning, skills, timing, and visibility. This research helps guide people toward opportunities that better match their strengths and long-term goals.",
      image: careergrowth,
    },
    {
      id: 7,
      title: "Leadership:",
      description:
        "Leadership is the ability to influence direction, build trust, and help others move toward a shared outcome. It supports strategies that improve clarity, confidence, and decision quality in both personal and professional settings.",
      image: leadership,
    },
    {
      id: 8,
      title: "Personal Development:",
      description:
        "Personal development focuses on improving the abilities, habits, and mindset that shape long-term success. It helps ensure the strategy is not only effective on paper, but also realistic and sustainable for the individual.",
      image: personaldevelopment,
    },
  ],
};

// ─── Why It Works (Bento Grid) ──────────────────────────────────────────────────

export const whyItWorksData = {
  heading: "Why It Works",
  headingLine2: "Because Context",
  headingLine3: "Changes Everything.",
  subheading: "The best strategy depends on:",
  cards: {
    goals: {
      title: "Your Goals:",
      description: "A strategy is only effective when it is aligned with what you actually want to achieve. Different goals require different priorities, timelines, and approaches.",
      image: bento1, 
    },
    constraintsRight: {
      title: "Your Constraints:",
      description: "Success isn't about having unlimited options—it's about making the most of the ones you have. Understanding constraints helps identify the smartest and most achievable path forward.",
      image: bento4,
    },
    resources: {
      title: "Your Resources:",
      description: "Time, money, skills, and support systems all influence what is realistically possible. The best plan is one that works with your available resources, not against them.",
      image: bento2,
    },
    center: {
      title: "Your Context:",
      description: "Success isn't about having unlimited options—it's about making the most of the ones you have. Understanding constraints helps identify the smartest and most achievable path forward.",
      image: bento3,
    },
    personalized: {
      title: "Why Personalized Strategy Works:",
      description: "A strategy designed for your circumstances is easier to follow and more likely to succeed.",
      image: bento5,
    },
  },
};

// ─── Final CTA ───────────────────────────────────────────────────────────────────
export const finalCtaData = {
  heading: "Stop Searching For The Right Answer.",
  headingLine2: "Start Following The Right Strategy.",
  description:
    "Answer a few simple questions and receive a personalized roadmap designed around your goals, strengths, and circumstances. Move forward with clarity, confidence, and a plan built specifically for you.",
  cta: { label: "Get My Personalized Strategy", href: "#" },
  logoCloud: [
    { id: 1, name: "tyme", logo: logo1, top: "10%", left: "5%" },
    { id: 2, name: "loveclip", logo: logo2, top: "50%", left: "5%" },
    { id: 3, name: "M", logo: logo3, top: "30%", left: "15%" },
    { id: 4, name: "chameleon", logo: logo4, top: "70%", left: "15%" },
    { id: 5, name: "datavora", logo: logo5, top: "45%", left: "25%", className: "h-12 !w-20 object-cover" },
    { id: 6, name: "OB", logo: logo6, top: "25%", left: "35%" },
    { id: 7, name: "sushi", logo: logo7, top: "15%", left: "45%" },
    { id: 8, name: "paint", logo: logo8, top: "15%", left: "55%" },
    { id: 9, name: "multichoice", logo: logo9, top: "20%", left: "65%" },
    { id: 10, name: "yellow shape", logo: logo10, top: "50%", left: "75%" },
    { id: 11, name: "212", logo: logo11, top: "64%", left: "85%" },
    { id: 12, name: "fast", logo: logo12, top: "24%", left: "85%" },
    { id: 13, name: "techstars", logo: logo13, top: "56%", left: "95%" },
    { id: 14, name: "vibrant", logo: logo14, top: "15%", left: "95%" },
  ],
};
