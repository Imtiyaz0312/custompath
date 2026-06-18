import step1 from "../../assets/landing/c1.png";
import step2 from "../../assets/landing/c2.png";
import step3 from "../../assets/landing/c3.png";
import step4 from "../../assets/landing/c4.png";

import hero1 from "../../assets/landing/hero1.jpg";
import hero2 from "../../assets/landing/hero2.jpg";
import heroBig from "../../assets/landing/heroBig.jpg";
import heroBottom from "../../assets/landing/heroBottom.jpg";

import mobilehero1 from "../../assets/landing/mobilehero1.jpeg";
import mobilehero2 from "../../assets/landing/mobilehero2.png";
import mobilehero3 from "../../assets/landing/mobilehero3.png";
import mobilehero4 from "../../assets/landing/mobilehero4.png";
import mobilehero5 from "../../assets/landing/mobilehero5.png";

import student from "../../assets/landing/student.jpg";
import jobseeker from "../../assets/landing/jobseeker.jpg";
import entrepreneur from "../../assets/landing/entrepreneur.jpg";
import freelancer from "../../assets/landing/freelancer.jpg";

import logo1 from "../../assets/landing/companies/1.png";
import logo2 from "../../assets/landing/companies/2.png";
import logo3 from "../../assets/landing/companies/3.png";
import logo4 from "../../assets/landing/companies/4.png";
import logo5 from "../../assets/landing/companies/5.png";
import logo6 from "../../assets/landing/companies/6.png";
import logo7 from "../../assets/landing/companies/7.png";
import logo8 from "../../assets/landing/companies/8.png";
import logo9 from "../../assets/landing/companies/9.png";
import logo10 from "../../assets/landing/companies/10.png";
import logo11 from "../../assets/landing/companies/11.png";
import logo12 from "../../assets/landing/companies/12.png";
import logo13 from "../../assets/landing/companies/13.png";
import logo14 from "../../assets/landing/companies/14.png";
import logo15 from "../../assets/landing/companies/15.png";
import logo16 from "../../assets/landing/companies/16.png";
import logo17 from "../../assets/landing/companies/17.png";
import logo18 from "../../assets/landing/companies/18.png";
import logo19 from "../../assets/landing/companies/19.png";
import logo20 from "../../assets/landing/companies/20.png";
import icon1 from "../../assets/landing/cta/logo1.png";
import icon2 from "../../assets/landing/cta/logo2.png";
import icon3 from "../../assets/landing/cta/logo3.png";
import icon4 from "../../assets/landing/cta/logo4.png";
import icon5 from "../../assets/landing/cta/logo5.png";
import icon6 from "../../assets/landing/cta/logo6.png";
import icon7 from "../../assets/landing/cta/logo7.png";
import icon8 from "../../assets/landing/cta/logo8.png";
import icon9 from "../../assets/landing/cta/logo9.png";
import icon10 from "../../assets/landing/cta/logo10.png";
import icon11 from "../../assets/landing/cta/logo11.png";
import icon12 from "../../assets/landing/cta/logo12.png";

import pdf1_1 from "../../assets/landing/pdf_1/1.jpeg";
import pdf1_2 from "../../assets/landing/pdf_1/2.jpeg";
import pdf1_3 from "../../assets/landing/pdf_1/3.jpeg";
import pdf1_4 from "../../assets/landing/pdf_1/4.jpeg";
import pdf1_5 from "../../assets/landing/pdf_1/5.jpeg";
import pdf1_6 from "../../assets/landing/pdf_1/6.jpeg";
import pdf1_7 from "../../assets/landing/pdf_1/7.jpeg";
import pdf1_8 from "../../assets/landing/pdf_1/8.jpeg";

import pdf2_1 from "../../assets/landing/pdf_2/1.webp";
import pdf2_2 from "../../assets/landing/pdf_2/2.webp";
import pdf2_3 from "../../assets/landing/pdf_2/3.webp";
import pdf2_4 from "../../assets/landing/pdf_2/4.webp";
import pdf2_5 from "../../assets/landing/pdf_2/5.webp";
import pdf2_6 from "../../assets/landing/pdf_2/6.webp";
import pdf2_7 from "../../assets/landing/pdf_2/7.webp";
import pdf2_8 from "../../assets/landing/pdf_2/8.webp";
import pdf2_9 from "../../assets/landing/pdf_2/9.webp";
import pdf2_10 from "../../assets/landing/pdf_2/10.webp";
import pdf2_11 from "../../assets/landing/pdf_2/11.webp";
import pdf2_12 from "../../assets/landing/pdf_2/12.webp";
import pdf2_13 from "../../assets/landing/pdf_2/13.webp";
import pdf2_14 from "../../assets/landing/pdf_2/14.webp";


// ─── Navbar ───────────────────────────────────────────────────────────────────
export const navbarData = {
  logo: "CustomPath",
  cta: { label: "Build My Strategy", href: "/form" },
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
export const heroData = {
  headline1: "Get A",
  headlineAccent: "Personalized Strategy",
  headline2: "Built Specifically For You",
  subheadline:
    "Stop guessing your next move. CustomPath analyzes your goals, skills, experience, resources, and challenges to create a clear step-by-step roadmap designed around your unique situation.",
  personImages: [
    hero1,
    hero2,
    heroBig,
    heroBottom,
  ],
};

// ─── Overview ─────────────────────────────────────────────────────────────────
export const overviewData = {
  body: "CustomPath delivers a personalized strategy document built around your goals, skills, experience, and resources. Get clear recommendations, prioritized actions, and a practical roadmap designed specifically for your situation.",
};

// ─── Process Steps ────────────────────────────────────────────────────────────
export const processData = {
  eyebrow: "How It Works",
  heading: "A Clear Strategy In\nFour Simple Steps",
  subheading: "The process takes only a few minutes.",
  steps: [
    {
      id: 1,
      title: "Tell Us About Yourself",
      description:
        "Share your goals, experience, skills, resources, and challenges.",
      quote: '"This helps us understand your unique situation and build a roadmap tailored specifically to you."',
      illustration: step1,
    },
    {
      id: 2,
      title: "We Analyze Your Situation",
      description:
        "Our system evaluates your profile, identifies opportunities and maps the most logical path forward.",
      quote: '"Every insight is based on your answers, not generic assumptions."',
      illustration: step2,
    },
    {
      id: 3,
      title: "Get Your Strategy",
      description:
        "Receive a tailored action plan with clear priorities, strategy, recommendations, and practical execution guidance built specifically for you.",
      quote: '"Every recommendation is based on your answers."',
      illustration: step3,
    },
    {
      id: 4,
      title: "Download Your Report",
      description:
        "Access your complete strategy in a beautifully structured PDF report. Review your recommendations, follow your roadmap, and revisit it whenever you need guidance on your journey.",
      quote: '"Your roadmap is yours forever."',
      illustration: step4,
    },
  ],
};

// ─── Mobile Preview ───────────────────────────────────────────────────────────
export const mobilePreviewData = {
  heading: "Available in ",
  description:
    "Your personalized strategy report is built in both English and Hinglish, allowing you to understand and implement recommendations in the language that feels most natural to you. Get clear insights, actionable guidance, and a roadmap you can revisit anytime.",
  cta: { label: "Build My Strategy", href: "/form" },
  phoneLeft: {
    title: "Business Strategy 2024–2025",
    subtitle: "Sector: FinTech - Startup Coaching - Freelance Film-Age",
    // 2. Yahan string ki jagah imported variable lagayein
    pdf: [
      pdf1_1,
      pdf1_2,
      pdf1_3,
      pdf1_4,
      pdf1_5,
      pdf1_6,
      pdf1_7,
      pdf1_8,
    ],
  },
  phoneRight: {
    title: "Day Action Plan",
    // 2. Yahan string ki jagah imported variable lagayein

    pdf: [
      pdf2_1,
      pdf2_2,
      pdf2_3,
      pdf2_4,
      pdf2_5,
      pdf2_6,
      pdf2_7,
      pdf2_8,
      pdf2_9,
      pdf2_10,
      pdf2_11,
      pdf2_12,
      pdf2_13,
      pdf2_14,
    ],
  },
};
// ─── Audience Cards ───────────────────────────────────────────────────────────
export const audienceData = {
  eyebrow: "Who This Is For",
  heading: "Built For Ambitious\nPeople Who Want Clarity",

  cards: [
    {
      id: "students",
      label: "Students",
      thumbnail: student,
      description:
        "Turn interests, strengths, and ambitions into a clear learning and career roadmap. Know what skills to build and where to focus next.",
    },
    {
      id: "job-seekers",
      label: "Job Seekers",
      thumbnail: jobseeker,
      description:
        "Identify the fastest and most realistic path toward your next opportunity. Stand out with a smarter career strategy.",
    },
    {
      id: "entrepreneurs",
      label: "Entrepreneurs",
      thumbnail: entrepreneur,
      description:
        "Build a business strategy based on your actual resources, goals, and constraints. Stop guessing and start executing.",
    },
    {
      id: "freelancers",
      label: "Freelancers",
      thumbnail: freelancer,
      description:
        "Turn your skills into a clear growth strategy. Attract higher-value clients, increase opportunities, and build a more sustainable freelance business.",
    },
  ],
};
// ─── Trusted Companies ────────────────────────────────────────────────────────
export const trustedCompaniesData = {
  heading: "Trusted by",
  headingAccent: "120+",
  headingSuffix: "innovative",
  headingEnd: "brands",
  companies: [
    { id: 1, name: "Intelivo", logo: logo1 },
    { id: 2, name: "Omegon", logo: logo2 },
    { id: 3, name: "Elevatig", logo: logo3 },
    { id: 4, name: "Shieldex", logo: logo4 },
    { id: 5, name: "SyntaxIQ", logo: logo5 },
    { id: 6, name: "Innoventic", logo: logo6 },
    { id: 7, name: "Quadra", logo: logo7 },
    { id: 8, name: "Futurion", logo: logo8 },
    { id: 9, name: "Wavelith", logo: logo9 },
    { id: 10, name: "Orbitiq", logo: logo10 },
    { id: 11, name: "Datavora", logo: logo11 },
    { id: 12, name: "Vstrong", logo: logo12 },
    { id: 13, name: "Brillantiq", logo: logo13 },
    { id: 14, name: "Sparkivo", logo: logo14 },
    { id: 15, name: "Zenitho", logo: logo15 },
    { id: 16, name: "Astrivia", logo: logo16 },
    { id: 17, name: "Lumivex", logo: logo17 },
    { id: 18, name: "Verdantix", logo: logo18 },
    { id: 19, name: "Pixelion", logo: logo19 },
    { id: 20, name: "Nexora", logo: logo20 },
  ],
};

// ─── Final CTA ────────────────────────────────────────────────────────────────

export const ctaData = {
  heading: "Your Strategy Already Exists.",
  headingLine2: "We Help You See It.",
  description:
    "Answer a few questions. Receive your personalized roadmap. Start moving forward with confidence.",
  cta: {
    label: "Get My Personalized Strategy", // Button label matched to the image
    href: "/form"
  },

  // Track A: Left side animated column (Moves Down)
  trackA: [
    { id: "ta1", icon: icon1 },
    { id: "ta2", icon: icon2 },
    { id: "ta3", icon: icon3 },
    { id: "ta4", icon: icon4 },
    { id: "ta5", icon: icon5 },
    { id: "ta6", icon: icon6 },
  ],

  // Track B: Right side animated column (Moves Up)
  trackB: [
    { id: "tb1", icon: icon7 },
    { id: "tb2", icon: icon8 },
    { id: "tb3", icon: icon9 },
    { id: "tb4", icon: icon10 },
    { id: "tb5", icon: icon11 },
    { id: "tb6", icon: icon12 },
  ],
};

// ─── Footer ───────────────────────────────────────────────────────────────────
export const footerData = {
  copyright: "© 2026 Custompath.",
  email: "custompath.in@gmail.com",
  links: [
    { label: "Privacy Policy", href: "#" },
    { label: "|" },
    { label: "Terms of Service", href: "#" },
  ],
};


// ─── Mobile Hero (About page, mobile breakpoint only) ───────────────────────────
export const mobileHeroNavbar = {
  logo: "CustomPath",
  cta: { label: "Built My Strategy", href: "#" },
};
 
export const mobileHeroContent = {
  titleLine1: "Get A",
  highlightedText: "Personalized Strategy",
  titleLine2: "Built Specifically For You",
  description:
    "Stop guessing your next move. CustomPath analyzes your goals, skills, experience, resources, and challenges to create a clear step-by-step roadmap designed around your unique situation.",
};
 
export const mobileHeroImages = [
  { id: 1, image: mobilehero1 },
  { id: 2, image: mobilehero2 },
  { id: 3, image: mobilehero3 },
  { id: 4, image: mobilehero4 },
  { id: 5, image: mobilehero5 },
];