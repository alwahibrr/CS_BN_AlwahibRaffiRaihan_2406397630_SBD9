import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CtaSection from "./components/CtaSection";
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PartnersSection from "./components/PartnersSection";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <SplashScreen />
      <Navbar />
      <HeroSection />
      <CtaSection />
      <FeaturesSection />
      <StatsSection />
      <TestimonialsSection />
      <PartnersSection />
      <Footer />
    </>
  );
};

export default App;