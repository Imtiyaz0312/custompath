import {Map, Cog, RefreshCcw, Brain} from "lucide-react";
const cardsData = [
  {
    id: "01",
    ico: Brain,
    title: "Understanding Engine",
    text: "Decodes your behavioral patterns, decision-making style, and identity archetype. Translates who you are into a structural profile.",
  },
  {
    id: "02",
    ico: Map,
    title: "Strategy Engine",
    text: "Maps your goals and constraints to the business model and positioning most aligned with your profile. Assigns the right path — not the popular one.",
  },
  {
    id: "03",
    title: "Execution Engine",
    ico: Cog,
    text: "Structures your 30–90 day action sequence with precision. Sequenced steps, prioritized by constraint and impact — not motivation.",
  },
  {
    id: "04",
    ico: RefreshCcw,
    title: "Adaptation Layer",
    text: "The system recalibrates as your stage shifts. What works at $0 differs from $10k/mo. The architecture evolves with you.",
  },
];

export default cardsData

const fieldsData = [
  {
    id: "01",
    title: "Business Logic",
    text: "The system draws on proven business architecture — revenue models, positioning frameworks, market mechanics — not motivational heuristics.",
  },
  {
    id: "02",
    title: "Behavioral Psychology",
    text: "Decision science and behavioral research inform how your patterns are interpreted. Why you act, hesitate, or overcomplicate — and how to route around it.",
  },
  {
    id: "03",
    title: "Decision Science",
    text: "The output accounts for how decisions actually get made — under constraint, under uncertainty, and under the pressure of building something real.",
  },

];

export {fieldsData}

const stagesData = [
  {
    id: "01",
    title: "Starting",
    text: "You have an idea, a skill, or an ambition. You need a structure before a strategy.",
    point1: "Clarify your identity and model fit",
    point2: "Define your offer from scratch",
    point3: "Build your first execution roadmap",
  },
  {
    id: "02",
    title: "Building",
    text: "You're generating some revenue. You need to sharpen positioning and remove friction from growth.",
    point1: "Refine positioning and pricing",
    point2: "Identify and eliminate bottlenecks",
    point3: "Structure your acquisition system",
  },
  {
    id: "03",
    title: "Scaling",
    text: "TYou have traction. You need to build leverage — systems, team, and model evolution.",
    point1: "Build operationally scalable systems",
    point2: "Shift from delivery to leverage",
    point3: "Engineer your next revenue layer",
  },

];

export {stagesData}