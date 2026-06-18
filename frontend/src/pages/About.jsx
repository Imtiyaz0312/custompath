import FinalCTA from "../components/sections/about/FinalCTA";
import Hero from "../components/sections/about/Hero";
import HowItWorks from "../components/sections/about/HowItWorks";
import KnowledgeSources from "../components/sections/about/KnowledgeSources";
import ResearchSection from "../components/sections/about/ResearchSection";
import WhyItWorks from "../components/sections/about/WhyItWorks";
import Footer from "../components/sections/landing/Footer";
import Navbar from "../components/sections/landing/Navbar";



export default function About() {
    return (
        <>
            <Navbar />
            <Hero />
            <HowItWorks />
            <KnowledgeSources />
            <ResearchSection />
            <WhyItWorks />
            <FinalCTA />
            <Footer />
        </>
    )
}