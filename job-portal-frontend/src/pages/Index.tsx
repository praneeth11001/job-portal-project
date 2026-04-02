import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import JobListingsSection from "@/components/JobListingsSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <CategoriesSection />
    <JobListingsSection />
    <WhyChooseUsSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
