import Hero from "../components/sections/landing/Hero";
import Overview from "../components/sections/landing/Overview";
import ProcessSteps from "../components/sections/landing/ProcessSteps";
import MobilePreview from "../components/sections/landing/MobilePreview";
import AudienceCards from "../components/sections/landing/AudienceCards";
import TrustedCompanies from "../components/sections/landing/TrustedCompanies";
import FinalCTA from "../components/sections/landing/FinalCTA";
import Navbar from "../components/sections/landing/Navbar";
import Footer from "../components/sections/landing/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Overview />
      <ProcessSteps />
      <MobilePreview />
      <AudienceCards />
      <TrustedCompanies />
      <div className="bg-[#f4f7ff]">
        <FinalCTA />
      </div>
      <Footer />
    </div>
  );
}