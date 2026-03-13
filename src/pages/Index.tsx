import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import JourneySection from "@/components/JourneySection";
import CompanySection from "@/components/CompanySection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <div id="journey">
        <JourneySection />
      </div>
      <CompanySection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
